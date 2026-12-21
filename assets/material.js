const { REPO, TIPOS, escapar, enLinea, plano, dominio, tipoEIdiomas, etiquetas, texto, IMAGENES, imagenDe } = Comun;
const PALETA = ['#33c9d6', '#4fd6a0', '#f5b94d', '#c79bff', '#5fb0ff', '#ff5a61'];
const OMITIR = ['tabla de contenidos', 'cómo contribuir'];
const PRINCIPALES = 3;

let consulta = '';
let filtrosMaterial;
let SECCIONES = [];

const slug = (t) => t.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

const RE_ITEM = /^( {2})?- \[(.+?)\]\((\S+?)\)(.*)$/;
const RE_IMAGEN = /<!--\s*imagen:\s*(\S+?)\s*-->/i;
const RE_RECOMIENDA = /\s*\*Recomendado por ([^*]+?)\.?\*\s*/i;

function leerItems(lineas) {
  const items = [];
  const notas = [];
  let actual = null;
  let parte = null;

  for (const linea of lineas) {
    const m = linea.match(RE_ITEM);
    if (m) {
      const [, sangria, titulo, url, tags] = m;
      const it = { titulo, url, ...tipoEIdiomas(tags), imagen: (tags.match(RE_IMAGEN) || [])[1] || '', desc: [] };
      if (sangria) {
        actual?.partes.push(it);
        parte = it;
      } else {
        it.partes = [];
        items.push(actual = it);
        parte = null;
      }
      continue;
    }
    const t = linea.trim();
    if (!t || t === '---' || t.startsWith('<div') || t.startsWith('</div')) continue;

    if (actual && /^\s{2,}/.test(linea)) {
      const destino = parte && /^ {4}/.test(linea) ? parte : actual;
      const img = t.match(RE_IMAGEN);
      if (img) destino.imagen = img[1];
      const limpio = t.replace(RE_IMAGEN, '').trim();
      if (limpio) destino.desc.push(limpio);
      continue;
    }
    if (t.startsWith('#') || t.startsWith('<!--')) continue;
    actual = parte = null;
    notas.push(t);
  }

  for (const it of items.flatMap((ficha) => [...ficha.partes, ficha])) {
    Comun.clasificar(it);
    let d = it.desc.join(' ');
    const r = d.match(RE_RECOMIENDA);
    it.recomienda = r ? r[1].trim() : '';
    if (r) d = d.replace(RE_RECOMIENDA, ' ').trim();
    it.desc = d;
    it.busqueda = plano([it.titulo, d, it.tipo, ...it.idiomas, it.autor, it.recomienda, Comun.serieRecurso(it)].join(' '));
  }
  return { items, notas };
}

function leerReadme(md) {
  const secciones = [];
  let actual = null;
  let enCodigo = false;
  for (const linea of md.replace(/\r/g, '').split('\n')) {
    if (linea.startsWith('```')) enCodigo = !enCodigo;
    const h = !enCodigo && linea.match(/^## (.+)$/);
    if (h) secciones.push((actual = { titulo: h[1].trim(), lineas: [] }));
    else actual?.lineas.push(linea);
  }
  return secciones;
}

const RE_LOGO_GENERICO = /arxiv-logo|kaggle-wordmark|kaggle[^/]*logo/i;
const RE_LOGO = /kaggle-wordmark|logo_pda/i;
let REPETIDAS = new Set();

function marcarRepetidas(items) {
  const usos = {};
  for (const it of items) {
    const src = it.imagen || IMAGENES[it.url];
    if (src) (usos[src] ||= new Set()).add(it.url);
  }
  REPETIDAS = new Set(Object.keys(usos).filter((src) => usos[src].size >= 3));
}

const esGenerica = (src) => RE_LOGO_GENERICO.test(src) || REPETIDAS.has(src);

const idArxiv = (url) => (url.match(/arxiv\.org\/(?:abs|pdf|html)\/(\d{4}\.\d{4,5}|[a-z-]+\/\d{7})/i) || [])[1] || '';

const OFICIO_TIPO = { Curso: 'birrete', Video: 'audifonos', Libro: 'gafas', Repo: 'llave', Sitio: 'lupa', Paper: 'lupa' };

const OBJETO_TEMA = [
  [/visi[oó]n/, 'camara'],
  [/lenguaje natural|nlp/, 'papers'],
  [/redes neuronales|modelos de lenguaje|aplicaciones de ia|^rag$|agentes/, 'robotito'],
  [/despliegue|operaci[oó]n de modelos|mlops/, 'contenedores'],
  [/ingenier[ií]a de datos|limpieza/, 'tuberia'],
  [/bases de datos/, 'estante'],
  [/matem[aá]ticas|estad[ií]stica|estoc[aá]stic|econometr/, 'campana'],
  [/visualizaci[oó]n|finan|riesgo|portafolio|mercado|derivados|backtesting/, 'barras'],
];
const objetoDe = (tema = '') => (OBJETO_TEMA.find(([re]) => re.test(tema.toLowerCase())) || [])[1] || 'computador';

const robotsCache = {};
function robotDe(tipo, objeto) {
  if (typeof Robots === 'undefined') return '';
  const clave = `${tipo}|${objeto}`;
  if (!(clave in robotsCache)) {
    try {
      robotsCache[clave] = Robots.svg({ color: TIPOS[tipo] || TIPOS.Curso, oficios: OFICIO_TIPO[tipo] ? [OFICIO_TIPO[tipo]] : [], objeto, giro: -0.45 });
    } catch { robotsCache[clave] = ''; }
  }
  return robotsCache[clave];
}

const RE_VERBO = /^(?:y\s+|e\s+)?(?:implementa|define|compara|desarrolla|deriva|ajusta|revisa|calcula|aplica|entrena|prepara|estima|presenta|relaciona|formula|explica|carga|examina|contrasta|asigna|valida|mide|construye|recorre|cubre|practica|diseña|elige|usa|interpreta|transforma|explora|convierte|aísla|evalúa|despliega|resuelve|programa|crea|analiza|modela|simula|optimiza|trabaja|estudia|separa|formaliza|describe|ejecuta|varía|transfiere|evita|integra|registra|instrumenta|genera|entrega|experimenta|comprueba|combina|introduce|muestra|distingue|organiza|añade|llama|conecta|guarda|codifica|vectoriza|imputa|escala|representa|declara|expone|prueba)\b\s*/i;
const RE_ARTICULO = /^(?:el|la|los|las|un|una|unos|unas|su|sus|del|al)\s+/i;
const RE_RUIDO = /^(?:con|desde|hasta|para|sin|en|de|curso|libro|serie|lista|videos?|español|inglés|notebooks?|cuadernos?|ejemplos?|ejercicios?|código|tutoriales?|artículos?|notas|lecciones|figuras|laboratorios?|certificado|exámenes|material|marcos|derivaciones|explicaciones|problemas|documentación|guía|taller|manuscrito|proyecto|programa|clases)\b/i;
const RE_CORTE = /\s+(?:con|para|antes|sin|desde|hasta|que|donde|según|tras|mediante|sobre|aplicad[oa]s?|en (?:python|pytorch|tensorflow|r|el|la|un|una))\b.*$/i;
const RE_INICIO = /^.*?\b(?:sobre|como|cubren?|explica|enseña|practicar|incluye|trata|abarca|recorre|entre)\s+/i;

function conceptos(desc = '') {
  const d = desc.replace(/<!--.*?-->/g, '').replace(/\*[^*]*\*/g, '').replace(/\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`_]/g, '');
  let mejor = [];
  for (let f of d.split(/(?<=[.;])\s+/)) {
    f = f.replace(/[.;]\s*$/, '');
    const dos = f.indexOf(':');
    f = dos >= 0 ? f.slice(dos + 1) : f.replace(RE_INICIO, '').replace(RE_VERBO, '');
    const partes = f.split(/,\s*/);
    partes.push(...partes.pop().split(/\s+(?:y|e|o)\s+/));
    if (partes.length < 3) continue;
    const lista = partes.map((p) => p.trim().replace(RE_VERBO, '').replace(RE_ARTICULO, '').replace(RE_CORTE, '').trim())
      .filter((p) => p && !RE_RUIDO.test(p) && !RE_VERBO.test(p) && p.split(/\s+/).length <= 3 &&
        !/^(?:[A-ZÁÉÍÓÚ][a-záéíóúñ]+\s*){2,}$/.test(p));
    if (lista.length >= 3 && lista.length > mejor.length) mejor = lista;
  }
  return mejor.slice(0, 4).map((p) => p[0].toUpperCase() + p.slice(1));
}

function portada(it) {
  const div = document.createElement('div');
  div.className = 'foto portada';
  div.style.setProperty('--c', TIPOS[it.tipo] || TIPOS.Curso);
  const arxiv = idArxiv(it.url);
  const sello = arxiv ? `arxiv ${arxiv}` : dominio(it.url);
  const lista = conceptos(it.desc);
  div.innerHTML =
    '<div class="portada-texto">' +
    (sello ? `<span class="portada-sello">${escapar(sello)}</span>` : '') +
    (it.tema ? `<span class="portada-tema${lista.length ? '' : ' sola'}">${escapar(it.tema)}</span>` : '') +
    (lista.length ? `<span class="portada-conceptos">${lista.map((c) => `<span>${escapar(c)}</span>`).join('')}</span>` : '') +
    '</div>' +
    `<div class="portada-robot" aria-hidden="true">${robotDe(it.tipo, objetoDe(it.tema))}</div>`;
  return div;
}

function foto(it) {
  const src = imagenDe(it);
  if (!src || (!it.imagen && esGenerica(src))) return portada(it);
  return Comun.foto(src, RE_LOGO.test(src) ? 'foto foto-logo' : 'foto', () => portada(it));
}

function tarjeta(it) {
  const art = document.createElement('article');
  art.className = 'tarjeta';
  art.appendChild(foto(it));
  const tags = etiquetas(it);
  const serie = Comun.serieRecurso(it);
  art.insertAdjacentHTML('beforeend', '<div class="texto">' +
    (tags ? `<div class="etiquetas">${tags}</div>` : '') +
    `<h3><a href="${escapar(it.url)}" target="_blank" rel="noopener">${enLinea(it.titulo)}</a></h3>` +
    (serie ? `<p class="serie-recurso">${escapar(serie)}</p>` : '') +
    (it.desc ? `<p class="desc">${enLinea(it.desc)}</p>` : '') +
    (it.recomienda ? `<p class="recomienda">Recomendado por <b>${escapar(it.recomienda)}</b></p>` : '') +
    '</div>');
  return (it.el = art);
}

function pintarSeccion(s, i) {
  const sec = document.createElement('section');
  sec.className = 'seccion';
  sec.id = s.id;
  sec.style.setProperty('--acento', s.color);
  sec.style.animationDelay = `${Math.min(i * 40, 300)}ms`;

  sec.innerHTML =
    `<div class="seccion-cabeza"><h2>${escapar(s.titulo)}</h2><span class="cuenta"></span></div>` +
    '<div class="en-rutas" hidden></div>' +
    s.notas.map((n) => `<p class="nota">${enLinea(n)}</p>`).join('');

  const rejilla = document.createElement('div');
  rejilla.className = 'rejilla';
  for (const it of s.items) rejilla.appendChild(tarjeta(it));
  for (const it of s.extra) rejilla.appendChild(tarjeta(it)).dataset.extra = '1';
  sec.appendChild(rejilla);

  if (s.extra.length) {
    s.boton = sec.appendChild(Object.assign(document.createElement('button'), { className: 'ver-mas', type: 'button' }));
    s.boton.addEventListener('click', () => {
      s.abierta = !s.abierta;
      filtrar();
      if (!s.abierta) sec.scrollIntoView({ block: 'start' });
    });
  }
  s.el = sec;
  s.cuentaEl = sec.querySelector('.cuenta');
  return sec;
}

const TEMATICAS = [
  ['Fundamentos', ['Programación', 'Control de versiones', 'Matemáticas y estadística', 'Bases de datos']],
  ['Datos', ['Limpieza de datos', 'Visualización de datos', 'Ingeniería de datos']],
  ['Machine learning', ['Aprendizaje automático', 'Redes neuronales', 'Visión por computador',
    'Evaluación, despliegue y operación de modelos', 'Nube']],
  ['IA generativa', ['Procesamiento de lenguaje natural', 'Modelos de lenguaje', 'Agentes', 'RAG']],
  ['Finanzas cuantitativas', ['Matemáticas financieras y procesos estocásticos', 'Econometría y series temporales',
    'Derivados financieros', 'Microestructura de mercados', 'Finanzas cuantitativas y backtesting',
    'Riesgo financiero', 'Portafolios y optimización', 'C++ y sistemas de alto rendimiento']],
  ['Material extra', ['Repositorios de datos']],
];

function agruparPorTematica(secciones) {
  const grupos = TEMATICAS.map(([nombre, titulos]) => ({ nombre, titulos: titulos.map(plano), secciones: [] }));
  const otros = { nombre: 'Otros', titulos: [], secciones: [] };
  for (const s of secciones) {
    (grupos.find((g) => g.titulos.includes(plano(s.titulo))) || otros).secciones.push(s);
  }
  return [...grupos, otros].filter((g) => g.secciones.length);
}

function pintarIndice() {
  const nav = document.getElementById('indice');
  nav.innerHTML = '<a class="a-rutas" href="#rutas"><span class="punto"></span>Rutas profesionales</a>';
  for (const g of agruparPorTematica(SECCIONES)) {
    const bloque = nav.appendChild(document.createElement('div'));
    bloque.className = 'indice-grupo';
    bloque.innerHTML = `<p class="indice-tema">${escapar(g.nombre)}</p>`;
    for (const s of g.secciones) {
      s.grupoEl = bloque;
      const a = bloque.appendChild(document.createElement('a'));
      a.href = `#${s.id}`;
      a.style.setProperty('--acento', s.color);
      a.innerHTML = `<span class="punto"></span>${escapar(s.titulo)}<span class="n"></span>`;
      s.indiceEl = a;
    }
  }
}

function filtrar() {
  const palabras = plano(consulta).split(/\s+/).filter(Boolean);
  const activo = palabras.length > 0 || filtrosMaterial.activo();
  const coincide = (recurso, contexto = '') => filtrosMaterial.coincide(recurso) &&
    palabras.every((palabra) => recurso.busqueda.includes(palabra) || contexto.includes(palabra));
  const mostrarFicha = (it, mostrar) => {
    const encontrada = coincide(it) || it.partes.some((parte) => coincide(parte, it.busqueda));
    it.el.hidden = !(mostrar && encontrada);
    return Number(encontrada);
  };

  let total = 0;
  for (const s of SECCIONES) {
    const principales = s.items.reduce((n, it) => n + mostrarFicha(it, true), 0);
    const extraVis = s.extra.reduce((n, it) => n + mostrarFicha(it, activo || s.abierta), 0);
    const n = principales + extraVis;
    total += n;
    s.el.hidden = n === 0;
    s.cuentaEl.textContent = `${n} ${n === 1 ? 'recurso' : 'recursos'}`;
    s.indiceEl.querySelector('.n').textContent = n;
    s.indiceEl.classList.toggle('vacia', n === 0);
    s.n = n;
    if (s.boton) {
      s.boton.hidden = activo || extraVis === 0;
      s.boton.textContent = s.abierta ? '− Ver menos' : `+ Ver ${extraVis} más`;
    }
  }
  for (const bloque of new Set(SECCIONES.map((s) => s.grupoEl))) {
    bloque?.classList.toggle('vacia', SECCIONES.every((s) => s.grupoEl !== bloque || s.n === 0));
  }
  document.getElementById('sinResultados').hidden = total > 0;
}

function pintarContribuir(sec) {
  if (!sec) return;
  const ini = sec.lineas.findIndex((l) => l.startsWith('```'));
  const fin = sec.lineas.findIndex((l, i) => i > ini && l.startsWith('```'));
  const plantilla = ini >= 0 && fin > ini ? sec.lineas.slice(ini + 1, fin).join('\n').trim() : '';
  document.getElementById('contribuir').innerHTML =
    '<h2>¿CONOCES UN BUEN RECURSO?</h2>' +
    '<p>Agrega el recurso al README con este formato.</p>' +
    (plantilla ? `<pre><code>${escapar(plantilla)}</code></pre>` : '') +
    `<a class="boton" href="${REPO}/edit/main/README.md" target="_blank" rel="noopener">Editar el README</a>`;
}

function seguirIndice() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (e.isIntersecting) for (const s of SECCIONES) s.indiceEl.classList.toggle('actual', s.el === e.target);
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  for (const s of SECCIONES) obs.observe(s.el);
}

async function iniciar() {
  const main = document.getElementById('contenido');
  try {
    const [md] = await Promise.all([texto('README.md'), Comun.imagenes, Comun.clasificacion]);
    const secciones = leerReadme(md);

    SECCIONES = secciones.filter((s) => !OMITIR.includes(s.titulo.toLowerCase())).map((s, i) => {
      const { items, notas } = leerItems(s.lineas);
      for (const it of items) it.tema = s.titulo;
      return {
        titulo: s.titulo, id: slug(s.titulo), color: PALETA[i % PALETA.length], notas, abierta: false,
        items: items.slice(0, PRINCIPALES), extra: items.slice(PRINCIPALES),
      };
    });
    SECCIONES = agruparPorTematica(SECCIONES).flatMap((g) => g.secciones);

    const todos = SECCIONES.flatMap((s) => [...s.items, ...s.extra]);
    marcarRepetidas(todos);
    main.innerHTML = '';
    SECCIONES.forEach((s, i) => main.appendChild(pintarSeccion(s, i)));
    main.insertAdjacentHTML('beforeend', '<p class="sin-resultados" id="sinResultados" hidden>No hay material con esos filtros. Prueba con otra búsqueda.</p>');

    pintarIndice();
    pintarContribuir(secciones.find((s) => s.titulo.toLowerCase() === 'cómo contribuir'));

    const busca = document.getElementById('busca');
    busca.value = new URLSearchParams(location.search).get('q') || '';
    consulta = busca.value.trim();
    const recursosFiltrables = todos.flatMap((it) => [it, ...it.partes]);
    filtrosMaterial = Comun.controlesRecursos(document.getElementById('filtrosMaterial'), recursosFiltrables, filtrar);
    filtrar();
    seguirIndice();
    busca.addEventListener('input', () => { consulta = busca.value.trim(); filtrar(); });

    window.MATERIAL = { secciones: SECCIONES };
    document.dispatchEvent(new Event('material:listo'));

    if (location.hash && !location.hash.startsWith('#ruta/')) {
      try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch {}
    }
  } catch (e) {
    console.error(e);
    main.innerHTML =
      '<p class="sin-resultados">No se pudo leer el README. Si abriste el archivo directamente, sirve la carpeta con ' +
      '<code>python -m http.server</code> y entra a <code>http://localhost:8000</code>.</p>';
  }
}

iniciar();
