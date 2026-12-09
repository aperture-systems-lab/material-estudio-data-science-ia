// Rutas por cargo · Aperture
// Viven dentro de la página del material: arriba los robots de cada cargo, y al abrir uno su ruta
// reemplaza al material. Cada tema enlaza su sección del material y cada sección dice en qué
// rutas aparece. Cada ruta es un Markdown en roadmaps/ (formato en roadmaps/README.md).

(() => {

const REPO = 'https://github.com/aperture-systems-lab/material-estudio-data-science-ia';
const COLOR_DEFECTO = '#33c9d6';
const TIPOS = {
  Curso: '#33c9d6',
  Video: '#ff5a61',
  Libro: '#f5b94d',
  Repo: '#c79bff',
  Sitio: '#5fb0ff',
  Paper: '#4fd6a0',
};
const MARCAS = ['clave', 'opcional', 'alternativa'];
const ESTADOS = [
  { id: '', texto: 'pendiente' },
  { id: 'curso', texto: 'estudiando' },
  { id: 'hecho', texto: 'hecho' },
];

let ROADMAPS = [];
let IMAGENES = {};
let actual = null; // roadmap abierto
let temaAbierto = null;
let ultimoFoco = null;

// ---------- Utilidades ----------

const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function enLinea(md) {
  let s = escapar(md);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return s;
}

const slug = (t) => t.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/\s+/g, '-');

const dominio = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
};

async function texto(url) {
  const r = await fetch(url, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${url}: ${r.status}`);
  return r.text();
}

// ---------- Lectura del Markdown ----------

const RE_RECURSO = /^\s+- \[(.+?)\]\((\S+?)\)(.*)$/;
const RE_TEMA = /^- (.+)$/;

function leerRoadmap(md, id) {
  const lineas = md.replace(/\r/g, '').split('\n');
  const rm = { id, titulo: id, color: COLOR_DEFECTO, robot: { oficios: [], objeto: '' }, intro: [], referencia: [], etapas: [] };
  let etapa = null;
  let tema = null;
  const usados = new Set();

  for (const linea of lineas) {
    const t = linea.trim();
    if (!t) continue;

    const color = t.match(/^<!--\s*color:\s*(#[0-9a-f]{3,8})\s*-->$/i);
    if (color) { rm.color = color[1]; continue; }
    // <!-- robot: oficios separados por espacio | objeto al lado -->
    const robot = t.match(/^<!--\s*robot:\s*([^|]*?)\s*(?:\|\s*(\S*)\s*)?-->$/i);
    if (robot) {
      rm.robot = { oficios: robot[1].split(/\s+/).filter(Boolean), objeto: robot[2] || '' };
      continue;
    }
    if (t.startsWith('<!--')) continue;

    if (linea.startsWith('# ')) { rm.titulo = linea.slice(2).trim(); continue; }
    if (linea.startsWith('## ')) {
      etapa = { titulo: linea.slice(3).trim(), nota: '', temas: [] };
      rm.etapas.push(etapa);
      tema = null;
      continue;
    }
    if (!etapa) {
      if (t.startsWith('>')) rm.referencia.push(t.replace(/^>\s?/, ''));
      else rm.intro.push(t);
      continue;
    }

    const mt = linea.match(RE_TEMA);
    if (mt) {
      const tags = [...mt[1].matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
      const titulo = mt[1].replace(/`[^`]+`/g, '').trim();
      let base = slug(titulo) || 'tema';
      let clave = base;
      for (let n = 2; usados.has(clave); n++) clave = `${base}-${n}`;
      usados.add(clave);
      tema = {
        id: clave,
        titulo,
        marca: tags.find((x) => MARCAS.includes(x.toLowerCase()))?.toLowerCase() || '',
        seccion: tags.find((x) => x.startsWith('#')) || '',
        desc: [],
        recursos: [],
        etapa,
      };
      etapa.temas.push(tema);
      continue;
    }

    if (tema && /^\s{2,}/.test(linea)) {
      const mr = linea.match(RE_RECURSO);
      if (mr) {
        const etiquetas = [...mr[3].matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
        tema.recursos.push({
          titulo: mr[1],
          url: mr[2],
          tipo: etiquetas.find((x) => x in TIPOS) || '',
          idiomas: etiquetas.filter((x) => !(x in TIPOS)),
        });
      } else {
        tema.desc.push(t);
      }
      continue;
    }
    if (!tema) etapa.nota = etapa.nota ? `${etapa.nota} ${t}` : t;
  }

  rm.temas = rm.etapas.flatMap((e) => e.temas);
  for (const t of rm.temas) t.sub = t.desc.join(' ');
  return rm;
}

function leerIndice(md) {
  return [...md.matchAll(/^- \[(.+?)\]\(([\w.-]+\.md)\)/gm)].map((m) => ({ titulo: m[1], archivo: m[2] }));
}

// ---------- Progreso (se guarda en este navegador) ----------

const claveProgreso = (rm) => `aperture-roadmap:${rm.id}`;

function progreso(rm) {
  try { return JSON.parse(localStorage.getItem(claveProgreso(rm))) || {}; } catch { return {}; }
}

function guardarEstado(rm, temaId, estado) {
  const p = progreso(rm);
  if (estado) p[temaId] = estado; else delete p[temaId];
  try { localStorage.setItem(claveProgreso(rm), JSON.stringify(p)); } catch { /* modo privado */ }
}

// Cuentan los temas que no son opcionales ni alternativas.
function resumen(rm) {
  const p = progreso(rm);
  const base = rm.temas.filter((t) => t.marca !== 'opcional' && t.marca !== 'alternativa');
  const hechos = base.filter((t) => p[t.id] === 'hecho').length;
  return { hechos, total: base.length, pct: base.length ? Math.round((hechos / base.length) * 100) : 0 };
}

// ---------- Imágenes de recursos ----------

function idYoutube(url) {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : '';
}

function imagenDe(r) {
  if (IMAGENES[r.url]) return IMAGENES[r.url];
  const yt = idYoutube(r.url);
  if (yt) return `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`;
  const gh = r.url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/);
  if (gh) return `https://opengraph.githubassets.com/1/${gh[1]}/${gh[2]}`;
  return '';
}

function miniaturaGenerica(r) {
  const d = dominio(r.url);
  const div = document.createElement('div');
  div.className = 'mini generica';
  div.innerHTML = `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(d)}&sz=64" alt="" loading="lazy">`;
  return div;
}

function miniatura(r) {
  const src = imagenDe(r);
  if (!src) return miniaturaGenerica(r);
  const div = document.createElement('div');
  div.className = 'mini';
  const img = document.createElement('img');
  img.src = src;
  img.alt = '';
  img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  const fallo = () => {
    if (img.src.includes('/maxresdefault.')) img.src = img.src.replace('/maxresdefault.', '/hqdefault.');
    else div.replaceWith(miniaturaGenerica(r));
  };
  img.onerror = fallo;
  img.onload = () => { if (img.naturalWidth <= 120) fallo(); };
  div.appendChild(img);
  return div;
}


// ---------- Robots ----------

const robotDe = (rm, giro = 0.35) => (typeof Robots !== 'undefined'
  ? Robots.svg({ color: rm.color, oficios: rm.robot.oficios, objeto: rm.robot.objeto, giro, titulo: `Robot de ${rm.titulo}` })
  : '');

const enlaceRuta = (rm, t) => `#ruta/${rm.id}${t ? `/${t.id}` : ''}`;

// ---------- Las rutas arriba del material ----------

function pintarCarrusel() {
  const cont = document.getElementById('carrusel');
  cont.innerHTML = '';
  ROADMAPS.forEach((rm, i) => {
    const { hechos, pct } = resumen(rm);
    const a = document.createElement('a');
    a.className = 'tarjeta-ruta';
    a.href = enlaceRuta(rm);
    a.style.setProperty('--acento', rm.color);
    a.style.animationDelay = `${i * 40}ms`;
    if (rm === actual) { a.classList.add('actual'); a.setAttribute('aria-current', 'page'); }
    a.innerHTML =
      `<div class="escenario">${robotDe(rm)}</div>` +
      `<h3>${escapar(rm.titulo)}</h3>` +
      `<span class="pct">${hechos ? `${pct}% hecho` : 'ver ruta →'}</span>` +
      `<div class="barra-progreso"><i style="width:${pct}%"></i></div>`;
    cont.appendChild(a);
  });
}

// Cada sección del material dice en qué rutas aparece, con un enlace al tema.
function anotarMaterial() {
  const material = window.MATERIAL;
  if (!material || !ROADMAPS.length) return;
  for (const s of material.secciones) {
    const caja = s.el?.querySelector('.en-rutas');
    if (!caja) continue;
    const usos = [];
    for (const rm of ROADMAPS) {
      const t = rm.temas.find((x) => x.seccion === `#${s.id}`);
      if (t) usos.push([rm, t]);
    }
    caja.hidden = !usos.length;
    caja.innerHTML = usos.length
      ? '<span class="en-rutas-rotulo">en las rutas</span>' + usos.map(([rm, t]) =>
        `<a href="${enlaceRuta(rm, t)}" style="--acento:${rm.color}" title="${escapar(t.titulo)} en ${escapar(rm.titulo)}">` +
        `<i></i>${escapar(rm.titulo)}</a>`).join('')
      : '';
  }
}

// ---------- Vista: una ruta ----------

function pintarRoadmap(rm) {
  actual = rm;
  document.title = `${rm.titulo} · Material de estudio · Aperture`;
  const app = document.getElementById('vistaRuta');
  app.innerHTML = '';
  app.style.setProperty('--acento', rm.color);

  const cabeza = document.createElement('div');
  cabeza.className = 'roadmap-cabeza';
  cabeza.innerHTML =
    '<div class="cabeza-texto">' +
      '<a class="volver" href="#rutas">← volver al material</a>' +
      `<h2>${escapar(rm.titulo)}</h2>` +
      rm.intro.map((p) => `<p class="desc-roadmap">${enLinea(p)}</p>`).join('') +
      rm.referencia.map((p) => `<p class="referencia">${enLinea(p)}</p>`).join('') +
      '<div class="progreso-roadmap"><div class="barra-progreso"><i></i></div><span class="texto-progreso"></span>' +
      '<button type="button" class="reiniciar">reiniciar</button></div>' +
    '</div>' +
    `<div class="cabeza-robot">${robotDe(rm, 0.5)}</div>`;
  app.appendChild(cabeza);

  cabeza.querySelector('.reiniciar').addEventListener('click', () => {
    if (!Object.keys(progreso(rm)).length) return;
    try { localStorage.removeItem(claveProgreso(rm)); } catch { /* nada */ }
    refrescarEstados();
  });

  const ruta = document.createElement('div');
  ruta.className = 'ruta';
  rm.etapas.forEach((etapa, i) => {
    const fila = document.createElement('section');
    fila.className = 'etapa';
    fila.style.animationDelay = `${Math.min(i * 50, 400)}ms`;

    const nodo = document.createElement('div');
    nodo.className = 'nodo-etapa';
    nodo.innerHTML = `<span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${escapar(etapa.titulo)}</h3>`;
    fila.appendChild(nodo);

    const izq = document.createElement('div');
    izq.className = 'lado izq';
    const der = document.createElement('div');
    der.className = 'lado der';
    etapa.temas.forEach((t, j) => {
      const b = botonTema(t);
      b.style.order = j; // en celular los temas van en su orden original
      (j % 2 === 0 ? izq : der).appendChild(b);
    });
    fila.append(izq, der);
    ruta.appendChild(fila);
  });

  const fin = document.createElement('div');
  fin.className = 'fin-ruta';
  fin.innerHTML = '<span>¡A POSTULARSE!</span>';
  ruta.appendChild(fin);

  // Todo va en un lienzo como los diagramas de la charla, con la leyenda al pie.
  const lienzo = document.createElement('div');
  lienzo.className = 'lienzo';
  lienzo.appendChild(ruta);
  const leyenda = document.createElement('div');
  leyenda.className = 'leyenda';
  leyenda.innerHTML =
    '<span><i class="l-etapa"></i>etapa</span><span><i class="l-clave"></i>clave</span>' +
    '<span><i class="l-normal"></i>recomendado</span><span><i class="l-opcional"></i>opcional</span>' +
    '<span><i class="l-alternativa"></i>alternativa</span><span><i class="l-hecho"></i>hecho</span>' +
    '<span class="con-material"><b>▣</b>tiene material en la web</span>';
  lienzo.appendChild(leyenda);
  app.appendChild(lienzo);

  const pie = document.createElement('p');
  pie.className = 'editar-ruta';
  pie.innerHTML = `¿falta algo en esta ruta? <a href="${REPO}/edit/main/roadmaps/${rm.id}.md" target="_blank" rel="noopener">edítala en GitHub</a>`;
  app.appendChild(pie);
  refrescarEstados();
}

function botonTema(t) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `tema ${t.marca}${t.seccion ? ' con-material' : ''}`;
  b.dataset.tema = t.id;
  b.innerHTML = `<span class="estado-icono" aria-hidden="true"></span>` +
    `<span class="nombre">${escapar(t.titulo)}</span>` +
    (t.sub ? `<span class="sub">${escapar(t.sub)}</span>` : '');
  b.addEventListener('click', () => abrirTema(t));
  t.el = b;
  return b;
}

function refrescarEstados() {
  pintarCarrusel();
  if (!actual) return;
  const p = progreso(actual);
  for (const t of actual.temas) {
    const e = p[t.id] || '';
    t.el.dataset.estado = e;
    const marca = t.marca ? ` (${t.marca})` : '';
    const est = e === 'hecho' ? ', hecho' : e === 'curso' ? ', estudiando' : '';
    t.el.setAttribute('aria-label', `${t.titulo}${marca}${est}`);
  }
  const { hechos, total, pct } = resumen(actual);
  const app = document.getElementById('vistaRuta');
  app.querySelector('.progreso-roadmap .barra-progreso i').style.width = `${pct}%`;
  app.querySelector('.texto-progreso').textContent = `${hechos} de ${total} temas`;
}

// ---------- Panel lateral del tema ----------

function filaRecurso(r) {
  const a = document.createElement('a');
  a.className = 'recurso';
  a.href = r.url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.appendChild(miniatura(r));
  const info = document.createElement('div');
  info.className = 'recurso-info';
  info.innerHTML =
    `<span class="recurso-titulo">${escapar(r.titulo)}</span>` +
    '<span class="etiquetas">' +
    (r.tipo ? `<span class="etiqueta" style="--c:${TIPOS[r.tipo]}">${escapar(r.tipo)}</span>` : '') +
    r.idiomas.map((i) => `<span class="etiqueta idioma">${escapar(i)}</span>`).join('') +
    '</span>';
  a.appendChild(info);
  return a;
}

function bloqueRecursos(cont, titulo, recursos) {
  const h = document.createElement('h3');
  h.textContent = titulo;
  cont.appendChild(h);
  const lista = document.createElement('div');
  lista.className = 'recursos';
  recursos.forEach((r) => lista.appendChild(filaRecurso(r)));
  cont.appendChild(lista);
}

function abrirTema(t) {
  temaAbierto = t;
  ultimoFoco = document.activeElement;
  const rm = actual;
  const cont = document.getElementById('cajonContenido');
  const estado = progreso(rm)[t.id] || '';
  const etiquetaMarca = t.marca ? `<span class="marca-texto ${t.marca}">${t.marca}</span>` : '';

  cont.innerHTML =
    `<p class="cajon-etapa">${escapar(t.etapa.titulo)}${etiquetaMarca}</p>` +
    `<h2 id="cajonTitulo">${escapar(t.titulo)}</h2>` +
    (t.sub ? `<p class="cajon-sub">${enLinea(t.sub)}</p>` : '') +
    `<div class="estados" role="group" aria-label="Tu progreso">${ESTADOS.map((e) =>
      `<button type="button" data-estado="${e.id}" aria-pressed="${e.id === estado}">${e.texto}</button>`).join('')}</div>`;

  if (t.recursos.length) bloqueRecursos(cont, 'Para este tema', t.recursos);

  // El material de la web para este tema, aquí mismo.
  const seccion = t.seccion && window.MATERIAL?.secciones.find((s) => `#${s.id}` === t.seccion);
  if (seccion) {
    const vistos = new Set(t.recursos.map((r) => r.url));
    const todos = [...seccion.items, ...seccion.extra].filter((r) => !vistos.has(r.url));
    if (todos.length) bloqueRecursos(cont, `Del material · ${seccion.titulo}`, todos.slice(0, 4));
    const a = document.createElement('a');
    a.className = 'ir-material';
    a.href = t.seccion;
    a.textContent = `ver los ${seccion.items.length + seccion.extra.length} recursos de ${seccion.titulo} →`;
    cont.appendChild(a);
  }

  if (!t.recursos.length && !seccion) {
    const p = document.createElement('p');
    p.className = 'tenue-texto sin-recursos';
    p.innerHTML = `¿conoces un buen recurso? <a href="${REPO}/edit/main/roadmaps/${rm.id}.md" target="_blank" rel="noopener">agrégalo aquí</a>`;
    cont.appendChild(p);
  }

  cont.querySelectorAll('.estados button').forEach((b) => b.addEventListener('click', () => {
    guardarEstado(rm, t.id, b.dataset.estado);
    cont.querySelectorAll('.estados button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    refrescarEstados();
  }));

  const cajon = document.getElementById('cajon');
  cajon.style.setProperty('--acento', rm.color);
  cajon.classList.add('abierto');
  cajon.setAttribute('aria-hidden', 'false');
  document.body.classList.add('sin-scroll');
  const panel = cajon.querySelector('.cajon-panel');
  panel.scrollTop = 0;
  panel.focus();
  history.replaceState(null, '', enlaceRuta(rm, t));
}

function cerrarTema() {
  const cajon = document.getElementById('cajon');
  if (!cajon.classList.contains('abierto')) return;
  cajon.classList.remove('abierto');
  cajon.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sin-scroll');
  if (actual) history.replaceState(null, '', enlaceRuta(actual));
  if (temaAbierto?.el) temaAbierto.el.focus({ preventScroll: true });
  else ultimoFoco?.focus?.({ preventScroll: true });
  temaAbierto = null;
}

function cerrarTemaSinFoco() {
  temaAbierto = null;
  const cajon = document.getElementById('cajon');
  cajon.classList.remove('abierto');
  cajon.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sin-scroll');
}

// ---------- Navegación: #ruta/cargo/tema muestra una ruta; cualquier otro, el material ----------

function navegar() {
  cerrarTemaSinFoco();
  const hash = decodeURIComponent(location.hash.slice(1));
  const vista = document.getElementById('vistaRuta');

  if (hash.startsWith('ruta/')) {
    const [, rid, tid] = hash.split('/');
    const rm = ROADMAPS.find((r) => r.id === rid);
    if (rm) {
      document.body.classList.add('modo-ruta');
      vista.hidden = false;
      if (actual !== rm) pintarRoadmap(rm);
      window.scrollTo({ top: vista.offsetTop - 16, behavior: 'instant' });
      const t = tid && rm.temas.find((x) => x.id === tid);
      if (t) abrirTema(t);
      return;
    }
  }

  // Vuelve al material y baja a la sección pedida (que estaba oculta mientras se veía una ruta).
  const veniaDeRuta = document.body.classList.contains('modo-ruta');
  document.body.classList.remove('modo-ruta');
  vista.hidden = true;
  actual = null;
  document.title = 'Material de estudio · Aperture';
  if (veniaDeRuta || hash) {
    const destino = hash && document.getElementById(hash);
    requestAnimationFrame(() => destino?.scrollIntoView({ block: 'start' }));
  }
}

// ---------- Arranque ----------

async function iniciar() {
  try {
    const [indice, imgs, miniaturas] = await Promise.all([
      texto('roadmaps/README.md'),
      fetch('imagenes.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      fetch('assets/miniaturas-youtube.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
    ]);
    IMAGENES = { ...imgs, ...miniaturas };
    const lista = leerIndice(indice);
    const leidos = await Promise.all(lista.map(async ({ archivo }) => {
      try { return leerRoadmap(await texto(`roadmaps/${archivo}`), archivo.replace(/\.md$/, '')); } catch { return null; }
    }));
    ROADMAPS = leidos.filter(Boolean);
    pintarCarrusel();
    anotarMaterial();
    if (location.hash.startsWith('#ruta/')) navegar();
  } catch (e) {
    console.error(e);
    document.getElementById('rutas').hidden = true;
  }
}

// El material lo pinta app.js; cuando termina, se le ponen los enlaces a las rutas.
document.addEventListener('material:listo', () => {
  anotarMaterial();
  if (temaAbierto) abrirTema(temaAbierto); // para que el panel abierto muestre el material
});
window.addEventListener('hashchange', navegar);
document.addEventListener('click', (e) => { if (e.target.closest('[data-cerrar]')) cerrarTema(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarTema(); });
// Si se marca progreso en otra pestaña, se refleja aquí.
window.addEventListener('storage', refrescarEstados);

iniciar();
})();
