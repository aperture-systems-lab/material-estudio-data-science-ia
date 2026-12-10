import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { crearPuntuador } from '../assets/test-vocacional.mjs';

const json = (ruta) => JSON.parse(readFileSync(new URL(ruta, import.meta.url), 'utf8'));
const config = json('../assets/test-vocacional.json');
const arbol = json('../roadmaps/jerarquia.json');
const hojas = (nodo) => nodo.ruta ? [nodo.ruta] : nodo.hijos.flatMap(hojas);
const familias = new Map(arbol.flatMap((familia) => hojas(familia).map((id) => [id, familia.titulo])));

// Las elecciones siguen el orden de las preguntas. null representa la opción neutral.
const personas = {
  'data-analyst': ['entender', 'tablas', 'resumen', null, 'evidencia', null, 'conversar', null, null, 'decision'],
  'data-scientist': ['anticipar', 'tablas', 'muestra', 'experimento', 'evidencia', 'metricas', 'indagar', null, null, 'generalizar'],
  'analytics-engineer': ['organizar', 'tablas', 'definiciones', 'reglas', 'evidencia', 'metricas', 'conversar', null, null, 'coherencia'],
  'ml-engineer-vision': ['anticipar', 'imagenes', 'cambio', 'experimento', 'metodo', null, 'indagar', null, 'fotos', 'generalizar'],
  'ml-engineer-nlp': ['anticipar', 'textos', 'cambio', 'experimento', 'metodo', null, 'indagar', null, 'mensajes', 'generalizar'],
  'ml-engineer-recsys': ['anticipar', 'preferencias', 'cambio', 'experimento', 'piloto', 'errores', 'entregar', null, 'lecturas', 'generalizar'],
  'ai-engineer': ['construir', 'guias', 'cambio', 'pantalla', 'piloto', 'errores', 'entregar', null, 'asistente', 'uso'],
  'ai-researcher': ['probar', null, 'cambio', 'experimento', 'metodo', null, 'indagar', null, null, 'hallazgo'],
  'data-engineer': ['organizar', 'eventos', 'definiciones', 'flujo', 'repetible', 'ingreso', 'mantener', null, null, 'coherencia'],
  mlops: ['organizar', 'eventos', 'cambio', 'actualizacion', 'repetible', 'alertas', 'mantener', null, null, 'estabilidad'],
  'full-stack': ['construir', null, null, 'pantalla', 'piloto', 'errores', 'entregar', null, null, 'uso'],
  'quant-researcher': ['probar', 'mercados', 'muestra', 'experimento', 'evidencia', null, 'indagar', 'hipotesis', null, 'hallazgo'],
  'quant-developer': ['construir', 'mercados', null, 'velocidad', 'repetible', 'saturacion', 'mantener', 'motor', null, 'estabilidad'],
  'quant-trader': ['decidir', 'mercados', 'extremos', null, 'perdidas', null, 'reaccionar', 'ejecucion', null, 'decision'],
  'risk-quant': ['decidir', 'mercados', 'extremos', null, 'perdidas', null, 'anticipar', 'estres', null, 'control'],
  'quant-ml-researcher': ['anticipar', 'mercados', 'cambio', 'experimento', 'metodo', null, 'indagar', 'prediccion', null, 'generalizar'],
};

function verificarPesos(pesos, maximo) {
  assert.ok(Object.keys(pesos).length > 0);
  for (const [clave, n] of Object.entries(pesos)) {
    assert.ok(Object.hasOwn(config.dimensiones, clave), clave);
    assert.ok(Number.isInteger(n) && n > 0 && n <= maximo, `${clave}: ${n}`);
  }
}

assert.ok(config.preguntas.length > 0 && config.preguntas.length <= 10);
assert.deepEqual(Object.keys(config.perfiles).sort(), [...familias.keys()].sort());
assert.deepEqual(Object.keys(personas).sort(), [...familias.keys()].sort());
assert.ok(config.neutral.trim());
assert.equal(new Set(config.preguntas.map(({ texto }) => texto)).size, config.preguntas.length);
for (const { texto, opciones } of config.preguntas) {
  assert.ok(texto.trim() && opciones.length >= 2);
  assert.equal(new Set(opciones.map(({ id }) => id)).size, opciones.length, texto);
  for (const opcion of opciones) {
    assert.ok(opcion.texto.trim() && /^[a-z-]+$/.test(opcion.id));
    // Cada elección toca al menos dos dimensiones con una intensidad comparable.
    assert.ok(Object.keys(opcion.pesos).length >= 2);
    const total = Object.values(opcion.pesos).reduce((a, b) => a + b, 0);
    assert.ok(total >= 5 && total <= 7, opcion.id);
    verificarPesos(opcion.pesos, 3);
  }
}
Object.values(config.perfiles).forEach((pesos) => verificarPesos(pesos, 5));

const puntuar = crearPuntuador(config);
const vacias = config.preguntas.map(() => null);
const resultados = Object.entries(personas).map(([id, respuestas]) => {
  const resultado = puntuar(respuestas);
  const { rutas } = resultado;
  assert.deepEqual(puntuar(respuestas), resultado);
  assert.ok(rutas.every(({ afinidad }) => afinidad >= 0 && afinidad <= 100));
  assert.equal(rutas.length, familias.size);
  console.log(`${id}: ${rutas.slice(0, 3).map(({ id, afinidad }) => `${id} ${afinidad.toFixed(1)}`).join(', ')}`);
  return { id, rutas };
});
assert.deepEqual(puntuar(vacias), { rutas: [], respondidas: 0, mixto: false });
assert.throws(() => puntuar(vacias.slice(1)), /Faltan respuestas/);
assert.throws(() => puntuar(['invalida', ...vacias.slice(1)]), /Respuesta desconocida/);
assert.throws(() => crearPuntuador({ ...config, preguntas: [...config.preguntas, config.preguntas[0]] }), /diez/);

for (const { id, rutas } of resultados) {
  assert.equal(rutas[0].id, id);
  assert.equal(rutas[0].puesto, 1);
  assert.ok(rutas[0].ejemplo.length > 0 && rutas[0].razones.length > 0);
}

const afinidad = ({ rutas }, id) => rutas.find((ruta) => ruta.id === id).afinidad;
const vecinas = [
  ['data-analyst', 'data-scientist'],
  ['analytics-engineer', 'data-engineer'],
  ['ai-engineer', 'ai-researcher'],
  ['ai-engineer', 'full-stack'],
  ['ml-engineer-vision', 'mlops'],
  ['ml-engineer-vision', 'ml-engineer-nlp'],
  ['ml-engineer-nlp', 'ml-engineer-recsys'],
  ['quant-researcher', 'quant-ml-researcher'],
  ['quant-developer', 'full-stack'],
  ['quant-trader', 'quant-researcher'],
  ['risk-quant', 'quant-researcher'],
  ['quant-trader', 'risk-quant'],
];
for (const [a, b] of vecinas) {
  for (const [propia, cercana] of [[a, b], [b, a]]) {
    const resultado = puntuar(personas[propia]);
    assert.ok(afinidad(resultado, propia) - afinidad(resultado, cercana) > 0.5, `${propia} / ${cercana}`);
  }
}

const proyectoMixto = ['anticipar', 'imagenes', 'cambio', 'experimento', 'metodo', null, 'indagar', null, 'mensajes', 'generalizar'];
const mezcla = puntuar(proyectoMixto);
assert.ok(mezcla.mixto, 'Las tres primeras afinidades deberían quedar cerca');
assert.ok(afinidad(mezcla, 'ml-engineer-vision') < afinidad(puntuar(personas['ml-engineer-vision']), 'ml-engineer-vision'));
assert.ok(afinidad(mezcla, 'ml-engineer-nlp') < afinidad(puntuar(personas['ml-engineer-nlp']), 'ml-engineer-nlp'));
const contradictorio = ['construir', 'mercados', 'extremos', 'pantalla', 'perdidas', 'errores', 'anticipar', 'estres', null, 'uso'];
const tension = puntuar(contradictorio);
for (const id of ['risk-quant', 'full-stack']) {
  assert.ok(afinidad(tension, id) > 50);
  assert.ok(afinidad(tension, id) < afinidad(puntuar(personas[id]), id));
}
const una = [...vacias];
una[1] = 'imagenes';
assert.equal(puntuar(una).rutas[0].id, 'ml-engineer-vision');
assert.ok(afinidad(puntuar(una), 'ml-engineer-vision') < 70);

const empate = crearPuntuador({ ...config, perfiles: { ...config.perfiles, gemela: config.perfiles['ai-engineer'] } });
const { rutas: empatadas } = empate(personas['ai-engineer']);
assert.deepEqual(empatadas.slice(0, 2).map(({ id, puesto }) => [id, puesto]), [['ai-engineer', 1], ['gemela', 1]]);
assert.equal(empatadas[2].puesto, 3);
const nuevoOrden = crearPuntuador({
  ...config, preguntas: config.preguntas.map((p) => ({ ...p, opciones: [...p.opciones].reverse() })),
});
const escala = crearPuntuador({ ...config, perfiles: Object.fromEntries(Object.entries(config.perfiles)
  .map(([id, perfil]) => [id, Object.fromEntries(Object.entries(perfil).map(([d, n]) => [d, n * 2]))])) });
for (const { id, rutas } of resultados) {
  const base = new Map(rutas.map((ruta) => [ruta.id, ruta.afinidad]));
  for (const otra of [nuevoOrden(personas[id]), escala(personas[id]), empate(personas[id])]) {
    for (const ruta of otra.rutas.filter((r) => r.id !== 'gemela')) {
      assert.ok(Math.abs(base.get(ruta.id) - ruta.afinidad) < 1e-9);
    }
  }
}
console.log('Mezcla visión/lenguaje:', mezcla.rutas.slice(0, 3).map(({ id }) => id).join(', '));
console.log('Preferencias en conflicto:', tension.rutas.slice(0, 3).map(({ id }) => id).join(', '));

function simular(semilla, repeticiones, elegir) {
  let estado = semilla;
  const azar = () => {
    estado = (Math.imul(1664525, estado) + 1013904223) >>> 0;
    return estado / 2 ** 32;
  };
  const stats = new Map([...familias.keys()].map((id) => [id, { suma: 0, primeros: 0 }]));
  let validos = 0;
  for (let i = 0; i < repeticiones; i++) {
    const { rutas } = puntuar(config.preguntas.map(({ opciones }, q) => elegir(opciones, azar, q)));
    if (!rutas.length) continue;
    validos++;
    const primeros = rutas.filter(({ puesto }) => puesto === 1).length;
    for (const { id, afinidad, puesto } of rutas) {
      const datos = stats.get(id);
      datos.suma += afinidad;
      if (puesto === 1) datos.primeros += 1 / primeros;
    }
  }
  return { stats, validos };
}

const uniforme = (opciones, azar) => opciones[Math.floor(azar() * opciones.length)].id;
const analitica = (opciones, azar) => {
  const preferidas = opciones.filter(({ pesos }) => pesos.analisis >= 2 || pesos.modelado >= 3);
  return uniforme(preferidas.length && azar() < 0.7 ? preferidas : opciones, azar);
};

const simulaciones = [
  ['Uniforme', simular(229, 10000, uniforme)],
  ['40% neutral', simular(541, 10000, (opciones, azar) => azar() < 0.4 ? null : uniforme(opciones, azar))],
  ['Afinidad analítica', simular(953, 10000, analitica)],
];
for (const [nombre, { stats, validos }] of simulaciones) {
  const porFamilia = new Map();
  let maxima = ['', 0];
  let minima = ['', Infinity];
  for (const [id, { suma, primeros }] of stats) {
    const familia = familias.get(id);
    porFamilia.set(familia, (porFamilia.get(familia) ?? 0) + primeros / validos * 100);
    if (primeros > maxima[1]) maxima = [id, primeros];
    if (primeros < minima[1]) minima = [id, primeros];
    if (nombre !== 'Afinidad analítica') {
      assert.ok(Math.abs(suma / validos - 50) < 1.5, `El centro se aleja del valor neutral: ${id}`);
      assert.ok(primeros > 0 && primeros / validos < 2 / familias.size, `Frecuencia extrema en ${nombre}: ${id}`);
    }
  }
  if (nombre !== 'Afinidad analítica') {
    for (const [familia, porcentaje] of porFamilia) {
      const proporcion = [...familias.values()].filter((titulo) => titulo === familia).length / familias.size;
      assert.ok(Math.abs(porcentaje / 100 / proporcion - 1) < 0.5, `Desvío de tamaño de familia: ${familia}`);
    }
  }
  console.log(`${nombre} (${validos}): ${[...porFamilia].map(([familia, porcentaje]) =>
    `${familia} ${porcentaje.toFixed(1)}%`).join(' | ')}. Frecuencia por ruta entre ${minima[0]} ${(minima[1] / validos * 100).toFixed(1)}% y ${maxima[0]} ${(maxima[1] / validos * 100).toFixed(1)}%.`);
}
const victoriasAnaliticas = ({ stats, validos }) => [...stats.entries()].reduce((suma, [id, { primeros }]) =>
  suma + (familias.get(id) === 'Data & Analytics' ? primeros / validos : 0), 0);
assert.ok(victoriasAnaliticas(simulaciones[2][1]) > victoriasAnaliticas(simulaciones[0][1]) + 0.15);
const interesCuantitativo = simular(181, 5000, (opciones, azar, q) =>
  q === 1 ? 'mercados' : q === 7 ? 'prediccion' : uniforme(opciones, azar));
const frecuencia = ({ stats, validos }, id) => stats.get(id).primeros / validos;
const cuantitativoML = frecuencia(interesCuantitativo, 'quant-ml-researcher');
assert.ok(cuantitativoML > frecuencia(simulaciones[0][1], 'quant-ml-researcher') * 3);
console.log(`Mercados y predicción fijados (${interesCuantitativo.validos}): Quantitative ML Researcher ${(cuantitativoML * 100).toFixed(1)}%.`);
console.log('Validación vocacional completa.');
