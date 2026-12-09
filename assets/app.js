// Material de estudio · Aperture
// El material sale del README.md (y de los archivos de material-adicional que enlaza).
// Las rutas por cargo las pinta roadmaps.js en esta misma página.
// Para agregar material basta con editar el README. Esta página no se toca.

const REPO = 'https://github.com/aperture-systems-lab/material-estudio-data-science-ia';

const PALETA = ['#33c9d6', '#4fd6a0', '#f5b94d', '#c79bff', '#5fb0ff', '#ff5a61'];
const TIPOS = {
  Curso: '#33c9d6',
  Video: '#ff5a61',
  Libro: '#f5b94d',
  Repo: '#c79bff',
  Sitio: '#5fb0ff',
  Paper: '#4fd6a0',
};
const OMITIR = ['tabla de contenidos', 'cómo contribuir'];
const PRINCIPALES = 3; // recursos visibles por sección antes de «Ver más»

const estado = { q: '', tipo: '', idioma: '' };
let SECCIONES = [];
let IMAGENES = {};

// ---------- Markdown mínimo ----------

const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function enLinea(md) {
  let s = escapar(md);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

const plano = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Mismo id que GitHub pone a los títulos, para que los enlaces #seccion sigan funcionando.
const slug = (t) => t.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

// ---------- Lectura del README ----------

const RE_ITEM = /^\s*- \[(.+?)\]\((\S+?)\)(.*)$/;
const RE_MAS = /^\[Ver más[^\]]*\]\(([^)]+)\)/i;
const RE_IMAGEN = /<!--\s*imagen:\s*(\S+?)\s*-->/i;
const RE_RECOMIENDA = /\s*\*Recomendado por ([^*]+?)\.?\*\s*/i;

function leerItems(lineas) {
  const items = [];
  const notas = [];
  let mas = null;
  let actual = null;

  for (const linea of lineas) {
    const m = linea.match(RE_ITEM);
    if (m) {
      const resto = m[3];
      const tags = [...resto.matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
      actual = {
        titulo: m[1],
        url: m[2],
        tipo: tags.find((t) => t in TIPOS) || '',
        idiomas: tags.filter((t) => !(t in TIPOS)),
        imagen: (resto.match(RE_IMAGEN) || [])[1] || '',
        desc: [],
      };
      items.push(actual);
      continue;
    }
    const t = linea.trim();
    if (!t || t === '---' || t.startsWith('<div') || t.startsWith('</div')) continue;

    const vm = t.match(RE_MAS);
    if (vm) { mas = vm[1]; actual = null; continue; }

    if (actual && /^\s{2,}/.test(linea)) {
      const img = t.match(RE_IMAGEN);
      if (img) actual.imagen = img[1];
      const limpio = t.replace(RE_IMAGEN, '').trim();
      if (limpio) actual.desc.push(limpio);
      continue;
    }
    if (t.startsWith('#') || t.startsWith('<!--')) continue;
    actual = null;
    notas.push(t);
  }

  for (const it of items) {
    let d = it.desc.join(' ');
    const r = d.match(RE_RECOMIENDA);
    it.recomienda = r ? r[1].trim() : '';
    if (r) d = d.replace(RE_RECOMIENDA, ' ').trim();
    it.desc = d;
    it.busqueda = plano([it.titulo, d, it.tipo, ...it.idiomas, it.recomienda].join(' '));
  }
  return { items, notas, mas };
}

function leerReadme(md) {
  const lineas = md.replace(/\r/g, '').split('\n');
  const secciones = [];
  const intro = [];
  let actual = null;
  let enCodigo = false;

  for (const linea of lineas) {
    if (linea.startsWith('```')) enCodigo = !enCodigo;
    const h = !enCodigo && linea.match(/^## (.+)$/);
    if (h) {
      actual = { titulo: h[1].trim(), lineas: [] };
      secciones.push(actual);
    } else if (actual) {
      actual.lineas.push(linea);
    } else {
      intro.push(linea);
    }
  }

  // La introducción es el texto entre los dos primeros "---" del README.
  const inicio = intro.findIndex((l) => l.trim() === '---');
  const textoIntro = intro
    .slice(inicio + 1)
    .map((l) => l.trim())
    .join('\n')
    .split(/\n---\n/)[0]
    .split('\n')
    .filter((l) => l && !l.startsWith('<') && !l.startsWith('#') && l !== '---')
    .join(' ');

  return { intro: textoIntro, secciones };
}

// ---------- Imágenes ----------

function idYoutube(url) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : '';
}

function imagenDe(it) {
  if (it.imagen) return it.imagen;
  if (IMAGENES[it.url]) return IMAGENES[it.url];
  const yt = idYoutube(it.url);
  if (yt) return `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`;
  const gh = it.url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/);
  if (gh) return `https://opengraph.githubassets.com/1/${gh[1]}/${gh[2]}`;
  return '';
}

const dominio = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
};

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
      robotsPorTipo[tipo] = Robots.svg({
        color: TIPOS[tipo] || TIPOS.Curso,
        oficios: OFICIO_TIPO[tipo] ? [OFICIO_TIPO[tipo]] : [],
        giro: -0.45,
      });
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
  if (!src || esGenerica(src)) return portada(it);
  const div = document.createElement('div');
  div.className = 'foto';
  const img = document.createElement('img');
  img.src = src;
  img.alt = '';
  img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  // YouTube no siempre tiene la miniatura en alta (devuelve una de 120x90): se prueba la normal
  // y, si tampoco carga, queda la portada hecha aquí.
  const fallo = () => {
    if (img.src.includes('/maxresdefault.')) img.src = img.src.replace('/maxresdefault.', '/hqdefault.');
    else div.replaceWith(portada(it));
  };
  img.onerror = fallo;
  img.onload = () => { if (img.naturalWidth <= 120) fallo(); };
  div.appendChild(img);
  return div;
}

// ---------- Pintar ----------

function tarjeta(it) {
  const art = document.createElement('article');
  art.className = 'tarjeta';
  art.appendChild(foto(it));

  const etiquetas = [
    it.tipo ? `<span class="etiqueta" style="--c:${TIPOS[it.tipo]}">${escapar(it.tipo)}</span>` : '',
    ...it.idiomas.map((i) => `<span class="etiqueta idioma">${escapar(i)}</span>`),
  ].join('');

  const texto = document.createElement('div');
  texto.className = 'texto';
  texto.innerHTML =
    (etiquetas ? `<div class="etiquetas">${etiquetas}</div>` : '') +
    `<h3><a href="${escapar(it.url)}" target="_blank" rel="noopener">${enLinea(it.titulo)}</a></h3>` +
    (it.desc ? `<p class="desc">${enLinea(it.desc)}</p>` : '') +
    (it.recomienda ? `<p class="recomienda">Recomendado por <b>${escapar(it.recomienda)}</b></p>` : '');
  art.appendChild(texto);
  it.el = art;
  return art;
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
  for (const it of s.extra) {
    const t = tarjeta(it);
    t.dataset.extra = '1';
    rejilla.appendChild(t);
  }
  sec.appendChild(rejilla);

  if (s.extra.length) {
    const b = document.createElement('button');
    b.className = 'ver-mas';
    b.type = 'button';
    b.addEventListener('click', () => {
      s.abierta = !s.abierta;
      filtrar();
      if (!s.abierta) sec.scrollIntoView({ block: 'start' });
    });
    sec.appendChild(b);
    s.boton = b;
  }
  s.el = sec;
  s.cuentaEl = sec.querySelector('.cuenta');
  return sec;
}

function pintarIndice() {
  const nav = document.getElementById('indice');
  nav.innerHTML = '<a class="a-rutas" href="#rutas"><span class="punto"></span>Rutas por cargo</a>';
  for (const s of SECCIONES) {
    const a = document.createElement('a');
    a.href = `#${s.id}`;
    a.style.setProperty('--acento', s.color);
    a.innerHTML = `<span class="punto"></span>${escapar(s.titulo)}<span class="n"></span>`;
    s.indiceEl = a;
    nav.appendChild(a);
  }
}

function botonesFiltro(id, valores, clave, colores = {}) {
  const cont = document.getElementById(id);
  const todos = ['', ...valores];
  cont.innerHTML = '';
  for (const v of todos) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = v || (clave === 'tipo' ? 'Todo' : 'Cualquier idioma');
    if (colores[v]) b.style.setProperty('--c', colores[v]);
    b.setAttribute('aria-pressed', String(estado[clave] === v));
    b.addEventListener('click', () => {
      estado[clave] = estado[clave] === v ? '' : v;
      cont.querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-pressed', String(estado[clave] === todos[i])));
      filtrar();
    });
    cont.appendChild(b);
  }
}

function coincide(it) {
  if (estado.tipo && it.tipo !== estado.tipo) return false;
  if (estado.idioma && !it.idiomas.includes(estado.idioma)) return false;
  if (estado.q && !plano(estado.q).split(/\s+/).every((p) => it.busqueda.includes(p))) return false;
  return true;
}

function filtrar() {
  const activo = Boolean(estado.q || estado.tipo || estado.idioma);
  let total = 0;
  for (const s of SECCIONES) {
    const visibles = s.items.filter(coincide);
    const extraVis = s.extra.filter(coincide);
    const mostrarExtra = activo || s.abierta;

    for (const it of s.items) it.el.hidden = !coincide(it);
    for (const it of s.extra) it.el.hidden = !(mostrarExtra && coincide(it));

    const n = visibles.length + extraVis.length;
    total += n;
    s.el.hidden = n === 0;
    s.cuentaEl.textContent = `${n} ${n === 1 ? 'recurso' : 'recursos'}`;
    s.indiceEl.querySelector('.n').textContent = n;
    s.indiceEl.classList.toggle('vacia', n === 0);

    if (s.boton) {
      s.boton.hidden = activo || extraVis.length === 0;
      s.boton.textContent = s.abierta ? '− Ver menos' : `+ Ver ${extraVis.length} más`;
    }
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
    '<p>Agrégalo al README con esta plantilla y abre un Pull Request.</p>' +
    (plantilla ? `<pre><code>${escapar(plantilla)}</code></pre>` : '') +
    `<a class="boton" href="${REPO}/edit/main/README.md" target="_blank" rel="noopener">Editar el README</a>`;
}

function seguirIndice() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      for (const s of SECCIONES) s.indiceEl.classList.toggle('actual', s.el === e.target);
    }
  }, { rootMargin: '-30% 0px -60% 0px' });
  for (const s of SECCIONES) obs.observe(s.el);
}

// ---------- Arranque ----------

async function texto(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.text();
}

async function iniciar() {
  const main = document.getElementById('contenido');
  try {
    const [md, imgs, miniaturas] = await Promise.all([
      texto('README.md'),
      fetch('imagenes.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      // Miniaturas fijas de canales y playlists de YouTube: desde GitHub Actions YouTube no responde.
      fetch('assets/miniaturas-youtube.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
    ]);
    IMAGENES = { ...imgs, ...miniaturas };
    const { secciones } = leerReadme(md);

    const contenido = secciones.filter((s) => !OMITIR.includes(s.titulo.toLowerCase()));
    SECCIONES = await Promise.all(contenido.map(async (s, i) => {
      const { items, notas, mas } = leerItems(s.lineas);
      let extra = [];
      if (mas) {
        try { extra = leerItems((await texto(mas)).replace(/\r/g, '').split('\n')).items; } catch { /* sin material adicional */ }
      }
      // Se muestran los primeros del README como principales; el resto queda tras «Ver más».
      const lista = [...items, ...extra];
      return {
        titulo: s.titulo, id: slug(s.titulo), color: PALETA[i % PALETA.length], notas, abierta: false,
        items: lista.slice(0, PRINCIPALES), extra: lista.slice(PRINCIPALES),
      };
    }));

    marcarRepetidas(SECCIONES.flatMap((s) => [...s.items, ...s.extra]));
    main.innerHTML = '';
    SECCIONES.forEach((s, i) => main.appendChild(pintarSeccion(s, i)));
    const vacio = document.createElement('p');
    vacio.className = 'sin-resultados';
    vacio.id = 'sinResultados';
    vacio.hidden = true;
    vacio.textContent = 'No hay material con esos filtros. Prueba con otra búsqueda.';
    main.appendChild(vacio);

    const todos = SECCIONES.flatMap((s) => [...s.items, ...s.extra]);
    const tipos = Object.keys(TIPOS).filter((t) => todos.some((it) => it.tipo === t));
    const idiomas = [...new Set(todos.flatMap((it) => it.idiomas))].sort();
    botonesFiltro('filtrosTipo', tipos, 'tipo', TIPOS);
    botonesFiltro('filtrosIdioma', idiomas, 'idioma');


    pintarIndice();
    pintarContribuir(secciones.find((s) => s.titulo.toLowerCase() === 'cómo contribuir'));
    filtrar();
    seguirIndice();

    // ?q=texto en la URL deja la búsqueda hecha, para compartir un enlace filtrado.
    const busca = document.getElementById('busca');
    busca.value = new URLSearchParams(location.search).get('q') || '';
    estado.q = busca.value.trim();
    filtrar();
    busca.addEventListener('input', () => { estado.q = busca.value.trim(); filtrar(); });

    // Las rutas (roadmaps.js) se enteran de que el material ya está para enlazarse con él.
    window.MATERIAL = { secciones: SECCIONES };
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
