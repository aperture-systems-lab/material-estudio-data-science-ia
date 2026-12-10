// Rutas por cargo · Aperture
// El árbol de familias se define en roadmaps/jerarquia.json y cada ruta se lee de su Markdown.
// Cada tema enlaza su sección del material y cada sección dice en qué rutas aparece.

(() => {

const { REPO, escapar, enLinea, plano, dominio, tags, tipoEIdiomas, etiquetas, texto, imagenDe } = Comun;
const COLOR_DEFECTO = '#33c9d6';
const MARCAS = ['clave', 'opcional', 'alternativa'];

let ROADMAPS = [];
let actual = null; // roadmap abierto
let temaAbierto = null;
let ultimoFoco = null;

// Id de cada tema, sin tildes. Va en los enlaces #ruta/cargo/tema y en el avance guardado: no cambiarlo.
const slug = (t) => plano(t.trim()).replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/\s+/g, '-');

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
      const marcas = tags(mt[1]);
      const titulo = mt[1].replace(/`[^`]+`/g, '').trim();
      const idFijo = marcas.find((x) => /^id:[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x))?.slice(3);
      const base = idFijo || slug(titulo) || 'tema';
      let clave = base;
      for (let n = 2; usados.has(clave); n++) clave = `${base}-${n}`;
      usados.add(clave);
      tema = {
        id: clave,
        titulo,
        marca: marcas.find((x) => MARCAS.includes(x.toLowerCase()))?.toLowerCase() || '',
        seccion: marcas.find((x) => x.startsWith('#')) || '',
        desc: [],
        recursos: [],
        etapa,
      };
      etapa.temas.push(tema);
      continue;
    }

    if (tema && /^\s{2,}/.test(linea)) {
      const mr = linea.match(RE_RECURSO);
      if (mr) tema.recursos.push(Comun.clasificar({ titulo: mr[1], url: mr[2], ...tipoEIdiomas(mr[3]) }));
      else tema.desc.push(t);
      continue;
    }
    if (!tema) etapa.nota = etapa.nota ? `${etapa.nota} ${t}` : t;
  }

  // «## A postularse» no es una etapa: lo abre el nodo final de la ruta.
  const iFinal = rm.etapas.findIndex((e) => slug(e.titulo) === 'a-postularse');
  rm.postular = iFinal >= 0 ? rm.etapas.splice(iFinal, 1)[0] : null;
  rm.temas = rm.etapas.flatMap((e) => e.temas);
  if (rm.postular) rm.temas.push(...rm.postular.temas);
  for (const t of rm.temas) t.sub = t.desc.join(' ');
  return rm;
}

const idsDeRutas = (nodos) => nodos.flatMap((nodo) => nodo.hijos ? idsDeRutas(nodo.hijos) : [nodo.ruta]);


// ---------- Imágenes de recursos ----------

// Sin imagen propia: el ícono del sitio sobre un fondo del color del cargo.
function miniaturaGenerica(r) {
  const div = document.createElement('div');
  div.className = 'mini generica';
  div.innerHTML = `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(dominio(r.url))}&sz=64" alt="" loading="lazy">`;
  return div;
}

function miniatura(r) {
  const src = imagenDe(r);
  return src ? Comun.foto(src, 'mini', () => miniaturaGenerica(r)) : miniaturaGenerica(r);
}


// ---------- Robots ----------

const robotDe = (rm, giro = 0.35, marco = false) => (typeof Robots !== 'undefined'
  ? Robots.svg({ color: rm.color, oficios: rm.robot.oficios, objeto: rm.robot.objeto, giro, marco, titulo: `Robot de ${rm.titulo}` })
  : '');

const enlaceRuta = (rm, t) => `#ruta/${rm.id}${t ? `/${t.id}` : ''}`;

// ---------- Avance: qué temas de cada ruta ya están hechos (en localStorage) ----------

const claveAvance = (rm) => `aperture:avance:${rm.id}`;
const pasosDe = (rm) => rm.etapas.flatMap((e) => e.temas); // «A postularse» no cuenta

function leerAvance(rm) {
  try { return new Set(JSON.parse(localStorage.getItem(claveAvance(rm)) || '[]')); } catch { return new Set(); }
}

function guardarAvance(rm, hechos) {
  try {
    if (hechos.size) localStorage.setItem(claveAvance(rm), JSON.stringify([...hechos]));
    else localStorage.removeItem(claveAvance(rm));
  } catch { /* modo privado o sin espacio: el avance vive solo en esta visita */ }
}

function cuentaAvance(rm) {
  const hechos = leerAvance(rm);
  const pasos = pasosDe(rm);
  return { hechos: pasos.filter((t) => hechos.has(t.id)).length, total: pasos.length };
}

function alternarHecho(rm, t) {
  const hechos = leerAvance(rm);
  if (hechos.has(t.id)) hechos.delete(t.id); else hechos.add(t.id);
  guardarAvance(rm, hechos);
  actualizarAvance(rm);
}

function htmlAvanceTarjeta(rm) {
  const { hechos, total } = cuentaAvance(rm);
  if (!hechos || !total) return 'ver ruta';
  return `<span class="mini-barra" aria-hidden="true"><i style="width:${Math.round((hechos / total) * 100)}%"></i></span>` +
    (hechos === total ? 'completa' : `${hechos} de ${total}`);
}

// Pinta el avance en todo lo que esté a la vista: temas, etapas, cabecera, panel y tarjeta.
function actualizarAvance(rm) {
  const hechos = leerAvance(rm);
  const { hechos: n, total } = cuentaAvance(rm);

  const tarjeta = rm.enlaceArbol;
  if (tarjeta) {
    tarjeta.classList.toggle('con-avance', n > 0);
    tarjeta.querySelector('.pct').innerHTML = htmlAvanceTarjeta(rm);
  }
  if (actual !== rm) return;

  for (const t of pasosDe(rm)) {
    const si = hechos.has(t.id);
    t.caja?.classList.toggle('hecho', si);
    t.check?.setAttribute('aria-checked', String(si));
  }
  for (const e of rm.etapas) e.el?.classList.toggle('completa', e.temas.length > 0 && e.temas.every((t) => hechos.has(t.id)));

  const caja = document.querySelector('#vistaRuta .avance');
  if (caja) {
    const pct = total ? Math.round((n / total) * 100) : 0;
    caja.classList.toggle('lleno', total > 0 && n === total);
    const barra = caja.querySelector('.avance-barra');
    barra.setAttribute('aria-valuenow', String(n));
    barra.setAttribute('aria-valuetext', `${n} de ${total}`);
    barra.querySelector('i').style.width = `${pct}%`;
    caja.querySelector('.avance-num').innerHTML = `<b>${n}</b> de ${total}`;
    caja.querySelector('.avance-reiniciar').hidden = n === 0;
  }

  const marcar = document.querySelector('#cajonContenido .marcar-hecho');
  if (marcar && temaAbierto) {
    const si = hechos.has(temaAbierto.id);
    marcar.setAttribute('aria-pressed', String(si));
    marcar.querySelector('.marcar-texto').textContent = si ? 'hecho' : 'marcar hecho';
  }
}

function htmlAvanceCabeza(rm) {
  const { total } = cuentaAvance(rm);
  return '<div class="avance">' +
    `<div class="avance-barra" role="progressbar" tabindex="-1" aria-label="tu avance" aria-valuemin="0" aria-valuemax="${total}"><i></i></div>` +
    '<span class="avance-num"></span>' +
    '<button type="button" class="avance-reiniciar" hidden>reiniciar</button>' +
  '</div>';
}

// Reiniciar pide un segundo clic para no borrar el avance sin querer.
function prepararReinicio(rm, boton) {
  let espera = null;
  const volver = () => { clearTimeout(espera); espera = null; boton.classList.remove('confirmar'); boton.textContent = 'reiniciar'; };
  boton.addEventListener('click', () => {
    if (!espera) {
      boton.classList.add('confirmar');
      boton.textContent = '¿borrar avance?';
      espera = setTimeout(volver, 3500);
      return;
    }
    volver();
    guardarAvance(rm, new Set());
    actualizarAvance(rm);
    document.querySelector('#vistaRuta .avance-barra')?.focus?.();
  });
  boton.addEventListener('blur', () => { if (espera) volver(); });
}

// ---------- Las rutas arriba del material ----------

function pintarNodos(nodos, rutas) {
  const lista = document.createElement('ul');
  lista.className = 'nodos-rutas';
  lista.setAttribute('role', 'list');
  for (const nodo of nodos) {
    const fila = document.createElement('li');
    if (nodo.hijos) {
      const hijos = pintarNodos(nodo.hijos, rutas);
      if (!hijos.childElementCount) continue;
      const rama = document.createElement('details');
      const resumen = document.createElement('summary');
      resumen.textContent = nodo.titulo;
      rama.append(resumen, hijos);
      if (nodo.color) fila.style.setProperty('--familia', nodo.color);
      fila.appendChild(rama);
      lista.appendChild(fila);
      continue;
    }

    const rm = rutas.get(nodo.ruta);
    if (!rm) continue;
    const a = document.createElement('a');
    a.className = 'tarjeta-ruta';
    a.href = enlaceRuta(rm);
    a.dataset.ruta = rm.id;
    a.style.setProperty('--acento', rm.color);
    a.innerHTML =
      `<span class="escenario" aria-hidden="true">${robotDe(rm, 0.35)}</span>` +
      `<span class="nombre-ruta">${escapar(nodo.titulo ?? rm.titulo)}</span>` +
      `<span class="pct">${htmlAvanceTarjeta(rm)}</span>`;
    a.classList.toggle('con-avance', cuentaAvance(rm).hechos > 0);
    rm.enlaceArbol = a;
    fila.className = 'nodo-ruta';
    fila.appendChild(a);
    lista.appendChild(fila);
  }
  return lista;
}

function seleccionarRuta(rm) {
  actual?.enlaceArbol.removeAttribute('aria-current');
  actual = rm;
  if (!rm) return;
  const enlace = rm.enlaceArbol;
  enlace.setAttribute('aria-current', 'page');
  for (let rama = enlace.closest('details'); rama; rama = rama.parentElement.closest('details')) {
    rama.open = true;
  }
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
      ? '<details class="cargos-skill"><summary>' +
        '<span class="cs-puntos">' + usos.map(([rm]) => `<i style="--c:${rm.color}"></i>`).join('') + '</span>' +
        `Mira qué cargos piden esta skill <span class="cs-num">${usos.length}</span>` +
        '<span class="cs-chevron" aria-hidden="true"></span></summary>' +
        '<div class="cs-lista">' + usos.map(([rm, t]) =>
          `<a href="${enlaceRuta(rm, t)}" style="--acento:${rm.color}" title="${escapar(t.titulo)} en ${escapar(rm.titulo)}">` +
          `<i></i>${escapar(rm.titulo)}</a>`).join('') + '</div></details>'
      : '';
  }
}

// ---------- Vista: una ruta ----------

function pintarRoadmap(rm) {
  seleccionarRuta(rm);
  document.title = `${rm.titulo} | Material de estudio | Aperture`;
  const app = document.getElementById('vistaRuta');
  app.innerHTML = '';
  app.style.setProperty('--acento', rm.color);

  const cabeza = document.createElement('div');
  cabeza.className = 'roadmap-cabeza';
  cabeza.innerHTML =
    '<div class="cabeza-texto">' +
      '<a class="volver" href="#rutas">Volver a las categorías</a>' +
      `<h2 tabindex="-1">${escapar(rm.titulo)}</h2>` +
      rm.intro.map((p) => `<p class="desc-roadmap">${enLinea(p)}</p>`).join('') +
      rm.referencia.map((p) => `<p class="referencia">${enLinea(p)}</p>`).join('') +
      htmlAvanceCabeza(rm) +
    '</div>' +
    `<div class="cabeza-robot">${robotDe(rm, 0.5)}</div>`;
  app.appendChild(cabeza);
  prepararReinicio(rm, cabeza.querySelector('.avance-reiniciar'));


  const ruta = document.createElement('div');
  ruta.className = 'ruta';
  rm.etapas.forEach((etapa, i) => {
    const fila = document.createElement('section');
    fila.className = 'etapa';
    fila.style.animationDelay = `${Math.min(i * 50, 400)}ms`;

    const nodo = document.createElement('div');
    nodo.className = 'nodo-etapa';
    nodo.innerHTML = `<span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${escapar(etapa.titulo)}</h3>`;
    etapa.el = nodo;
    fila.appendChild(nodo);

    const izq = document.createElement('div');
    izq.className = 'lado izq';
    const der = document.createElement('div');
    der.className = 'lado der';
    etapa.temas.forEach((t, j) => {
      const b = botonTema(rm, t);
      b.style.order = j; // en celular los temas van en su orden original
      (j % 2 === 0 ? izq : der).appendChild(b);
    });
    fila.append(izq, der);
    ruta.appendChild(fila);
  });

  const fin = document.createElement('div');
  fin.className = 'fin-ruta';
  if (rm.postular?.temas.length) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fin-boton';
    b.innerHTML = '<span class="fin-titulo">¡A POSTULARSE!</span><span class="fin-sub">prepara la entrevista</span>';
    b.addEventListener('click', () => abrirTema(rm.postular.temas[0]));
    rm.postular.temas.forEach((t) => { t.el = b; });
    fin.appendChild(b);
  } else {
    fin.innerHTML = '<span class="fin-titulo">¡A POSTULARSE!</span>';
  }
  ruta.appendChild(fin);

  // Todo va en un lienzo como los diagramas de la charla.
  const lienzo = document.createElement('div');
  lienzo.className = 'lienzo';
  lienzo.appendChild(ruta);
  lienzo.insertAdjacentHTML('beforeend', leyenda(rm));
  app.appendChild(lienzo);

  const pie = document.createElement('p');
  pie.className = 'editar-ruta';
  pie.innerHTML = `¿falta algo en esta ruta? <a href="${REPO}/edit/main/roadmaps/${rm.id}.md" target="_blank" rel="noopener">edítala en GitHub</a>`;
  app.appendChild(pie);
  actualizarAvance(rm);

  // El tronco de cada lado va justo del centro del primer tema al del último; se vuelve a medir
  // cuando cambia el tamaño (otra fuente, otro ancho de pantalla).
  troncos?.disconnect();
  troncos = new ResizeObserver((cambios) => cambios.forEach(({ target }) => medirTronco(target)));
  ruta.querySelectorAll('.lado').forEach((lado) => troncos.observe(lado));
}

function leyenda(rm) {
  const hay = (m) => rm.temas.some((t) => t.marca === m);
  const items = [
    ['clave', 'clave'],
    ['', 'recomendado'],
    hay('opcional') && ['opcional', 'opcional'],
    hay('alternativa') && ['alternativa', 'alternativa'],
  ].filter(Boolean);
  return '<div class="leyenda">' + items.map(([c, t]) => `<span><i class="muestra ${c}"></i>${t}</span>`).join('') + '</div>';
}

let troncos = null;
function medirTronco(lado) {
  const temas = lado.querySelectorAll(':scope > .tema');
  if (temas.length < 2) return;
  const primero = temas[0], ultimo = temas[temas.length - 1];
  lado.style.setProperty('--tronco-arriba', `${primero.offsetTop + primero.offsetHeight / 2 - 1}px`);
  lado.style.setProperty('--tronco-abajo', `${lado.clientHeight - (ultimo.offsetTop + ultimo.offsetHeight / 2) - 1}px`);
}

// Cada tema es una caja con dos botones: abrir el tema (toda la caja) y la casilla de hecho (la esquina).
function botonTema(rm, t) {
  const caja = document.createElement('div');
  caja.className = `tema ${t.marca}`;
  caja.dataset.tema = t.id;

  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'tema-abrir';
  b.setAttribute('aria-label', `${t.titulo}${t.marca ? ` (${t.marca})` : ''}`);
  b.innerHTML = `<span class="nombre">${escapar(t.titulo)}</span>` +
    (t.sub ? `<span class="sub">${escapar(t.sub)}</span>` : '');
  b.addEventListener('click', () => abrirTema(t));

  const c = document.createElement('button');
  c.type = 'button';
  c.className = 'tema-check';
  c.setAttribute('role', 'checkbox');
  c.setAttribute('aria-checked', 'false');
  c.setAttribute('aria-label', `${t.titulo} hecho`);
  c.title = 'marcar hecho';
  c.addEventListener('click', () => alternarHecho(rm, t));

  caja.append(b, c);
  t.el = b;
  t.caja = caja;
  t.check = c;
  return caja;
}

// ---------- Panel lateral del tema ----------

function filaRecurso(r) {
  const a = document.createElement('a');
  a.className = Comun.esCharla(r) ? 'recurso tarjeta-charla' : 'recurso';
  a.href = r.url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.appendChild(miniatura(r));
  const info = document.createElement('div');
  info.className = 'recurso-info';
  const atributos = Comun.atributos(r);
  info.innerHTML =
    `<span class="recurso-titulo">${escapar(r.titulo)}</span>` +
    `<span class="etiquetas">${etiquetas(r)}</span>` +
    (atributos ? `<span class="atributos-recurso">${atributos}</span>` : '');
  a.appendChild(info);
  return a;
}

function bloqueRecursos(cont, titulo, recursos, limite = Infinity) {
  const bloque = cont.appendChild(document.createElement('section'));
  const h = document.createElement('h3');
  h.textContent = titulo;
  bloque.appendChild(h);
  const lista = document.createElement('div');
  lista.className = 'recursos';
  const filas = Comun.ordenarRecursos(recursos).map((r) => [r, lista.appendChild(filaRecurso(r))]);
  bloque.appendChild(lista);
  return { bloque, filas, limite };
}

function filtrarRecursosTema(cont, bloques) {
  const recursos = bloques.flatMap(({ filas }) => filas.map(([r]) => r));
  if (!recursos.length) return;
  const panel = document.createElement('details');
  panel.className = 'filtros-del-tema';
  const titulo = panel.appendChild(document.createElement('summary'));
  const opciones = panel.appendChild(document.createElement('div'));
  opciones.className = 'filtros-recursos';
  cont.insertBefore(panel, bloques[0].bloque);
  const filtros = Comun.controlesRecursos(opciones, recursos, actualizar);

  function actualizar() {
    const activo = filtros.activo();
    let coincidencias = 0;
    let visibles = 0;
    for (const { bloque, filas, limite } of bloques) {
      let n = 0;
      filas.forEach(([r, fila], i) => {
        const coincide = filtros.coincide(r);
        fila.hidden = !coincide || (!activo && i >= limite);
        coincidencias += Number(coincide);
        n += Number(!fila.hidden);
      });
      bloque.hidden = !n;
      visibles += n;
    }
    filtros.mostrar(coincidencias, false, visibles);
    titulo.textContent = `Filtrar recursos (${visibles})`;
  }
  actualizar();
}

function abrirTema(t) {
  temaAbierto = t;
  ultimoFoco = document.activeElement;
  const rm = actual;
  const cont = document.getElementById('cajonContenido');
  const etiquetaMarca = t.marca ? `<span class="marca-texto ${t.marca}">${t.marca}</span>` : '';

  cont.innerHTML =
    `<p class="cajon-etapa">${escapar(t.etapa.titulo)}${etiquetaMarca}</p>` +
    `<h2 id="cajonTitulo">${escapar(t.titulo)}</h2>` +
    (t.sub ? `<p class="cajon-sub">${enLinea(t.sub)}</p>` : '');

  if (pasosDe(rm).includes(t)) {
    const marcar = document.createElement('button');
    marcar.type = 'button';
    marcar.className = 'marcar-hecho';
    marcar.innerHTML = '<span class="marcar-caja" aria-hidden="true"></span><span class="marcar-texto"></span>';
    marcar.addEventListener('click', () => alternarHecho(rm, t));
    cont.appendChild(marcar);
  }

  const bloques = [];
  if (t.recursos.length) bloques.push(bloqueRecursos(cont, 'Para este tema', t.recursos));

  // El material de la web para este tema, aquí mismo.
  const seccion = t.seccion && window.MATERIAL?.secciones.find((s) => `#${s.id}` === t.seccion);
  if (seccion) {
    const vistos = new Set(t.recursos.map((r) => Comun.claveRecurso(r.url)));
    const todos = [...seccion.items, ...seccion.extra].filter((r) => !vistos.has(Comun.claveRecurso(r.url)));
    if (todos.length) bloques.push(bloqueRecursos(cont, `Del material: ${seccion.titulo}`, todos, 4));
    const a = document.createElement('a');
    a.className = 'ir-material';
    a.href = t.seccion;
    a.innerHTML = `<span>Todo el material de ${escapar(seccion.titulo)}</span>` +
      `<span class="cuenta">${seccion.items.length + seccion.extra.length} recursos</span>`;
    cont.appendChild(a);
  }
  filtrarRecursosTema(cont, bloques);

  if (!t.recursos.length && !seccion) {
    const p = document.createElement('p');
    p.className = 'tenue-texto sin-recursos';
    p.innerHTML = `¿conoces un buen recurso? <a href="${REPO}/edit/main/roadmaps/${rm.id}.md" target="_blank" rel="noopener">agrégalo aquí</a>`;
    cont.appendChild(p);
  }

  const cajon = document.getElementById('cajon');
  cajon.style.setProperty('--acento', rm.color);
  cajon.classList.add('abierto');
  cajon.setAttribute('aria-hidden', 'false');
  document.body.classList.add('sin-scroll');
  const panel = cajon.querySelector('.cajon-panel');
  panel.setAttribute('aria-labelledby', 'cajonTitulo'); // el role="dialog" está en el panel, no en el aside
  panel.scrollTop = 0;
  panel.focus();
  actualizarAvance(rm);
  history.replaceState(null, '', enlaceRuta(rm, t));
}

// Al cerrar a mano, el enlace vuelve a la ruta y el foco al tema; al navegar, solo se esconde.
function cerrarTema(aMano = true) {
  const cajon = document.getElementById('cajon');
  if (aMano && !cajon.classList.contains('abierto')) return;
  cajon.classList.remove('abierto');
  cajon.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('sin-scroll');
  if (aMano) {
    if (actual) history.replaceState(null, '', enlaceRuta(actual));
    (temaAbierto?.el || ultimoFoco)?.focus?.({ preventScroll: true });
  }
  temaAbierto = null;
}

// ---------- Navegación: #ruta/cargo/tema muestra una ruta; cualquier otro, el material ----------

function navegar() {
  cerrarTema(false);
  const hash = decodeURIComponent(location.hash.slice(1));
  const vista = document.getElementById('vistaRuta');

  if (hash.startsWith('ruta/')) {
    const [, rid, tid] = hash.split('/');
    const rm = ROADMAPS.find((r) => r.id === rid);
    if (rm) {
      document.body.classList.add('modo-ruta');
      vista.hidden = false;
      const cambioRuta = actual !== rm;
      if (cambioRuta) pintarRoadmap(rm);
      window.scrollTo({ top: vista.offsetTop - 16, behavior: 'instant' });
      const t = tid && rm.temas.find((x) => x.id === tid);
      if (t) abrirTema(t);
      else if (cambioRuta) vista.querySelector('h2').focus({ preventScroll: true });
      return;
    }
  }

  // Vuelve al material y baja a la sección pedida (que estaba oculta mientras se veía una ruta).
  const veniaDeRuta = document.body.classList.contains('modo-ruta');
  document.body.classList.remove('modo-ruta');
  vista.hidden = true;
  seleccionarRuta(null);
  document.title = 'Material de estudio | Aperture';
  if (veniaDeRuta && hash === 'rutas') document.getElementById('rutasTitulo').focus({ preventScroll: true });
  if (veniaDeRuta || hash) {
    const destino = hash && document.getElementById(hash);
    requestAnimationFrame(() => destino?.scrollIntoView({ block: 'start' }));
  }
}

// ---------- Test: ¿qué cargo es para ti? ----------

// El orden de desempate del test es independiente del orden del árbol.
const ORDEN_EMPATES = [
  'ai-engineer', 'ai-researcher', 'data-scientist', 'data-engineer', 'ml-engineer-nlp',
  'ml-engineer-recsys', 'ml-engineer-vision', 'mlops', 'analytics-engineer', 'full-stack',
];

// Cada respuesta suma puntos a las rutas que más se le parecen.
const PREGUNTAS = [
  { p: '¿Qué te gusta más?', o: [
    ['La estadística y los números', { 'data-scientist': 3, 'ai-researcher': 2, 'analytics-engineer': 1 }],
    ['Entender el negocio y ayudar a decidir', { 'analytics-engineer': 3, 'data-scientist': 2 }],
    ['Construir apps y productos', { 'full-stack': 3, 'ai-engineer': 2 }],
    ['Que todo funcione solo y no se caiga', { mlops: 3, 'data-engineer': 2 }],
  ] },
  { p: '¿Con qué te gustaría trabajar?', o: [
    ['Texto e idiomas', { 'ml-engineer-nlp': 3, 'ai-engineer': 1 }],
    ['Tablas y bases de datos', { 'data-engineer': 2, 'analytics-engineer': 2, 'data-scientist': 1 }],
    ['Gustos de las personas: qué ver, qué comprar', { 'ml-engineer-recsys': 3, 'data-scientist': 1 }],
    ['Chatbots y agentes de IA', { 'ai-engineer': 3, 'full-stack': 1 }],
    ['Fotos, cámaras y video', { 'ml-engineer-vision': 3, 'ai-researcher': 1 }],
  ] },
  { p: '¿Y las matemáticas?', o: [
    ['Me encantan', { 'ai-researcher': 3, 'data-scientist': 1, 'ml-engineer-nlp': 1 }],
    ['Lo justo para entender los modelos', { 'ml-engineer-recsys': 1, 'ml-engineer-nlp': 1, 'ml-engineer-vision': 1, 'ai-engineer': 1 }],
    ['Prefiero programar', { 'full-stack': 2, 'data-engineer': 1, mlops: 1 }],
  ] },
  { p: 'Tu día ideal es…', o: [
    ['Leer papers y probar ideas nuevas', { 'ai-researcher': 3 }],
    ['Hacer un dashboard que todos usen', { 'analytics-engineer': 3 }],
    ['Mover y limpiar millones de datos', { 'data-engineer': 3 }],
    ['Poner un modelo en producción', { mlops: 2, 'ml-engineer-nlp': 1, 'ml-engineer-recsys': 1, 'ml-engineer-vision': 1 }],
  ] },
  { p: '¿Qué te emociona más?', o: [
    ['Descubrir algo escondido en los datos', { 'data-scientist': 3, 'analytics-engineer': 1 }],
    ['Que mucha gente use lo que hice', { 'full-stack': 2, 'ml-engineer-recsys': 2 }],
    ['Entrenar un modelo desde cero', { 'ai-researcher': 2, 'ml-engineer-nlp': 2, 'ml-engineer-vision': 2 }],
    ['Automatizar algo aburrido', { mlops: 2, 'ai-engineer': 2, 'data-engineer': 1 }],
  ] },
  { p: '¿Hablar con gente del negocio?', o: [
    ['Me encanta', { 'analytics-engineer': 2, 'data-scientist': 2 }],
    ['A veces, está bien', { 'ai-engineer': 1, 'full-stack': 1, 'ml-engineer-recsys': 1 }],
    ['Prefiero estar con el código', { 'data-engineer': 1, mlops: 1, 'ai-researcher': 1, 'ml-engineer-nlp': 1, 'ml-engineer-vision': 1 }],
  ] },
  { p: '¿Qué herramienta te llama más?', o: [
    ['SQL y Excel', { 'analytics-engineer': 3, 'data-engineer': 1 }],
    ['Python y notebooks', { 'data-scientist': 2, 'ml-engineer-nlp': 1, 'ml-engineer-vision': 1, 'ai-researcher': 1 }],
    ['Docker y la nube', { mlops: 3, 'data-engineer': 1 }],
    ['React y APIs', { 'full-stack': 3, 'ai-engineer': 1 }],
  ] },
  { p: '¿Qué proyecto harías primero?', o: [
    ['Un detector de sentimiento en reseñas', { 'ml-engineer-nlp': 3 }],
    ['Un recomendador de películas', { 'ml-engineer-recsys': 3 }],
    ['Un detector de objetos en una cámara', { 'ml-engineer-vision': 3 }],
    ['Un asistente que responde con tus documentos', { 'ai-engineer': 3 }],
    ['Un pipeline que junta datos de muchas fuentes', { 'data-engineer': 3 }],
  ] },
];

const COLOR_ESCENA = { cian: '#33c9d6', lila: '#c79bff', amarillo: '#ffd166', naranja: '#f5b94d', verde: '#4fd6a0', rosa: '#ff8fab', rojo: '#ff5a61', azul: '#5fb0ff', lima: '#7dd87a' };
// Una escena distinta arriba de cada pregunta (misma posición que en PREGUNTAS).
const ESCENAS = [
  // 1. ¿Qué te gusta más? Cada robot presume lo suyo.
  [
    { objeto: 'campana', x: -1.45, escala: 0.85 },
    { robot: COLOR_ESCENA.lila, oficios: ['gafas'], saluda: 2.7 },
    { robot: COLOR_ESCENA.amarillo, oficios: ['corbatin'], x: 1.55, giro: -0.35 },
    { objeto: 'barras', x: 2.85, escala: 0.85 },
  ],
  // 2. ¿Con qué trabajar? Un robotito leyendo sobre los papers.
  [
    { robot: COLOR_ESCENA.rojo, oficios: ['lapiz'] },
    { objeto: 'papers', x: 1.25 },
    { robot: COLOR_ESCENA.verde, x: 1.25, y: 0.45, escala: 0.42, saluda: 2.6 },
    { robot: COLOR_ESCENA.azul, oficios: ['audifonos'], x: 2.6, giro: -0.3 },
    { objeto: 'estante', x: 4.0, escala: 0.8 },
  ],
  // 3. ¿Y las matemáticas? Un robot diminuto celebra en lo alto de la barra.
  [
    { robot: COLOR_ESCENA.lila, oficios: ['birrete'], escala: 1.15 },
    { objeto: 'barras', x: 1.55 },
    { robot: COLOR_ESCENA.amarillo, x: 1.85, y: 1.21, escala: 0.34, saluda: 2.8 },
    { robot: COLOR_ESCENA.cian, oficios: ['gafas'], x: 3.0, escala: 0.6, giro: -0.5 },
  ],
  // 4. Tu día ideal: uno investiga con lupa, otro arregla la tubería.
  [
    { objeto: 'papers', x: -1.15, escala: 0.9 },
    { robot: COLOR_ESCENA.amarillo, oficios: ['lupa'], saluda: 1.9 },
    { robot: COLOR_ESCENA.cian, oficios: ['casco', 'llave'], x: 1.6 },
    { objeto: 'tuberia', x: 2.6 },
  ],
  // 5. ¿Qué te emociona? Un robot y su robotito, saludando igual.
  [
    { robot: COLOR_ESCENA.verde, oficios: ['audifonos'], saluda: 2.7 },
    { robot: COLOR_ESCENA.verde, x: 1.15, escala: 0.5, saluda: 2.7 },
    { objeto: 'contenedores', x: 2.35 },
    { robot: COLOR_ESCENA.cian, x: 2.35, y: 0.84, escala: 0.38 },
  ],
  // 6. ¿Hablar con el negocio? Dos robots conversando frente a una gráfica.
  [
    { objeto: 'barras', x: 1.0, z: -1.0, escala: 0.95 },
    { robot: COLOR_ESCENA.amarillo, oficios: ['corbatin'], x: -0.3, giro: 0.45, saluda: 2.2 },
    { robot: COLOR_ESCENA.azul, oficios: ['gafas'], x: 2.2, giro: -0.7 },
  ],
  // 7. ¿Qué herramienta? Un robotito sentado en el teclado.
  [
    { objeto: 'computador', escala: 0.9 },
    { robot: COLOR_ESCENA.rosa, x: 0.25, y: 0.08, z: 0.55, escala: 0.36, saluda: 2.6 },
    { objeto: 'contenedores', x: 1.95 },
    { robot: COLOR_ESCENA.cian, oficios: ['casco'], x: 3.25, giro: -0.4 },
  ],
  // 8. ¿Qué proyecto? Una torre de robots.
  [
    { objeto: 'estante', x: -1.5, escala: 0.8 },
    { robot: COLOR_ESCENA.rojo },
    { robot: COLOR_ESCENA.azul, y: 1.9, escala: 0.62 },
    { robot: COLOR_ESCENA.verde, y: 3.08, escala: 0.38, saluda: 2.8 },
    { objeto: 'tuberia', x: 1.35, escala: 0.9 },
  ],
];

// Lo máximo que puede sumar cada ruta, para comparar en porcentaje.
const MAXIMO = {};
for (const { o } of PREGUNTAS) {
  const mejor = {};
  for (const [, pts] of o) for (const [id, n] of Object.entries(pts)) mejor[id] = Math.max(mejor[id] || 0, n);
  for (const [id, n] of Object.entries(mejor)) MAXIMO[id] = (MAXIMO[id] || 0) + n;
}

let respuestas = [];

function pintarPregunta() {
  const cuerpo = document.getElementById('testCuerpo');
  const i = respuestas.length;
  if (i === PREGUNTAS.length) return pintarResultado();
  const q = PREGUNTAS[i];
  cuerpo.innerHTML =
    `<div class="test-pasos" role="progressbar" aria-label="pregunta" aria-valuemin="1" aria-valuemax="${PREGUNTAS.length}" ` +
    `aria-valuenow="${i + 1}" aria-valuetext="pregunta ${i + 1} de ${PREGUNTAS.length}">${PREGUNTAS.map((_, k) =>
      `<i class="${k < i ? 'hecho' : k === i ? 'ahora' : ''}"></i>`).join('')}</div>` +
    (typeof Robots !== 'undefined' && ESCENAS[i] ? `<div class="test-escena">${Robots.escena(ESCENAS[i], { titulo: 'Robots' })}</div>` : '') +
    `<h2 id="testTitulo">${escapar(q.p)}</h2>` +
    `<div class="test-opciones">${q.o.map(([texto], k) =>
      `<button type="button" data-k="${k}">${escapar(texto)}</button>`).join('')}</div>` +
    (i ? '<button type="button" class="test-atras">atrás</button>' : '');
  cuerpo.querySelectorAll('.test-opciones button').forEach((b) => b.addEventListener('click', () => {
    respuestas.push(Number(b.dataset.k));
    pintarPregunta();
  }));
  cuerpo.querySelector('.test-atras')?.addEventListener('click', () => { respuestas.pop(); pintarPregunta(); });
  cuerpo.querySelector('.test-opciones button').focus();
}

function pintarResultado() {
  const puntos = {};
  respuestas.forEach((k, i) => {
    for (const [id, n] of Object.entries(PREGUNTAS[i].o[k][1])) puntos[id] = (puntos[id] || 0) + n;
  });
  const top = ROADMAPS
    .filter((rm) => MAXIMO[rm.id])
    .map((rm) => {
      const n = puntos[rm.id] || 0;
      const orden = ORDEN_EMPATES.indexOf(rm.id);
      return { rm, n, pct: Math.round(n / MAXIMO[rm.id] * 100), orden: orden === -1 ? ORDEN_EMPATES.length : orden };
    })
    .sort((a, b) => b.pct - a.pct || b.n - a.n || a.orden - b.orden)
    .slice(0, 3);
  const cuerpo = document.getElementById('testCuerpo');
  cuerpo.innerHTML =
    '<h2 id="testTitulo" tabindex="-1">Tu top 3</h2>' +
    `<div class="test-top">${top.map(({ rm, pct }, k) =>
      `<a class="test-cargo${k === 0 ? ' primero' : ''}" href="${enlaceRuta(rm)}" style="--acento:${rm.color}">` +
        `<span class="puesto">${k + 1}</span>` +
        `<div class="escenario">${robotDe(rm, 0.35, true)}</div>` +
        `<div class="test-info"><h3>${escapar(rm.titulo)}</h3>` +
        (rm.intro[0] ? `<p>${enLinea(rm.intro[0])}</p>` : '') +
        `<div class="afinidad"><i style="width:${pct}%"></i></div><span class="pct-test">${pct}% afín</span></div>` +
        '<span class="ver">Ver la ruta</span>' +
      '</a>').join('')}</div>` +
    '<div class="test-acciones">' +
      (top[0] ? `<button type="button" class="test-compartir" style="--acento:${top[0].rm.color}" ` +
        `aria-label="Copiar enlace a la ruta ${escapar(top[0].rm.titulo)}">` +
        `<span class="icono" aria-hidden="true">${ICONO_ENLACE}</span><span class="compartir-texto">Copiar enlace</span></button>` : '') +
      '<button type="button" class="test-otra">Hacerlo otra vez</button>' +
    '</div>' +
    '<p class="solo-lector" aria-live="polite"></p>';
  cuerpo.querySelectorAll('.test-cargo').forEach((a) => a.addEventListener('click', () => document.getElementById('test').close()));
  cuerpo.querySelector('.test-otra').addEventListener('click', () => { respuestas = []; pintarPregunta(); });
  const compartir = cuerpo.querySelector('.test-compartir');
  if (compartir) compartir.addEventListener('click', () => copiarEnlace(compartir, top[0].rm));
  // El botón que se pulsó ya no existe: el foco va al título para no perderse.
  cuerpo.querySelector('#testTitulo').focus();
}

const ICONO_ENLACE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
  '<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';
const ICONO_LISTO = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

async function copiarTexto(txt, dentro) {
  try { await navigator.clipboard.writeText(txt); return true; } catch { /* sin permiso o sin https: plan b */ }
  const ta = document.createElement('textarea');
  ta.value = txt;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  dentro.appendChild(ta); // dentro del <dialog> abierto, lo de fuera es inerte
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}

let esperaCopiado = null;
async function copiarEnlace(boton, rm) {
  const url = `${location.origin}${location.pathname}${location.search}${enlaceRuta(rm)}`;
  const ok = await copiarTexto(url, boton.closest('dialog') || document.body);
  boton.focus();
  const texto = boton.querySelector('.compartir-texto');
  const aviso = document.querySelector('#testCuerpo .solo-lector');
  boton.classList.toggle('copiado', ok);
  boton.querySelector('.icono').innerHTML = ok ? ICONO_LISTO : ICONO_ENLACE;
  texto.textContent = ok ? 'Copiado' : 'No se pudo copiar';
  if (aviso) aviso.textContent = ok ? 'enlace copiado' : 'no se pudo copiar el enlace';
  clearTimeout(esperaCopiado);
  esperaCopiado = setTimeout(() => {
    if (!boton.isConnected) return;
    boton.classList.remove('copiado');
    boton.querySelector('.icono').innerHTML = ICONO_ENLACE;
    texto.textContent = 'Copiar enlace';
    if (aviso) aviso.textContent = '';
  }, 2200);
}

function abrirTest() {
  const d = document.getElementById('test');
  respuestas = [];
  pintarPregunta();
  d.showModal();
  d.querySelector('.test-opciones button')?.focus();
}

{
  const d = document.getElementById('test');
  document.getElementById('abrirTest')?.addEventListener('click', abrirTest);
  d?.querySelector('.test-cerrar').addEventListener('click', () => d.close());
  d?.addEventListener('click', (e) => { if (e.target === d) d.close(); }); // clic fuera del cuadro
}

// ---------- Arranque ----------

async function iniciar() {
  try {
    const [indice] = await Promise.all([texto('roadmaps/jerarquia.json'), Comun.clasificacion]);
    const jerarquia = JSON.parse(indice);
    const leidos = await Promise.all(idsDeRutas(jerarquia).map(async (id) => {
      try { return leerRoadmap(await texto(`roadmaps/${id}.md`), id); } catch (e) { console.error(e); return null; }
    }));
    ROADMAPS = leidos.filter(Boolean);
    const rutas = new Map(ROADMAPS.map((rm) => [rm.id, rm]));
    document.getElementById('arbolRutas').appendChild(pintarNodos(jerarquia, rutas));
    document.getElementById('abrirTest').disabled = !ROADMAPS.length;
    await Comun.imagenes;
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
document.addEventListener('keydown', (e) => {
  const cajon = document.getElementById('cajon');
  if (!cajon?.classList.contains('abierto')) return;
  if (e.key === 'Escape') { cerrarTema(); return; }
  // El panel es modal: el tabulador da la vuelta dentro de él en vez de irse a la página de atrás.
  if (e.key !== 'Tab') return;
  const panel = cajon.querySelector('.cajon-panel');
  const focos = [...panel.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.offsetParent !== null);
  if (!focos.length) return;
  const primero = focos[0], ultimo = focos[focos.length - 1];
  if (e.shiftKey && (document.activeElement === primero || document.activeElement === panel)) { e.preventDefault(); ultimo.focus(); }
  else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  else if (!panel.contains(document.activeElement)) { e.preventDefault(); primero.focus(); }
});
// Si el avance cambia en otra pestaña, se ve aquí también.
window.addEventListener('storage', (e) => {
  if (!e.key?.startsWith('aperture:avance:')) return;
  const rm = ROADMAPS.find((r) => claveAvance(r) === e.key);
  if (rm) actualizarAvance(rm);
});

iniciar();
})();
