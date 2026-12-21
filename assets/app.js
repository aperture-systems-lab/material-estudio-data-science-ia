// Material de estudio · Aperture
// El material sale del README.md (y de los archivos de material-adicional que enlaza).
// Las rutas profesionales las pinta roadmaps.js en esta misma página.
// Los atributos de cada URL se comparten con el panel de las rutas.

const { REPO, TIPOS, escapar, enLinea, plano, dominio, tipoEIdiomas, etiquetas, texto, IMAGENES, imagenDe } = Comun;
const PALETA = ['#33c9d6', '#4fd6a0', '#f5b94d', '#c79bff', '#5fb0ff', '#ff5a61'];
const OMITIR = ['tabla de contenidos', 'cómo contribuir'];
const PRINCIPALES = 3; // recursos visibles por sección antes de «Ver más»

let consulta = '';
let filtrosMaterial;
let SECCIONES = [];

// Mismo id que GitHub pone a los títulos, para que los enlaces #seccion sigan funcionando.
const slug = (t) => t.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

// ---------- Lectura del README ----------

const RE_ITEM = /^( {2})?- \[(.+?)\]\((\S+?)\)(.*)$/;
const RE_MAS = /^\[Ver más[^\]]*\]\(([^)]+)\)/i;
const RE_IMAGEN = /<!--\s*imagen:\s*(\S+?)\s*-->/i;
const RE_RECOMIENDA = /\s*\*Recomendado por ([^*]+?)\.?\*\s*/i;

function leerItems(lineas) {
  const items = [];
  const notas = [];
  let mas = null;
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

    const vm = t.match(RE_MAS);
    if (vm) { mas = vm[1]; actual = parte = null; continue; }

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
    it.busqueda = plano([it.titulo, d, it.tipo, ...it.idiomas, it.autor, it.recomienda, it.nivel, it.acceso, it.prioridad,
      it.procedencia, Comun.ATRIBUTOS.uso[it.uso], Comun.serieRecurso(it)].join(' '));
  }
  return { items, notas, mas };
}

// Parte el README en secciones «## Título» (sin contar las que estén dentro de un bloque de código).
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

// ---------- Imágenes ----------

// Logos que se repiten en muchos recursos y hacen que las tarjetas se vean iguales.
const RE_LOGO_GENERICO = /arxiv-logo|kaggle-wordmark|kaggle[^/]*logo/i;
let REPETIDAS = new Set(); // imágenes que usan 3 o más recursos distintos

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

// Título sin markdown, recortado en un límite de palabra.
function tituloCorto(t, max = 80) {
  const s = t.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_]/g, '').trim();
  if (s.length <= max) return s;
  return s.slice(0, max).replace(/[\s,.;:(–—-]+\S*$/, '') + '…';
}

const OFICIO_TIPO = { Curso: 'birrete', Video: 'audifonos', Libro: 'gafas', Repo: 'llave', Sitio: 'lupa', Paper: 'lupa' };
const robotsPorTipo = {};
function robotDe(tipo) {
  if (typeof Robots === 'undefined') return '';
  if (!(tipo in robotsPorTipo)) {
    try {
      robotsPorTipo[tipo] = Robots.svg({ color: TIPOS[tipo] || TIPOS.Curso, oficios: OFICIO_TIPO[tipo] ? [OFICIO_TIPO[tipo]] : [], giro: -0.45 });
    } catch { robotsPorTipo[tipo] = ''; }
  }
  return robotsPorTipo[tipo];
}

// Portada hecha aquí cuando no hay imagen propia: fondo oscuro, color del tipo, título y un robot.
function portada(it) {
  const div = document.createElement('div');
  div.className = 'foto portada';
  div.style.setProperty('--c', TIPOS[it.tipo] || TIPOS.Curso);
  const arxiv = idArxiv(it.url);
  const sello = arxiv ? `arxiv ${arxiv}` : dominio(it.url);
  div.innerHTML =
    '<div class="portada-texto">' +
    (sello ? `<span class="portada-sello">${escapar(sello)}</span>` : '') +
    `<span class="portada-titulo">${escapar(tituloCorto(it.titulo))}</span>` +
    '</div>' +
    `<div class="portada-robot" aria-hidden="true">${robotDe(it.tipo)}</div>`;
  return div;
}

function foto(it) {
  const src = imagenDe(it);
  return !src || esGenerica(src) ? portada(it) : Comun.foto(src, 'foto', () => portada(it));
}

// ---------- Pintar ----------

function tarjeta(it) {
  const art = document.createElement('article');
  art.className = Comun.esCharla(it) ? 'tarjeta tarjeta-charla' : 'tarjeta';
  art.appendChild(foto(it));
  const tags = etiquetas(it);
  const atributos = Comun.atributos(it);
  const serie = Comun.serieRecurso(it);
  art.insertAdjacentHTML('beforeend', '<div class="texto">' +
    (tags ? `<div class="etiquetas">${tags}</div>` : '') +
    `<h3><a href="${escapar(it.url)}" target="_blank" rel="noopener">${enLinea(it.titulo)}</a></h3>` +
    (atributos ? `<p class="atributos-recurso">${atributos}</p>` : '') +
    (serie ? `<p class="serie-recurso">${escapar(serie)}</p>` : '') +
    (it.desc ? `<p class="desc">${enLinea(it.desc)}</p>` : '') +
    (it.recomienda ? `<p class="recomienda">Recomendado por <b>${escapar(it.recomienda)}</b></p>` : '') +
    (it.partes.length ? '<details class="partes-recurso"><summary>Contenido del recurso</summary><ul>' +
      it.partes.map((p) => `<li><a href="${escapar(p.url)}" target="_blank" rel="noopener">${enLinea(p.titulo)}</a>` +
        `<p class="atributos-recurso">${Comun.atributos(p)}</p>` +
        (p.desc ? `<p class="desc">${enLinea(p.desc)}</p>` : '') +
        (p.recomienda ? `<p class="recomienda">Recomendado por <b>${escapar(p.recomienda)}</b></p>` : '') + '</li>').join('') +
      '</ul></details>' : '') +
    '</div>');
  it.detallePartes = art.querySelector('.partes-recurso');
  it.detallePartes?.querySelectorAll('li').forEach((fila, i) => { it.partes[i].el = fila; });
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

function pintarIndice() {
  const nav = document.getElementById('indice');
  nav.innerHTML = '<a class="a-rutas" href="#rutas"><span class="punto"></span>Rutas profesionales</a>';
  for (const s of SECCIONES) {
    const a = nav.appendChild(document.createElement('a'));
    a.href = `#${s.id}`;
    a.style.setProperty('--acento', s.color);
    a.innerHTML = `<span class="punto"></span>${escapar(s.titulo)}<span class="n"></span>`;
    s.indiceEl = a;
  }
}

function filtrar() {
  const palabras = plano(consulta).split(/\s+/).filter(Boolean);
  const activo = palabras.length > 0 || filtrosMaterial.activo();
  const coincide = (recurso, contexto = '') => filtrosMaterial.coincide(recurso) &&
    palabras.every((palabra) => recurso.busqueda.includes(palabra) || contexto.includes(palabra));

  function mostrarFicha(it, mostrar) {
    const principal = coincide(it);
    let algunaParte = false;
    for (const parte of it.partes) {
      const visible = coincide(parte, it.busqueda);
      parte.el.hidden = !visible;
      algunaParte ||= visible;
    }
    if (it.detallePartes) {
      const soloPartes = algunaParte && !principal;
      it.detallePartes.hidden = !algunaParte;
      if (soloPartes && it.detallePartes.dataset.abiertoAntes === undefined) {
        it.detallePartes.dataset.abiertoAntes = String(it.detallePartes.open);
        it.detallePartes.open = true;
      } else if (!soloPartes && it.detallePartes.dataset.abiertoAntes !== undefined) {
        it.detallePartes.open = it.detallePartes.dataset.abiertoAntes === 'true';
        delete it.detallePartes.dataset.abiertoAntes;
      }
    }
    const encontrada = principal || algunaParte;
    it.el.hidden = !(mostrar && encontrada);
    return Number(encontrada);
  }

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
    if (s.boton) {
      s.boton.hidden = activo || extraVis === 0;
      s.boton.textContent = s.abierta ? '− Ver menos' : `+ Ver ${extraVis} más`;
    }
  }
  filtrosMaterial.mostrar(total, palabras.length > 0);
  const toggleFiltros = document.getElementById('toggleFiltros');
  if (toggleFiltros) {
    const nFiltros = [...document.querySelectorAll('#filtrosMaterial select')].filter((s) => s.value).length;
    toggleFiltros.textContent = nFiltros ? `Filtros (${nFiltros})` : 'Filtros';
  }
  document.getElementById('sinResultados').hidden = total > 0;
}

function pintarContribuir(sec) {
  if (!sec) return;
  // Solo la plantilla sale del README; el resto del texto de esa sección queda para GitHub.
  const ini = sec.lineas.findIndex((l) => l.startsWith('```'));
  const fin = sec.lineas.findIndex((l, i) => i > ini && l.startsWith('```'));
  const plantilla = ini >= 0 && fin > ini ? sec.lineas.slice(ini + 1, fin).join('\n').trim() : '';
  document.getElementById('contribuir').innerHTML =
    '<h2>¿CONOCES UN BUEN RECURSO?</h2>' +
    '<p>Agrega el recurso al Markdown y clasifica su URL en el archivo compartido.</p>' +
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

// ---------- Arranque ----------

async function iniciar() {
  const main = document.getElementById('contenido');
  try {
    const [md] = await Promise.all([texto('README.md'), Comun.imagenes, Comun.clasificacion]);
    const secciones = leerReadme(md);

    const contenido = secciones.filter((s) => !OMITIR.includes(s.titulo.toLowerCase()));
    SECCIONES = await Promise.all(contenido.map(async (s, i) => {
      const { items, notas, mas } = leerItems(s.lineas);
      let extra = [];
      if (mas) {
        try { extra = leerItems((await texto(mas)).replace(/\r/g, '').split('\n')).items; } catch { /* sin material adicional */ }
      }
      const lista = Comun.ordenarRecursos([...items, ...extra]);
      return {
        titulo: s.titulo, id: slug(s.titulo), color: PALETA[i % PALETA.length], notas, abierta: false,
        items: lista.slice(0, PRINCIPALES), extra: lista.slice(PRINCIPALES),
      };
    }));

    const todos = SECCIONES.flatMap((s) => [...s.items, ...s.extra]);
    marcarRepetidas(todos);
    main.innerHTML = '';
    SECCIONES.forEach((s, i) => main.appendChild(pintarSeccion(s, i)));
    main.insertAdjacentHTML('beforeend', '<p class="sin-resultados" id="sinResultados" hidden>No hay material con esos filtros. Prueba con otra búsqueda.</p>');

    pintarIndice();
    pintarContribuir(secciones.find((s) => s.titulo.toLowerCase() === 'cómo contribuir'));

    // ?q=texto en la URL deja la búsqueda hecha, para compartir un enlace filtrado.
    const busca = document.getElementById('busca');
    busca.value = new URLSearchParams(location.search).get('q') || '';
    consulta = busca.value.trim();
    const recursosFiltrables = todos.flatMap((it) => [it, ...it.partes]);
    filtrosMaterial = Comun.controlesRecursos(document.getElementById('filtrosMaterial'), recursosFiltrables, filtrar, () => {
      busca.value = '';
      consulta = '';
    });
    filtrar();
    seguirIndice();
    const barra = document.querySelector('.barra');
    const toggleFiltros = document.getElementById('toggleFiltros');
    toggleFiltros?.addEventListener('click', () => {
      const abierto = barra.classList.toggle('filtros-abiertos');
      toggleFiltros.setAttribute('aria-expanded', String(abierto));
    });
    busca.addEventListener('input', () => { consulta = busca.value.trim(); filtrar(); });

    // Las rutas (roadmaps.js) se enteran de que el material ya está para enlazarse con él.
    window.MATERIAL = { secciones: SECCIONES,
      porUrl: new Map(todos.flatMap((it) => [it, ...it.partes].map((r) => [Comun.claveRecurso(r.url), r]))),
    };
    document.dispatchEvent(new Event('material:listo'));

    // Un hash mal formado no debe tumbar la página entera (iría al catch de abajo).
    if (location.hash && !location.hash.startsWith('#ruta/')) {
      try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch { /* hash inválido */ }
    }
  } catch (e) {
    console.error(e);
    main.innerHTML =
      '<p class="sin-resultados">No se pudo leer el README. Si abriste el archivo directamente, sirve la carpeta con ' +
      '<code>python -m http.server</code> y entra a <code>http://localhost:8000</code>.</p>';
  }
}

iniciar();
