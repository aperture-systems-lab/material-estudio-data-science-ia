const promedio = (valores) => valores.reduce((suma, valor) => suma + valor, 0) / valores.length;
const empate = (a, b) => Math.abs(a - b) < 1e-9;

export function crearPuntuador({ preguntas, dimensiones, perfiles }) {
  if (!Array.isArray(preguntas) || !preguntas.length || preguntas.length > 10) {
    throw new Error('El test debe tener entre una y diez preguntas.');
  }

  const claves = Object.keys(dimensiones);
  const muestras = preguntas.map(({ opciones }) => {
    const valores = opciones.map(({ pesos }) => claves.map((clave) => pesos[clave] ?? 0));
    const medias = claves.map((_, d) => promedio(valores.map((fila) => fila[d])));
    return valores.map((fila) => fila.map((valor, d) => valor - medias[d]));
  });

  // Una dimensión repetida reparte su peso entre sus preguntas.
  const escalas = claves.map((_, d) => Math.sqrt(muestras.reduce((suma, filas) =>
    suma + promedio(filas.map((fila) => fila[d] ** 2)), 0)));
  if (escalas.some((escala) => !escala)) throw new Error('Hay dimensiones sin variación.');
  const centradas = muestras.map((filas) => filas.map((fila) => fila.map((valor, d) => valor / escalas[d])));

  const modelos = Object.keys(perfiles).sort().map((id) => {
    const perfil = claves.map((clave) => perfiles[id][clave] ?? 0);
    const aportes = centradas.map((filas) => filas.map((fila) =>
      fila.reduce((suma, valor, d) => suma + valor * perfil[d], 0)));
    const escala = Math.sqrt(aportes.reduce((suma, valores) =>
      suma + promedio(valores.map((valor) => valor ** 2)), 0));
    return { id, perfil, aportes, escala };
  });
  const indices = preguntas.map(({ opciones }) => new Map(opciones.map(({ id }, i) => [id, i])));

  return function puntuar(respuestas) {
    if (respuestas.length !== preguntas.length) throw new Error('Faltan respuestas.');
    const elegidas = respuestas.flatMap((id, q) => {
      if (id === null) return [];
      const opcion = indices[q].get(id);
      if (opcion === undefined) throw new Error(`Respuesta desconocida en la pregunta ${q + 1}.`);
      return [{ q, opcion }];
    });
    if (!elegidas.length) return { rutas: [], respondidas: 0, mixto: false };

    const rutas = modelos.map(({ id, perfil, aportes, escala }) => {
      const evidencia = elegidas.reduce((suma, { q, opcion }) => suma + aportes[q][opcion], 0);
      // Las respuestas neutrales no aportan evidencia ni reducen la escala de referencia.
      const z = escala ? evidencia / escala : 0;
      const afinidad = 50 + 50 * z / Math.hypot(4, z);
      const razones = claves.map((clave, d) => ({
        clave,
        aporte: perfil[d] * elegidas.reduce((suma, { q, opcion }) => suma + centradas[q][opcion][d], 0),
      })).filter(({ aporte }) => aporte > 1e-9).sort((a, b) => b.aporte - a.aporte);
      const ejemplo = elegidas.reduce((mejor, { q, opcion }) =>
        aportes[q][opcion] > mejor.aporte ? { aporte: aportes[q][opcion], q, opcion } : mejor, { aporte: 0 });
      return {
        id,
        afinidad,
        razones: razones.slice(0, 2).map(({ clave }) => clave),
        ejemplo: ejemplo.aporte ? preguntas[ejemplo.q].opciones[ejemplo.opcion].texto : '',
      };
    }).sort((a, b) => b.afinidad - a.afinidad);

    for (const [i, ruta] of rutas.entries()) {
      const anterior = rutas[i - 1];
      ruta.puesto = anterior && empate(anterior.afinidad, ruta.afinidad) ? anterior.puesto : i + 1;
    }
    const mixto = rutas.length >= 3 && rutas[0].afinidad - rutas[2].afinidad <= 5;
    return { rutas, respondidas: elegidas.length, mixto };
  };
}
