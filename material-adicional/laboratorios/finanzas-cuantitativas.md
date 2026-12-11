# Laboratorio reproducible de finanzas cuantitativas

La práctica usa retornos sintéticos de cuatro activos con correlación y un cambio de régimen conocido. La semilla es `20261210`. [Consulta el código](finanzas-cuantitativas.py).

Desde la raíz del repositorio, en un entorno virtual de Python 3.13.15, ejecuta:

```sh
python -m pip install numpy==2.5.5 scipy==1.18.1 scikit-learn==1.10.0
python material-adicional/laboratorios/finanzas-cuantitativas.py
```

1. Compara EWMA con Ridge para predecir varianza realizada. Usa una ventana de entrenamiento expansiva, incorpora solo etiquetas observables en cada fecha y evalúa con QLIKE. Repite el ejercicio con costos lineales de 5 y 15 puntos básicos y registra la rotación y la caída máxima.
2. Compara equiponderación con mínima varianza. Estima la covarianza con los primeros 1.200 retornos. Impón inversión total, pesos entre 0 % y 50 % y cambio total de pesos de hasta 0,40 en norma L1. Evalúa en el tramo reservado.
3. Calcula VaR y pérdida esperada en cola a un día al 97,5 %. Compara el cálculo bajo normalidad con 300.000 simulaciones bajo los mismos supuestos.

Los resultados dependen de la semilla y del generador sintético. El ejercicio omite impacto de mercado, profundidad y ejecuciones parciales. La comparación de VaR y pérdida en cola verifica la implementación bajo normalidad. Los ejercicios son locales.
