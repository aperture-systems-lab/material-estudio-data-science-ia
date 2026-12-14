"""Prácticas locales de Quantitative Finance con datos sintéticos."""

from importlib.metadata import version
from itertools import product
import platform

import numpy as np
from scipy.optimize import Bounds, LinearConstraint, minimize
from scipy.stats import norm
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

SEED = 20261210
HORIZON = 5
WINDOW = 60


def synthetic_returns():
    """Genera retornos diarios dependientes con un cambio de volatilidad."""
    rng = np.random.default_rng(SEED)
    correlation = np.array([
        [1.00, 0.55, 0.30, 0.20],
        [0.55, 1.00, 0.20, 0.35],
        [0.30, 0.20, 1.00, 0.25],
        [0.20, 0.35, 0.25, 1.00],
    ])
    shocks = rng.multivariate_normal(np.zeros(4), correlation, size=1800)
    daily_scale = np.array([0.008, 0.012, 0.016, 0.010])
    variance = 1.0
    returns = np.empty_like(shocks)
    for day, shock in enumerate(shocks):
        returns[day] = daily_scale * np.sqrt(variance) * shock
        intercept = 0.03 if day < 1260 else 0.12
        variance = intercept + 0.90 * variance + 0.07 * shock[0] ** 2 * variance
    return returns


def evaluate_exposure(block_returns, variance_forecast, budget, cost_bps):
    """Aplica una regla acotada y cobra por cada cambio de exposición."""
    target_weight = np.minimum(1.0, np.sqrt(budget / variance_forecast))
    turnover = np.abs(np.diff(target_weight, prepend=0.0))
    net_return = target_weight * block_returns - turnover * cost_bps / 10_000
    wealth = np.concatenate(([1.0], np.cumprod(1 + net_return)))
    drawdown = 1 - wealth / np.maximum.accumulate(wealth)
    return turnover.sum(), drawdown.max()


def walk_forward(returns):
    """Compara Ridge con EWMA mediante bloques futuros sin solapamiento."""
    daily = returns[:, 0]
    origins = np.arange(WINDOW, len(daily) - HORIZON + 1, HORIZON)
    features = []
    targets = []
    naive = []
    block_returns = []
    weights = 0.94 ** np.arange(WINDOW - 1, -1, -1)
    weights /= weights.sum()
    for origin in origins:
        observed = daily[origin - WINDOW:origin] ** 2
        future = daily[origin:origin + HORIZON]
        features.append(np.log([observed[-span:].mean() for span in (5, 20, WINDOW)]))
        targets.append(np.mean(future**2))
        naive.append(observed @ weights)
        block_returns.append(np.prod(1 + future) - 1)

    features = np.asarray(features)
    targets = np.asarray(targets)
    split = int(0.6 * len(origins))
    forecasts = []
    for row in range(split, len(origins)):
        assert origins[row - 1] + HORIZON <= origins[row]
        model = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
        model.fit(features[:row], np.log(targets[:row]))
        forecasts.append(np.exp(model.predict(features[row:row + 1])[0]))

    observed = targets[split:]
    budget = np.median(targets[:split])
    print(f"Volatilidad: {split} bloques iniciales, {len(observed)} evaluados")
    for name, estimate in [("EWMA", np.asarray(naive[split:])), ("Ridge", np.asarray(forecasts))]:
        ratio = observed / estimate
        qlike = np.mean(ratio - np.log(ratio) - 1)
        turnover, drawdown_5 = evaluate_exposure(np.asarray(block_returns[split:]), estimate, budget, 5)
        _, drawdown_15 = evaluate_exposure(np.asarray(block_returns[split:]), estimate, budget, 15)
        print(f"  {name}: QLIKE={qlike:.4f}, rotación={turnover:.3f}, "
              f"drawdown 5/15 pb={drawdown_5:.2%}/{drawdown_15:.2%}")


def portfolio(returns):
    """Minimiza la varianza con límites de posición y rotación total."""
    sample, evaluation = np.split(returns, [1200])
    covariance = np.cov(sample, rowvar=False)
    equal = np.full(returns.shape[1], 1 / returns.shape[1])
    signs = np.array(list(product((-1, 1), repeat=returns.shape[1])))
    # El máximo de todos los productos de signo equivale a la norma L1.
    constraints = [
        LinearConstraint(np.ones_like(equal), 1, 1),
        LinearConstraint(signs, -np.inf, 0.40 + signs @ equal),
    ]
    result = minimize(
        lambda w: 10_000 * (w @ covariance @ w),
        equal,
        jac=lambda w: 20_000 * (covariance @ w),
        bounds=Bounds(0, 0.50),
        constraints=constraints,
        method="SLSQP",
    )
    assert result.success, result.message
    weights = result.x
    turnover = np.abs(weights - equal).sum()
    assert np.isclose(weights.sum(), 1) and weights.min() >= -1e-8 and weights.max() <= 0.50 + 1e-8
    assert turnover <= 0.40 + 1e-8
    assert weights @ covariance @ weights <= equal @ covariance @ equal + 1e-12
    print(f"Cartera: pesos={np.round(weights, 4)}, rotación L1={turnover:.3f}")
    print(f"  Volatilidad diaria fuera de muestra: pesos iguales={np.std(evaluation @ equal):.3%}, "
          f"mínima varianza={np.std(evaluation @ weights):.3%}")
    return weights, covariance


def market_risk(weights, covariance):
    """Contrasta VaR y ES normales con un cálculo Monte Carlo."""
    rng = np.random.default_rng(SEED + 1)
    confidence = 0.975
    quantile = norm.ppf(confidence)
    sigma = np.sqrt(weights @ covariance @ weights)
    normal_var = sigma * quantile
    normal_es = sigma * norm.pdf(quantile) / (1 - confidence)
    simulated = rng.multivariate_normal(np.zeros(len(weights)), covariance, size=300_000)
    losses = -(simulated @ weights)
    var = np.quantile(losses, confidence)
    # En la simulación normal las pérdidas no tienen masas en el cuantil.
    es = losses[losses >= var].mean()
    assert 0 < var < es
    assert abs(var / normal_var - 1) < 0.03 and abs(es / normal_es - 1) < 0.03
    print(f"Riesgo de un día al {confidence:.1%}: VaR normal/MC={normal_var:.3%}/{var:.3%}, "
          f"ES normal/MC={normal_es:.3%}/{es:.3%}")


if __name__ == "__main__":
    print(f"Python {platform.python_version()}, NumPy {version('numpy')}, SciPy {version('scipy')}, "
          f"scikit-learn {version('scikit-learn')}, semilla {SEED}")
    returns = synthetic_returns()
    walk_forward(returns)
    final_weights, estimated_covariance = portfolio(returns)
    market_risk(final_weights, estimated_covariance)
