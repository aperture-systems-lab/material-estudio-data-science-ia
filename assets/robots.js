const Robots = (() => {
  const FONDO = '#0c1f2a';
  const BLANCO = '#f4f8fa';
  const PANTALLA = '#0a1820';
  const GRIS_LINEA = '#8fa7b1';
  const GRIS_MEDIO = '#5d7a87';
  const AMARILLO = '#f2c230';
  const ROJO = '#d9534a';
  const CUERO = '#7a5a44';
  const VIDRIO = '#bfeaf1';
  const CIAN = '#2ac3d8';
  const LILA = '#ab95f2';
  const VERDE = '#4ad1a6';
  const ORO = '#cca755';
  const TRAJE = '#1f2d4a';

  const INCLINACION = (26 * Math.PI) / 180;
  const nl = Math.hypot(-0.5, 0.5, 0.7);
  const LUZ = [-0.5 / nl, 0.5 / nl, 0.7 / nl];

  const ESQUINAS = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) ESQUINAS.push([x, y, z]);
  const CARAS = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]];

  function mezcla(a, b, t) {
    const ca = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const cb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return '#' + ca.map((x, i) => Math.round(x + (cb[i] - x) * t).toString(16).padStart(2, '0')).join('');
  }

  const camara = ([x, y, z]) => {
    const c = Math.cos(INCLINACION), s = Math.sin(INCLINACION);
    return [x, y * c - z * s, z * c + y * s];
  };
  const girar = (giro) => ([x, y, z]) => {
    const c = Math.cos(giro), s = Math.sin(giro);
    return [x * c + z * s, y, -x * s + z * c];
  };
  const levantar = (angulo) => ([x, y, z]) => {
    const h = [0.58, 1.0, 0.0];
    const c = Math.cos(angulo), s = Math.sin(angulo);
    const [a, b, d] = [x - h[0], y - h[1], z - h[2]];
    return [a + h[0], b * c + d * s + h[1], -b * s + d * c + h[2]];
  };

  const resta = (a, b) => a.map((v, i) => v - b[i]);
  const punto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const promedio = (pts) => [0, 1, 2].map((i) => pts.reduce((s, p) => s + p[i], 0) / pts.length);

  function carasCaja(q, color) {
    const centro = promedio(q);
    const salida = [];
    for (const idx of CARAS) {
      const cara = idx.map((i) => q[i]);
      let n = cruz(resta(cara[1], cara[0]), resta(cara[2], cara[0]));
      const largo = Math.hypot(...n);
      n = n.map((v) => v / largo);
      if (punto(n, resta(promedio(cara), centro)) < 0) n = n.map((v) => -v);
      if (n[2] > 0.01) {
        const sombra = 0.5 * (1 - Math.max(0, punto(n, LUZ)));
        salida.push([promedio(cara)[2], cara, mezcla(color, FONDO, sombra)]);
      }
    }
    return salida;
  }

  function caras(partes, mundo) {
    let lista = [];
    for (const [centro, medio, color, brazo, capa = 0] of partes) {
      let v = ESQUINAS.map((e) => e.map((k, i) => centro[i] + k * medio[i]));
      if (typeof brazo === 'function') v = v.map(brazo);
      else if (typeof brazo === 'number') v = v.map(levantar(brazo));
      const q = v.map((p) => camara(mundo(p)));
      lista = lista.concat(carasCaja(q, color).map(([z, cara, tono]) => [z + 0.4 * capa, cara, tono]));
    }
    return lista.sort((a, b) => a[0] - b[0]);
  }

  const mover = (partes, dx = 0, dz = 0, escala = 1) => partes.map(([c, m, ...resto]) =>
    [[c[0] * escala + dx, c[1] * escala, c[2] * escala + dz], m.map((x) => x * escala), ...resto]);

  const OFICIOS = {
    casco: [
      [[0, 1.98, 0], [0.6, 0.11, 0.46], AMARILLO, null],
      [[0, 1.9, 0.58], [0.6, 0.025, 0.14], mezcla(AMARILLO, FONDO, 0.12), null],
    ],
    gafas: [
      [[-0.2, 1.52, 0.445], [0.15, 0.15, 0.006], VIDRIO, null, 1.5],
      [[0.2, 1.52, 0.445], [0.15, 0.15, 0.006], VIDRIO, null, 1.5],
      [[0, 1.56, 0.445], [0.06, 0.025, 0.006], VIDRIO, null, 1.5],
    ],
    grafica: [
      [[-0.12, 0.66, 0.335], [0.04, 0.06, 0.008], BLANCO, null, 3],
      [[0, 0.69, 0.335], [0.04, 0.09, 0.008], BLANCO, null, 3],
      [[0.12, 0.72, 0.335], [0.04, 0.12, 0.008], BLANCO, null, 3],
    ],
    corbatin: [
      [[-0.09, 0.97, 0.31], [0.07, 0.055, 0.012], ROJO, null, 1],
      [[0.09, 0.97, 0.31], [0.07, 0.055, 0.012], ROJO, null, 1],
      [[0, 0.97, 0.32], [0.03, 0.03, 0.012], mezcla(ROJO, FONDO, 0.3), null, 2],
    ],
    lapiz: [
      [[0.62, 0.62, 0.2], [0.035, 0.24, 0.035], AMARILLO, null],
      [[0.62, 0.9, 0.2], [0.035, 0.04, 0.035], ROJO, null],
      [[0.62, 0.34, 0.2], [0.035, 0.04, 0.035], PANTALLA, null],
      [[-0.62, 0.5, 0.17], [0.14, 0.18, 0.012], BLANCO, null],
    ],
    audifonos: [
      [[0, 1.95, 0], [0.62, 0.035, 0.07], GRIS_MEDIO, null],
      [[-0.64, 1.75, 0], [0.035, 0.2, 0.07], GRIS_MEDIO, null],
      [[0.64, 1.75, 0], [0.035, 0.2, 0.07], GRIS_MEDIO, null],
      [[-0.66, 1.5, 0], [0.07, 0.15, 0.15], PANTALLA, null],
      [[0.66, 1.5, 0], [0.07, 0.15, 0.15], PANTALLA, null],
      [[0.67, 1.36, 0.26], [0.025, 0.025, 0.24], GRIS_MEDIO, null],
      [[0.48, 1.3, 0.48], [0.2, 0.025, 0.025], GRIS_MEDIO, null],
      [[0.26, 1.3, 0.48], [0.06, 0.05, 0.04], ROJO, null],
    ],
    lupa: [
      [[0.66, 1.0, 0.22], [0.17, 0.17, 0.025], VIDRIO, null],
      [[0.66, 0.68, 0.22], [0.03, 0.15, 0.03], GRIS_MEDIO, null],
    ],
    llave: [
      [[0.62, 0.5, 0.2], [0.03, 0.2, 0.03], GRIS_LINEA, null],
      [[0.62, 0.74, 0.2], [0.08, 0.05, 0.035], GRIS_LINEA, null],
    ],
    quant: [
      [[0, 0.68, 0.314], [0.45, 0.38, 0.006], TRAJE, null, 1.5],
      [[-0.455, 0.68, 0], [0.006, 0.38, 0.3], TRAJE, null, 0.05],
      [[0.455, 0.68, 0], [0.006, 0.38, 0.3], TRAJE, null, 0.05],
      [[-0.58, 0.73, 0], [0.106, 0.306, 0.126], TRAJE, null, 0.05],
      [[0.58, 0.73, 0], [0.106, 0.306, 0.126], TRAJE, null, 0.05],
      [[0, 0.95, 0.319], [0.11, 0.11, 0.004], BLANCO, null, 2],
      [[0, 0.86, 0.319], [0.06, 0.06, 0.004], BLANCO, null, 2],
      [[-0.14, 0.86, 0.322], [0.035, 0.2, 0.004], mezcla(TRAJE, FONDO, 0.35), null, 2.2],
      [[0.14, 0.86, 0.322], [0.035, 0.2, 0.004], mezcla(TRAJE, FONDO, 0.35), null, 2.2],
      [[0, 1.0, 0.325], [0.045, 0.03, 0.004], mezcla(ROJO, FONDO, 0.25), null, 3],
      [[0, 0.87, 0.325], [0.035, 0.11, 0.004], ROJO, null, 3],
      [[-0.31, 0.9, 0.322], [0.055, 0.03, 0.004], BLANCO, null, 2.5],
      [[0, 0.6, 0.322], [0.022, 0.022, 0.004], ORO, null, 2.5],
      [[0, 0.47, 0.322], [0.022, 0.022, 0.004], ORO, null, 2.5],
    ],
    ml: [
      ...[[-0.17, 0.67], [-0.17, 0.77], [0, 0.63], [0, 0.72], [0, 0.81], [0.17, 0.72]]
        .map(([x, y]) => [[x, y, 0.322], [0.026, 0.026, 0.006], x < 0 ? CIAN : x > 0 ? VERDE : BLANCO, null, 2]),
      [[-0.085, 0.72, 0.32], [0.085, 0.006, 0.004], GRIS_MEDIO, null, 1.5],
      [[0.085, 0.72, 0.32], [0.085, 0.006, 0.004], GRIS_MEDIO, null, 1.5],
    ],
    birrete: [
      [[0, 2.0, 0], [0.34, 0.08, 0.3], PANTALLA, null],
      [[0, 2.1, 0], [0.62, 0.025, 0.62], PANTALLA, null],
      [[0.5, 1.98, 0.5], [0.02, 0.12, 0.02], AMARILLO, null],
    ],
  };

  const tarima = (ancho, fondo) => [[0, 0.03, 0], [ancho, 0.03, fondo], GRIS_MEDIO, null];

  const OBJETOS = {
    barras: () => [tarima(0.5, 0.28), ...[[-0.3, 0.45, 0.35], [0, 0.78, 0.18], [0.3, 1.15, 0]]
      .map(([x, h, t]) => [[x, 0.06 + h / 2, 0], [0.11, h / 2, 0.11], mezcla(ORO, FONDO, t), null])],
    campana: () => {
      const p = [tarima(0.6, 0.2)];
      for (let i = 0; i < 7; i++) {
        const x = -0.48 + (0.96 * i) / 6;
        const h = 0.08 + 1.1 * Math.exp((-x * x) / (2 * 0.25 ** 2));
        p.push([[x, 0.06 + h / 2, 0], [0.07, h / 2, 0.11], mezcla(LILA, FONDO, i % 2 ? 0.25 : 0), null]);
      }
      return p;
    },
    tuberia: () => [
      [[0, 0.62, 0], [0.1, 0.5, 0.1], GRIS_LINEA, null],
      [[0, 0.14, 0], [0.14, 0.14, 0.14], GRIS_MEDIO, null],
      [[0, 1.18, 0], [0.14, 0.14, 0.14], GRIS_MEDIO, null],
      [[0.38, 1.18, 0], [0.26, 0.1, 0.1], GRIS_LINEA, null],
      [[0.67, 1.18, 0], [0.04, 0.14, 0.14], GRIS_MEDIO, null],
      [[0, 0.66, 0.13], [0.17, 0.17, 0.02], ROJO, null, 1],
      [[0.82, 0.98, 0], [0.06, 0.06, 0.06], VERDE, null],
      [[0.86, 0.72, 0], [0.06, 0.06, 0.06], mezcla(VERDE, FONDO, 0.2), null],
    ],
    computador: () => [
      [[0, 0.04, 0.4], [1.0, 0.04, 0.62], GRIS_LINEA, null],
      [[0, 0.082, 0.34], [0.84, 0.004, 0.4], GRIS_MEDIO, null, 1],
      [[0, 0.76, -0.25], [1.0, 0.68, 0.035], GRIS_LINEA, null],
      [[0, 0.76, -0.212], [0.9, 0.58, 0.004], PANTALLA, null, 1],
      ...[[-0.2, 1.08, 0.58, CIAN], [-0.36, 0.86, 0.42, GRIS_LINEA], [-0.1, 0.64, 0.68, LILA], [-0.3, 0.42, 0.48, VERDE]]
        .map(([x, y, a, c]) => [[x, y, -0.205], [a, 0.065, 0.003], c, null, 2]),
    ],
    contenedores: () => [
      [[-0.3, 0.22, 0], [0.28, 0.2, 0.22], CIAN, null],
      [[0.3, 0.22, 0], [0.28, 0.2, 0.22], mezcla(CIAN, FONDO, 0.25), null],
      [[0, 0.64, 0], [0.28, 0.2, 0.22], VERDE, null],
      ...[-0.42, -0.3, -0.18].map((x) => [[x, 0.22, 0.225], [0.025, 0.15, 0.004], mezcla(CIAN, FONDO, 0.45), null, 1]),
      ...[0.18, 0.3, 0.42].map((x) => [[x, 0.22, 0.225], [0.025, 0.15, 0.004], mezcla(CIAN, FONDO, 0.6), null, 1]),
      ...[-0.12, 0, 0.12].map((x) => [[x, 0.64, 0.225], [0.025, 0.15, 0.004], mezcla(VERDE, FONDO, 0.45), null, 1]),
    ],
    papers: () => [
      [[0, 0.06, 0], [0.34, 0.06, 0.26], BLANCO, null],
      [[0.03, 0.17, 0.02], [0.34, 0.05, 0.26], mezcla(BLANCO, FONDO, 0.12), null],
      [[-0.02, 0.27, -0.01], [0.34, 0.05, 0.26], BLANCO, null],
      [[0.01, 0.37, 0.01], [0.34, 0.05, 0.26], mezcla(BLANCO, FONDO, 0.08), null],
      ...[0.1, 0.02, -0.06].map((z) => [[0, 0.425, z], [0.24, 0.004, 0.015], GRIS_MEDIO, null, 1]),
    ],
    estante: () => [
      [[0, 0.03, 0], [0.62, 0.03, 0.22], GRIS_MEDIO, null],
      [[0, 0.62, 0], [0.62, 0.03, 0.22], GRIS_MEDIO, null],
      [[-0.6, 0.34, 0], [0.03, 0.31, 0.22], GRIS_MEDIO, null],
      [[0.6, 0.34, 0], [0.03, 0.31, 0.22], GRIS_MEDIO, null],
      [[-0.32, 0.2, 0], [0.13, 0.14, 0.13], GRIS_LINEA, null],
      [[0, 0.2, 0], [0.13, 0.14, 0.13], AMARILLO, null],
      [[0.32, 0.2, 0], [0.13, 0.14, 0.13], GRIS_LINEA, null],
      [[-0.18, 0.8, 0], [0.13, 0.15, 0.13], GRIS_LINEA, null],
      [[0.2, 0.8, 0], [0.13, 0.15, 0.13], GRIS_LINEA, null],
      [[0, 0.3, 0.135], [0.05, 0.05, 0.004], BLANCO, null, 1],
    ],
    camara: () => [
      tarima(0.3, 0.25),
      [[0, 0.42, 0], [0.035, 0.38, 0.035], GRIS_MEDIO, null],
      [[0, 0.95, 0], [0.32, 0.2, 0.22], GRIS_LINEA, null],
      [[-0.12, 1.2, 0], [0.09, 0.05, 0.12], GRIS_MEDIO, null],
      [[0, 0.95, 0.3], [0.13, 0.13, 0.08], PANTALLA, null],
      [[0, 0.95, 0.385], [0.085, 0.085, 0.004], VIDRIO, null, 1],
      [[0.22, 1.08, 0.225], [0.03, 0.03, 0.004], ROJO, null, 1],
    ],
    red: () => {
      const p = [
        tarima(0.32, 0.22),
        [[0, 0.33, 0], [0.03, 0.3, 0.03], GRIS_MEDIO, null],
        [[0, 0.95, 0], [0.5, 0.36, 0.035], GRIS_LINEA, null],
        [[0, 0.95, 0.037], [0.45, 0.31, 0.004], PANTALLA, null, 1],
        [[-0.36, 0.95, 0.042], [0.008, 0.24, 0.003], GRIS_MEDIO, null, 2],
        [[0, 0.71, 0.042], [0.36, 0.008, 0.003], GRIS_MEDIO, null, 2],
      ];
      for (let i = 0; i < 9; i++) {
        const x = -0.3 + i * 0.075;
        const y = 0.76 + 0.42 * Math.exp(-i / 1.8);
        p.push([[x, y, 0.045], [0.032, 0.032, 0.004], mezcla(VERDE, CIAN, i / 8), null, 3]);
      }
      return p;
    },
    grafica: () => {
      const p = [tarima(0.62, 0.18), [[0, 0.075, 0.16], [0.6, 0.012, 0.004], mezcla(VERDE, FONDO, 0.3), null, 1]];
      const velas = [[-0.46, 0.22, 0.42, VERDE], [-0.23, 0.36, 0.28, ROJO], [0, 0.32, 0.62, VERDE], [0.23, 0.56, 0.46, ROJO], [0.46, 0.5, 0.92, VERDE]];
      for (const [x, a, b, color] of velas) {
        const lo = Math.min(a, b), hi = Math.max(a, b);
        p.push([[x, (0.06 + hi + 0.1) / 2, 0], [0.012, (hi + 0.1 - 0.06) / 2, 0.012], GRIS_LINEA, null]);
        p.push([[x, (lo + hi) / 2, 0], [0.075, (hi - lo) / 2, 0.075], color, null]);
      }
      return p;
    },
    robotito: () => partesRobot(VERDE),
  };

  function partesRobot(color, oficios = []) {
    const c2 = mezcla(color, FONDO, 0.22), c3 = mezcla(color, FONDO, 0.45);
    const bombillo = mezcla(c3, BLANCO, 1);
    return [
      [[-0.24, 0.15, 0], [0.13, 0.15, 0.17], c3, null],
      [[0.24, 0.15, 0], [0.13, 0.15, 0.17], c3, null],
      [[0, 0.68, 0], [0.45, 0.38, 0.3], color, null],
      [[0, 0.72, 0.31], [0.24, 0.15, 0.012], PANTALLA, null, 1],
      [[0.1, 0.76, 0.33], [0.05, 0.05, 0.01], bombillo, null, 2],
      [[-0.58, 0.72, 0], [0.1, 0.3, 0.12], c2, null],
      [[0.58, 0.72, 0], [0.1, 0.3, 0.12], c2, null],
      [[0, 1.1, 0], [0.16, 0.05, 0.16], c3, null],
      [[0, 1.52, 0], [0.56, 0.38, 0.42], color, null],
      [[0, 1.5, 0.43], [0.44, 0.24, 0.012], PANTALLA, null, 1],
      [[-0.2, 1.52, 0.45], [0.08, 0.1, 0.01], BLANCO, null, 2],
      [[0.2, 1.52, 0.45], [0.08, 0.1, 0.01], BLANCO, null, 2],
      [[-0.6, 1.52, 0], [0.05, 0.12, 0.12], c2, null],
      [[0.6, 1.52, 0], [0.05, 0.12, 0.12], c2, null],
      [[0, 2.02, 0], [0.03, 0.13, 0.03], GRIS_LINEA, null],
      [[0, 2.22, 0], [0.08, 0.08, 0.08], bombillo, null],
      ...oficios.flatMap((o) => OFICIOS[o] || []),
    ];
  }

  function conObjeto(partes, objeto) {
    if (!OBJETOS[objeto]) return partes;
    const escala = objeto === 'robotito' ? 0.55 : 1;
    return partes.concat(mover(OBJETOS[objeto](), objeto === 'computador' ? 1.55 : 1.3, 0, escala));
  }

  function limites(lista) {
    const pts = lista.flatMap(([, cara]) => cara);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => -p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }

  const marcos = {};
  function marcoComun(giro) {
    if (marcos[giro]) return marcos[giro];
    const mundo = girar(giro);
    const todos = Object.keys(OFICIOS);
    let [x0, y0, x1, y1] = limites(caras(partesRobot(CIAN, todos), mundo));
    for (const o of Object.keys(OBJETOS)) {
      const [a, b, c, d] = limites(caras(conObjeto(partesRobot(CIAN, todos), o), mundo));
      x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, d);
    }
    const [rx0, , rx1] = limites(caras(partesRobot(CIAN), mundo));
    return (marcos[giro] = { x0, y0, x1, y1, centro: (rx0 + rx1) / 2 });
  }

  function svg({ color = CIAN, oficios = [], objeto = '', giro = 0.35, titulo = '', marco = false } = {}) {
    const lista = caras(conObjeto(partesRobot(color, oficios), objeto), girar(giro));
    let [x0, y0, x1, y1] = limites(lista);
    if (marco) {
      const mc = marcoComun(giro);
      ({ x0, y0, x1, y1 } = mc);
      if (!OBJETOS[objeto]) {
        const medio = (x1 - x0) / 2;
        x0 = mc.centro - medio; x1 = mc.centro + medio;
      }
    }
    return dibujar('robot', [x0, y0, x1, y1], 0.04, titulo, poligonos(lista));
  }

  const f = (n) => (Math.round(n * 1000) / 1000).toString();
  const poligonos = (lista) => lista.map(([, cara, tono]) =>
    `<polygon points="${cara.map((p) => `${f(p[0])},${f(-p[1])}`).join(' ')}" fill="${tono}" stroke="${tono}" stroke-width="0.006" stroke-linejoin="round"/>`).join('');
  const dibujar = (clase, [x0, y0, x1, y1], m, titulo, dentro) =>
    `<svg class="${clase}" viewBox="${f(x0 - m)} ${f(y0 - m)} ${f(x1 - x0 + 2 * m)} ${f(y1 - y0 + 2 * m)}" role="img" aria-label="${titulo}">${dentro}</svg>`;

  function colocar(partes, { x = 0, y = 0, z = 0, escala = 1, giro = 0 } = {}) {
    const c = Math.cos(giro), s = Math.sin(giro);
    const ubicar = ([a, b, d]) => [(a * c + d * s) * escala + x, b * escala + y, (-a * s + d * c) * escala + z];
    return partes.map(([centro, medio, color, brazo, capa = 0]) => {
      const antes = typeof brazo === 'function' ? brazo : typeof brazo === 'number' ? levantar(brazo) : null;
      return [centro, medio, color, antes ? (v) => ubicar(antes(v)) : ubicar, capa];
    });
  }

  function robotActor({ color = CIAN, oficios = [], saluda = 0 }) {
    const partes = partesRobot(color, oficios);
    if (!saluda) return partes;
    const c = Math.cos(saluda), s = Math.sin(saluda), h = [0.58, 0.98];
    const alzar = ([x, y, z]) => {
      const a = x - h[0], b = y - h[1];
      return [a * c - b * s + h[0], a * s + b * c + h[1], z];
    };
    return partes.map((p) => (p[0][0] > 0.5 && p[0][1] < 1.2 ? [p[0], p[1], p[2], alzar, p[4]] : p));
  }

  function escena(actores, { giro = 0.3, titulo = '' } = {}) {
    const mundo = girar(giro);
    const grupos = actores.map((a) => {
      const base = a.objeto ? OBJETOS[a.objeto]() : robotActor({ color: a.robot, oficios: a.oficios, saluda: a.saluda });
      return caras(colocar(base, a), mundo);
    });
    return dibujar('escena-robots', limites(grupos.flat()), 0.06, titulo,
      grupos.map((lista, i) => `<g class="actor" style="--i:${i}">${poligonos(lista)}</g>`).join(''));
  }

  return { svg, escena };
})();
