(() => {

const { REPO, escapar, enLinea, plano, dominio, tags, tipoEIdiomas, etiquetas, texto, imagenDe } = Comun;

let ROADMAPS = [];
let actual = null;
let temaAbierto = null;
let ultimoFoco = null;
let EJERCICIOS = {};

const slug = (t) => plano(t.trim()).replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/\s+/g, '-');

const RE_RECURSO = /^\s+- \[(.+?)\]\((\S+?)\)(.*)$/;
const RE_EJERCICIO = /^\s+- ejercicio: ([a-z0-9]+(?:-[a-z0-9]+)*)$/;
const RE_ENSAYO = /^\s+- ensayo: (\S.*)$/;
const RE_IDEA = /^\s+- idea: (\S.*)$/;
const RE_LINKEDIN = /^\s+- linkedin: (\S.*)$/;
const RE_TEMA = /^- (.+)$/;

function leerRoadmap(md, id) {
  const rm = { id, titulo: id, color: '#33c9d6', robot: { oficios: [], objeto: '' }, intro: [], etapas: [] };
  let etapa = null;
  let tema = null;
  const usados = new Set();

  for (const linea of md.replace(/\r/g, '').split('\n')) {
    const t = linea.trim();
    if (!t) continue;

    const color = t.match(/^<!--\s*color:\s*(#[0-9a-f]{3,8})\s*-->$/i);
    if (color) { rm.color = color[1]; continue; }
    const robot = t.match(/^<!--\s*robot:\s*([^|]*?)\s*(?:\|\s*(\S*)\s*)?-->$/i);
    if (robot) {
      rm.robot = { oficios: robot[1].split(/\s+/).filter(Boolean), objeto: robot[2] || '' };
      continue;
    }
    if (t.startsWith('<!--')) continue;

    if (linea.startsWith('# ')) { rm.titulo = linea.slice(2).trim(); continue; }
    if (linea.startsWith('## ')) {
      etapa = { titulo: linea.slice(3).trim(), temas: [] };
      rm.etapas.push(etapa);
      tema = null;
      continue;
    }
    if (!etapa) { rm.intro.push(t); continue; }

    const mt = linea.match(RE_TEMA);
    if (mt) {
      const marcas = tags(mt[1]);
      const titulo = mt[1].replace(/`[^`]+`/g, '').trim();
      const base = slug(titulo) || 'tema';
      let clave = base;
      for (let n = 2; usados.has(clave); n++) clave = `${base}-${n}`;
      usados.add(clave);
      tema = {
        id: clave,
        titulo,
        marca: marcas.some((x) => x.toLowerCase() === 'clave') ? 'clave' : '',
        seccion: marcas.find((x) => x.startsWith('#')) || '',
        desc: [],
        recursos: [],
        ejercicios: [],
        ensayo: [],
        ideas: [],
        etapa,
      };
      etapa.temas.push(tema);
      continue;
    }

    if (tema && /^\s{2,}/.test(linea)) {
      const mr = linea.match(RE_RECURSO);
      const ejercicio = linea.match(RE_EJERCICIO);
      const ensayo = linea.match(RE_ENSAYO);
      const idea = linea.match(RE_IDEA);
      const linkedin = linea.match(RE_LINKEDIN);
      if (mr) tema.recursos.push(Comun.clasificar({ titulo: mr[1], url: mr[2], ...tipoEIdiomas(mr[3]) }));
      else if (ejercicio) tema.ejercicios.push(ejercicio[1]);
      else if (ensayo) tema.ensayo.push(ensayo[1]);
      else if (idea) tema.ideas.push(idea[1]);
      else if (linkedin) etapa.linkedin = linkedin[1].trim();
      else tema.desc.push(t);
    }
  }

  const iFinal = rm.etapas.findIndex((e) => slug(e.titulo) === 'a-postularse');
  rm.postular = iFinal >= 0 ? rm.etapas.splice(iFinal, 1)[0] : null;
  rm.temas = rm.etapas.flatMap((e) => e.temas);
  if (rm.postular) rm.temas.push(...rm.postular.temas);
  for (const t of rm.temas) t.sub = t.desc.join(' ');
  return rm;
}

const idsDeRutas = (nodos) => nodos.flatMap((nodo) => [
  ...(nodo.ruta ? [nodo.ruta] : []),
  ...(nodo.hijos ? idsDeRutas(nodo.hijos) : []),
]);
const principalesDeRutas = (nodos) => nodos.map((nodo) => nodo.ruta || nodo.hijos?.[0]?.ruta).filter(Boolean);

function vincularJerarquia(nodos, rutas, padre = null) {
  for (const nodo of nodos) {
    const rm = nodo.ruta ? rutas.get(nodo.ruta) : null;
    if (rm) {
      rm.padre = padre;
      rm.ramas = nodo.hijos ? nodo.hijos.map((h) => rutas.get(h.ruta)).filter(Boolean) : [];
    }
    if (nodo.hijos) vincularJerarquia(nodo.hijos, rutas, rm || padre);
  }
}

const ICONOS_TIPO = {
  Curso: '<path d="M2 10l10-5 10 5-10 5-10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  Video: '<polygon points="6 4 20 12 6 20 6 4"/>',
  Libro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  Repo: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  Paper: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/>',
  Sitio: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
};
const ICONO_DEFECTO = '<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>';

const iconoTipoSvg = (tipo) =>
  `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS_TIPO[tipo] || ICONO_DEFECTO}</svg>`;

function miniaturaGenerica(r) {
  const div = document.createElement('div');
  div.className = 'mini generica';
  const dom = dominio(r.url);
  if (!dom) {
    div.innerHTML = iconoTipoSvg(r.tipo);
    return div;
  }
  const img = Object.assign(document.createElement('img'), {
    src: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(dom)}&sz=64`, alt: '', loading: 'lazy', referrerPolicy: 'no-referrer',
  });
  img.onerror = () => { div.innerHTML = iconoTipoSvg(r.tipo); };
  div.appendChild(img);
  return div;
}

function miniatura(r) {
  const src = imagenDe(r);
  return src ? Comun.foto(src, 'mini', () => miniaturaGenerica(r)) : miniaturaGenerica(r);
}

const robotDe = (rm, giro = 0.35, marco = false) => (typeof Robots !== 'undefined'
  ? Robots.svg({ color: rm.color, oficios: rm.robot.oficios, objeto: rm.robot.objeto, giro, marco, titulo: `Robot de ${rm.titulo}` })
  : '');

const enlaceRuta = (rm, t) => `#ruta/${rm.id}${t ? `/${t.id}` : ''}`;
const editarRuta = (rm) => `${REPO}/edit/main/roadmaps/${rm.id}.md`;

const claveAvance = (rm) => `aperture:avance:${rm.id}`;
const pasosDe = (rm) => rm.etapas.flatMap((e) => e.temas);

function leerAvance(rm) {
  try { return new Set(JSON.parse(localStorage.getItem(claveAvance(rm)) || '[]')); } catch { return new Set(); }
}

function guardarAvance(rm, hechos) {
  try {
    if (hechos.size) localStorage.setItem(claveAvance(rm), JSON.stringify([...hechos]));
    else localStorage.removeItem(claveAvance(rm));
  } catch {}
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
  if (!hechos || !total) return '';
  return `<span class="mini-barra" aria-hidden="true"><i style="width:${Math.round((hechos / total) * 100)}%"></i></span>` +
    (hechos === total ? 'completa' : `${hechos} de ${total}`);
}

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

const htmlAvanceCabeza = (rm) => '<div class="avance">' +
  `<div class="avance-barra" role="progressbar" tabindex="-1" aria-label="tu avance" aria-valuemin="0" aria-valuemax="${cuentaAvance(rm).total}"><i></i></div>` +
  '<span class="avance-num"></span>' +
  '<button type="button" class="avance-reiniciar" hidden>reiniciar</button>' +
'</div>';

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

function pintarFamilias(nodos, rutas) {
  const caja = document.createElement('div');
  caja.className = 'familias';
  const lista = document.createElement('ul');
  lista.className = 'familias-lista';
  lista.setAttribute('role', 'list');
  const panel = document.createElement('div');
  panel.className = 'familia-panel';
  panel.setAttribute('aria-live', 'polite');

  const familias = nodos.map((nodo) => {
    const rm = rutas.get(nodo.ruta || nodo.hijos?.find((h) => rutas.has(h.ruta))?.ruta);
    return rm && { nodo, rm, color: nodo.color || rm.color };
  }).filter(Boolean);

  let elegida = null;
  const mostrar = (f) => {
    if (elegida === f) return;
    elegida?.boton.classList.remove('elegida');
    elegida = f;
    f.boton.classList.add('elegida');
    panel.style.setProperty('--acento', f.color);
    panel.innerHTML =
      `<div class="familia-escena" aria-hidden="true">${robotDe({ ...f.rm, color: f.color }, 0.5)}</div>` +
      '<div class="familia-texto">' +
        `<h3>${escapar(f.nodo.titulo)}</h3>` +
        `<p>${escapar(f.nodo.frase || f.rm.intro[0] || '')}</p>` +
        `<a class="familia-ir" href="${enlaceRuta(f.rm)}">Ver la ruta</a>` +
      '</div>';
  };

  for (const f of familias) {
    const fila = document.createElement('li');
    const b = document.createElement('div');
    b.className = 'tarjeta-ruta';
    b.dataset.ruta = f.rm.id;
    b.style.setProperty('--acento', f.color);
    b.innerHTML =
      `<span class="escenario" aria-hidden="true">${robotDe({ ...f.rm, color: f.color }, 0.35)}</span>` +
      `<span class="nombre-ruta">${escapar(f.nodo.titulo)}</span>` +
      `<span class="pct">${htmlAvanceTarjeta(f.rm)}</span>` +
      `<a class="ver-ruta" href="${enlaceRuta(f.rm)}">Ver ruta</a>`;
    b.classList.toggle('con-avance', cuentaAvance(f.rm).hechos > 0);
    f.boton = b;
    f.rm.enlaceArbol = b;
    f.rm.mostrarFamilia = () => mostrar(f);
    b.addEventListener('mouseenter', () => mostrar(f));
    b.addEventListener('focusin', () => mostrar(f));
    b.addEventListener('click', () => mostrar(f));
    fila.appendChild(b);
    lista.appendChild(fila);
  }
  if (familias.length) mostrar(familias[0]);
  const lado = document.createElement('div');
  lado.className = 'familia-lado';
  const test = document.getElementById('abrirTest');
  if (test) lado.appendChild(test);
  lado.appendChild(panel);
  caja.append(lista, lado);
  return caja;
}

function seleccionarRuta(rm) {
  (actual?.enlaceArbol || actual?.padre?.enlaceArbol)?.removeAttribute('aria-current');
  actual = rm;
  if (!rm) return;
  const enlace = rm.enlaceArbol || rm.padre?.enlaceArbol;
  if (!enlace) return;
  enlace.setAttribute('aria-current', 'page');
  (rm.mostrarFamilia || rm.padre?.mostrarFamilia || rm.padre?.padre?.mostrarFamilia)?.();
}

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
        `<span>Cargos que piden esta skill</span><span class="cs-num">${usos.length}</span>` +
        '<span class="cs-chevron" aria-hidden="true"></span></summary>' +
        '<div class="cs-lista">' + usos.map(([rm, t]) =>
          `<a href="${enlaceRuta(rm, t)}" style="--acento:${rm.color}" title="${escapar(t.titulo)} en ${escapar(rm.titulo)}">` +
          `<i></i>${escapar(rm.titulo)}</a>`).join('') + '</div></details>'
      : '';
  }
}

function pintarRoadmap(rm) {
  seleccionarRuta(rm);
  document.title = `${rm.titulo} | Material de estudio | Aperture`;
  const app = document.getElementById('vistaRuta');
  app.innerHTML = '';
  app.style.setProperty('--acento', rm.color);

  const baseBanner = rm.padre ? (() => {
    const { hechos, total } = cuentaAvance(rm.padre);
    return `<a class="ruta-base-banner" href="${enlaceRuta(rm.padre)}" style="--acento:${rm.padre.color}">` +
      `<span class="base-etiqueta">Base recomendada</span>` +
      `<span class="base-nombre">${escapar(rm.padre.titulo)}</span>` +
      `<span class="base-avance">${hechos} de ${total}</span></a>`;
  })() : '';

  const cabeza = document.createElement('div');
  cabeza.className = 'roadmap-cabeza';
  cabeza.innerHTML =
    '<div class="cabeza-texto">' +
      '<a class="volver" href="#rutas">Volver a las categorías</a>' +
      baseBanner +
      `<h2 tabindex="-1">${escapar(rm.titulo)}</h2>` +
      rm.intro.map((p) => `<p class="desc-roadmap">${enLinea(p)}</p>`).join('') +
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
      b.style.order = j;
      (j % 2 === 0 ? izq : der).appendChild(b);
    });
    fila.append(izq, der);
    ruta.appendChild(fila);
  });

  if (rm.ramas?.length) {
    const ramas = document.createElement('section');
    ramas.className = 'ramas-especializacion';
    ramas.setAttribute('aria-label', 'Especializaciones');
    ramas.innerHTML =
      '<div class="ramas-cabeza"><span class="fin-titulo">ELIGE TU ESPECIALIZACIÓN</span>' +
      '<p class="ramas-sub">Continúa desde esta base hacia el enfoque que quieras profundizar:</p></div>' +
      '<div class="ramas-lista">' + rm.ramas.map((hijo) =>
        `<a class="rama-tarjeta" href="${enlaceRuta(hijo)}" style="--acento:${hijo.color}">` +
        `<span class="escenario" aria-hidden="true">${robotDe(hijo, 0.35)}</span>` +
        `<span class="rama-texto"><strong>${escapar(hijo.titulo)}</strong>` +
        `<small>${cuentaAvance(hijo).hechos ? htmlAvanceTarjeta(hijo) : `${hijo.etapas.length} etapas`}</small></span></a>`
      ).join('') + '</div>';
    ruta.appendChild(ramas);
  } else {
    const fin = document.createElement('div');
    fin.className = 'fin-ruta';
    if (rm.postular?.temas.length) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fin-boton';
      b.innerHTML = '<span class="fin-titulo">¡A POSTULARSE!</span>' +
        `<span class="fin-sub">${rm.postular.temas.length > 1 ? 'prepara la postulación' : 'prepara la entrevista'}</span>`;
      b.addEventListener('click', () => abrirTema(rm.postular.temas[0]));
      rm.postular.temas.forEach((t) => { t.el = b; });
      fin.appendChild(b);
    } else {
      fin.innerHTML = '<span class="fin-titulo">¡A POSTULARSE!</span>';
    }
    ruta.appendChild(fin);
  }

  const lienzo = document.createElement('div');
  lienzo.className = 'lienzo';
  lienzo.appendChild(ruta);
  app.appendChild(lienzo);

  const pie = document.createElement('p');
  pie.className = 'editar-ruta';
  pie.innerHTML = `¿falta algo en esta ruta? <a href="${editarRuta(rm)}" target="_blank" rel="noopener">edítala en GitHub</a>`;
  app.appendChild(pie);
  actualizarAvance(rm);

  troncos?.disconnect();
  troncos = new ResizeObserver((cambios) => cambios.forEach(({ target }) => medirTronco(target)));
  ruta.querySelectorAll('.lado').forEach((lado) => troncos.observe(lado));
}

let troncos = null;
function medirTronco(lado) {
  const temas = lado.querySelectorAll(':scope > .tema');
  if (temas.length < 2) return;
  const primero = temas[0], ultimo = temas[temas.length - 1];
  lado.style.setProperty('--tronco-arriba', `${primero.offsetTop + primero.offsetHeight / 2 - 1}px`);
  lado.style.setProperty('--tronco-abajo', `${lado.clientHeight - (ultimo.offsetTop + ultimo.offsetHeight / 2) - 1}px`);
}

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

function filaRecurso(r) {
  const a = document.createElement('a');
  a.className = 'recurso';
  a.href = r.url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.appendChild(miniatura(r));
  const info = document.createElement('div');
  info.className = 'recurso-info';
  const serie = Comun.serieRecurso(r);
  info.innerHTML =
    `<span class="recurso-titulo">${escapar(r.titulo)}</span>` +
    `<span class="etiquetas">${etiquetas(r)}</span>` +
    (serie ? `<span class="serie-recurso">${escapar(serie)}</span>` : '') +
    (r.autor ? `<span class="serie-recurso">${escapar(r.autor)}</span>` : '') +
    (r.solucion ? '<span class="serie-recurso">Sin solución</span>' : '');
  a.appendChild(info);
  if (!r.solucion) return a;
  const fila = document.createElement('div');
  const solucion = Object.assign(document.createElement('a'), {
    href: r.solucion, target: '_blank', rel: 'noopener', className: 'recurso-solucion', textContent: 'Con solución',
  });
  fila.append(a, solucion);
  return fila;
}

function bloqueRecursos(cont, titulo, recursos) {
  const bloque = cont.appendChild(document.createElement('section'));
  bloque.appendChild(document.createElement('h3')).textContent = titulo;
  const lista = bloque.appendChild(document.createElement('div'));
  lista.className = 'recursos';
  for (const r of recursos) lista.appendChild(filaRecurso(r));
}

const DIFICULTADES = { facil: 'Fácil', intermedio: 'Intermedio', avanzado: 'Avanzado' };
const ORDEN_DIFICULTAD = Object.keys(DIFICULTADES);

function pintarEjercicios(cont, ids) {
  const ejercicios = ids
    .filter((id) => Object.hasOwn(EJERCICIOS, id))
    .map((id) => EJERCICIOS[id])
    .sort((a, b) => ORDEN_DIFICULTAD.indexOf(a.dificultad) - ORDEN_DIFICULTAD.indexOf(b.dificultad));
  if (!ejercicios.length) return;

  const bloque = cont.appendChild(document.createElement('section'));
  bloque.appendChild(document.createElement('h3')).textContent = 'Ejercicios prácticos';
  const lista = bloque.appendChild(document.createElement('ul'));
  lista.className = 'ejercicios';
  for (const ejercicio of ejercicios) {
    const enlace = lista.appendChild(document.createElement('li')).appendChild(document.createElement('a'));
    enlace.className = 'ejercicio';
    enlace.href = ejercicio.url;
    enlace.target = '_blank';
    enlace.rel = 'noopener';
    const titulo = enlace.appendChild(document.createElement('span'));
    titulo.className = 'recurso-titulo';
    titulo.textContent = ejercicio.titulo;
    const datos = enlace.appendChild(document.createElement('span'));
    datos.className = 'ejercicio-datos';
    datos.appendChild(document.createElement('span')).textContent = ejercicio.plataforma;
    const nivel = datos.appendChild(document.createElement('span'));
    nivel.className = `dificultad ${ejercicio.dificultad}`;
    nivel.textContent = DIFICULTADES[ejercicio.dificultad];
    if (ejercicio.acceso !== 'Abierto') datos.appendChild(document.createElement('span')).textContent = ejercicio.acceso;
  }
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

  const postular = t.etapa === rm.postular;
  if (postular && rm.postular.linkedin) {
    const busqueda = new URL('https://www.linkedin.com/jobs/search/');
    busqueda.searchParams.set('keywords', rm.postular.linkedin);
    const enlace = Object.assign(document.createElement('a'), {
      className: 'ir-material busqueda-empleo', href: busqueda.href, target: '_blank', rel: 'noopener',
    });
    enlace.append('Buscar vacantes en LinkedIn');
    enlace.appendChild(document.createElement('small')).textContent = rm.postular.linkedin;
    cont.appendChild(enlace);
  }

  if (postular && rm.postular.temas.length > 1) {
    const nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'Preparación profesional');
    for (const paso of rm.postular.temas) {
      if (paso === t) continue;
      nav.appendChild(Object.assign(document.createElement('a'), {
        className: 'ir-material', href: enlaceRuta(rm, paso), textContent: paso.titulo,
      }));
    }
    cont.appendChild(nav);
  }

  if (t.ideas.length) {
    cont.insertAdjacentHTML('beforeend',
      `<section><h3>Ideas de proyecto</h3><ol class="cajon-sub ensayo-entrevista">${t.ideas.map((idea) => `<li>${enLinea(idea)}</li>`).join('')}</ol></section>`);
  }

  if (postular && t.ensayo.length) {
    cont.insertAdjacentHTML('beforeend',
      `<section><h3>Ensayo de entrevista</h3><ol class="cajon-sub ensayo-entrevista">${t.ensayo.map((paso) => `<li>${enLinea(paso)}</li>`).join('')}</ol></section>`);
  }

  if (pasosDe(rm).includes(t)) {
    const marcar = document.createElement('button');
    marcar.type = 'button';
    marcar.className = 'marcar-hecho';
    marcar.innerHTML = '<span class="marcar-caja" aria-hidden="true"></span><span class="marcar-texto"></span>';
    marcar.addEventListener('click', () => alternarHecho(rm, t));
    cont.appendChild(marcar);
  }

  const seleccion = new Map(t.recursos.map((r) => [Comun.claveRecurso(r.url), r]));
  if (seleccion.size) bloqueRecursos(cont, 'Para este tema', [...seleccion.values()]);

  const seccion = t.seccion && window.MATERIAL?.secciones.find((s) => `#${s.id}` === t.seccion);
  if (seccion) {
    const todos = [...seccion.items, ...seccion.extra].filter((r) => !seleccion.has(Comun.claveRecurso(r.url)));
    if (todos.length) bloqueRecursos(cont, 'Material', todos);
  }
  pintarEjercicios(cont, t.ejercicios);

  if (!t.recursos.length && !seccion) {
    const p = document.createElement('p');
    p.className = 'tenue-texto sin-recursos';
    p.innerHTML = `¿conoces un buen recurso? <a href="${editarRuta(rm)}" target="_blank" rel="noopener">agrégalo aquí</a>`;
    cont.appendChild(p);
  }

  const cajon = document.getElementById('cajon');
  cajon.style.setProperty('--acento', rm.color);
  cajon.classList.add('abierto');
  cajon.setAttribute('aria-hidden', 'false');
  document.body.classList.add('sin-scroll');
  const panel = cajon.querySelector('.cajon-panel');
  panel.setAttribute('aria-labelledby', 'cajonTitulo');
  panel.scrollTop = 0;
  panel.focus();
  actualizarAvance(rm);
  history.replaceState(null, '', enlaceRuta(rm, t));
}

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

const C = { cian: '#33c9d6', lila: '#c79bff', amarillo: '#ffd166', verde: '#4fd6a0', rosa: '#ff8fab', rojo: '#ff5a61', azul: '#5fb0ff' };
const ESCENAS = [
  [
    { objeto: 'campana', x: -1.45, escala: 0.85 },
    { robot: C.lila, oficios: ['gafas'], saluda: 2.7 },
    { robot: C.amarillo, oficios: ['corbatin'], x: 1.55, giro: -0.35 },
    { objeto: 'barras', x: 2.85, escala: 0.85 },
  ],
  [
    { robot: C.rojo, oficios: ['lapiz'] },
    { objeto: 'papers', x: 1.25 },
    { robot: C.verde, x: 1.25, y: 0.45, escala: 0.42, saluda: 2.6 },
    { robot: C.azul, oficios: ['audifonos'], x: 2.6, giro: -0.3 },
    { objeto: 'estante', x: 4.0, escala: 0.8 },
  ],
  [
    { robot: C.lila, oficios: ['birrete'], escala: 1.15 },
    { objeto: 'barras', x: 1.55 },
    { robot: C.amarillo, x: 1.85, y: 1.21, escala: 0.34, saluda: 2.8 },
    { robot: C.cian, oficios: ['gafas'], x: 3.0, escala: 0.6, giro: -0.5 },
  ],
  [
    { objeto: 'papers', x: -1.15, escala: 0.9 },
    { robot: C.amarillo, oficios: ['lupa'], saluda: 1.9 },
    { robot: C.cian, oficios: ['casco', 'llave'], x: 1.6 },
    { objeto: 'tuberia', x: 2.6 },
  ],
  [
    { robot: C.verde, oficios: ['audifonos'], saluda: 2.7 },
    { robot: C.verde, x: 1.15, escala: 0.5, saluda: 2.7 },
    { objeto: 'contenedores', x: 2.35 },
    { robot: C.cian, x: 2.35, y: 0.84, escala: 0.38 },
  ],
  [
    { objeto: 'barras', x: 1.0, z: -1.0, escala: 0.95 },
    { robot: C.amarillo, oficios: ['corbatin'], x: -0.3, giro: 0.45, saluda: 2.2 },
    { robot: C.azul, oficios: ['gafas'], x: 2.2, giro: -0.7 },
  ],
  [
    { objeto: 'computador', escala: 0.9 },
    { robot: C.rosa, x: 0.25, y: 0.08, z: 0.55, escala: 0.36, saluda: 2.6 },
    { objeto: 'contenedores', x: 1.95 },
    { robot: C.cian, oficios: ['casco'], x: 3.25, giro: -0.4 },
  ],
  [
    { objeto: 'estante', x: -1.5, escala: 0.8 },
    { robot: C.rojo },
    { robot: C.azul, y: 1.9, escala: 0.62 },
    { robot: C.verde, y: 3.08, escala: 0.38, saluda: 2.8 },
    { objeto: 'tuberia', x: 1.35, escala: 0.9 },
  ],
];

let testVocacional;
let respuestas = [];

function pintarPregunta(anterior) {
  const { preguntas, neutral } = testVocacional;
  const cuerpo = document.getElementById('testCuerpo');
  const i = respuestas.length;
  if (i === preguntas.length) return pintarResultado();
  const q = preguntas[i];
  const opciones = [...q.opciones, { id: null, texto: neutral }];
  cuerpo.innerHTML =
    `<div class="test-pasos" role="progressbar" aria-label="pregunta" aria-valuemin="1" aria-valuemax="${preguntas.length}" ` +
    `aria-valuenow="${i + 1}" aria-valuetext="pregunta ${i + 1} de ${preguntas.length}">${preguntas.map((_, k) =>
      `<i class="${k < i ? 'hecho' : k === i ? 'ahora' : ''}"></i>`).join('')}</div>` +
    (typeof Robots !== 'undefined' ? `<div class="test-escena">${Robots.escena(ESCENAS[i % ESCENAS.length], { titulo: 'Robots' })}</div>` : '') +
    `<h2 id="testTitulo" tabindex="-1">${escapar(q.texto)}</h2>` +
    `<div class="test-opciones">${opciones.map(({ id, texto }, k) =>
      `<button type="button" data-k="${k}"${id === null ? ' class="test-neutral"' : ''}>${escapar(texto)}</button>`).join('')}</div>` +
    (i ? '<button type="button" class="test-atras">Atrás</button>' : '');
  const botones = cuerpo.querySelectorAll('.test-opciones button');
  botones.forEach((boton, k) => boton.addEventListener('click', () => {
    respuestas.push(opciones[k].id);
    pintarPregunta();
  }));
  cuerpo.querySelector('.test-atras')?.addEventListener('click', () => pintarPregunta(respuestas.pop()));
  cuerpo.closest('dialog').scrollTop = 0;
  (botones[opciones.findIndex(({ id }) => id === anterior)] ?? cuerpo.querySelector('#testTitulo')).focus();
}

function pintarResultado() {
  const { rutas, mixto, respondidas } = testVocacional.puntuar(respuestas);
  const top = rutas.slice(0, 3);
  const principal = top[0] && testVocacional.rutas.get(top[0].id);
  const aviso = !principal ? 'Puedes explorar las familias o volver a responder cuando algún escenario te interese.'
    : mixto ? 'Perfil mixto. Las tres afinidades son cercanas. Explora las alternativas para comparar sus proyectos.'
    : top[1]?.puesto === 1 ? 'Las dos primeras rutas comparten la mayor afinidad.' : '';
  const cuerpo = document.getElementById('testCuerpo');
  cuerpo.innerHTML =
    `<h2 id="testTitulo" tabindex="-1">${principal ? 'Tus rutas con mayor afinidad' : 'Aún no hay una recomendación'}</h2>` +
    (aviso ? `<p class="test-aviso">${aviso}</p>` : '') +
    (principal && respondidas < 3 ? '<p class="test-aviso">Pocas respuestas con una preferencia concreta. La orientación es provisional.</p>' : '') +
    `<div class="test-top">${top.map(({ id, afinidad, puesto, razones, ejemplo }, k) => {
      const rm = testVocacional.rutas.get(id);
      const intereses = razones.map((razon) => testVocacional.dimensiones[razon]).join(' y ');
      const pct = Math.round(afinidad);
      return `<a class="test-cargo${puesto === 1 ? ' primero' : ''}" href="${enlaceRuta(rm)}" style="--acento:${rm.color}">` +
        `<span class="puesto">${puesto}</span>` +
        `<div class="escenario">${robotDe(rm, 0.35, true)}</div>` +
        `<div class="test-info"><h3>${escapar(rm.titulo)}</h3>` +
        (intereses ? `<p>Coincide con tu interés por ${escapar(intereses)}.</p>` : '') +
        (k === 0 && ejemplo ? `<p>Una de tus elecciones fue <q>${escapar(ejemplo)}</q></p>` : '') +
        `<div class="afinidad" aria-hidden="true"><i style="width:${pct}%"></i></div><span class="pct-test">${pct}/100 de afinidad</span></div>` +
        '<span class="ver">Ver la ruta</span>' +
      '</a>';
    }).join('')}</div>` +
    '<p class="test-aviso test-alcance">Test orientativo. Sus puntuaciones expresan afinidad con tus respuestas. El test carece de validación psicométrica.</p>';
  cuerpo.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => document.getElementById('test').close()));
  cuerpo.closest('dialog').scrollTop = 0;
  cuerpo.querySelector('#testTitulo').focus();
}

function abrirTest() {
  if (!testVocacional) return;
  respuestas = [];
  document.getElementById('test').showModal();
  pintarPregunta();
}

async function prepararTest(rutas) {
  const boton = document.getElementById('abrirTest');
  try {
    const [contenido, { crearPuntuador }] = await Promise.all([
      texto('data/career-quiz.json'),
      import('./career-quiz.mjs'),
    ]);
    const config = JSON.parse(contenido);
    const perfiles = Object.keys(config.perfiles);
    if (perfiles.length !== rutas.size || perfiles.some((id) => !rutas.has(id))) {
      throw new Error('Los perfiles del test deben coincidir con las rutas del árbol.');
    }
    testVocacional = { ...config, rutas, puntuar: crearPuntuador(config) };
    boton.disabled = false;
  } catch (error) {
    console.error(error);
    boton.title = 'El test vocacional no está disponible en este momento.';
  }
}

{
  const d = document.getElementById('test');
  document.getElementById('abrirTest')?.addEventListener('click', abrirTest);
  d?.querySelector('.test-cerrar').addEventListener('click', () => d.close());
  d?.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}

async function iniciar() {
  try {
    const catalogo = texto('data/exercises.json').then(JSON.parse).catch((e) => {
      console.error(e);
      return {};
    });
    const [indice, ejercicios] = await Promise.all([texto('roadmaps/hierarchy.json'), catalogo, Comun.clasificacion]);
    EJERCICIOS = ejercicios;
    const jerarquia = JSON.parse(indice);
    const leidos = await Promise.all(idsDeRutas(jerarquia).map(async (id) => {
      try { return leerRoadmap(await texto(`roadmaps/${id}.md`), id); } catch (e) { console.error(e); return null; }
    }));
    ROADMAPS = leidos.filter(Boolean);
    const rutas = new Map(ROADMAPS.map((rm) => [rm.id, rm]));
    vincularJerarquia(jerarquia, rutas);
    const principales = new Map(principalesDeRutas(jerarquia).map((id) => [id, rutas.get(id)]).filter(([, rm]) => rm));
    document.getElementById('arbolRutas').appendChild(pintarFamilias(jerarquia, rutas));
    prepararTest(principales);
    await Comun.imagenes;
    anotarMaterial();
    if (location.hash.startsWith('#ruta/')) navegar();
  } catch (e) {
    console.error(e);
    document.getElementById('rutas').hidden = true;
  }
}

document.addEventListener('material:listo', () => {
  anotarMaterial();
  if (temaAbierto) abrirTema(temaAbierto);
});
window.addEventListener('hashchange', navegar);
document.addEventListener('click', (e) => { if (e.target.closest('[data-cerrar]')) cerrarTema(); });
document.addEventListener('keydown', (e) => {
  const cajon = document.getElementById('cajon');
  if (!cajon?.classList.contains('abierto')) return;
  if (e.key === 'Escape') { cerrarTema(); return; }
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
window.addEventListener('storage', (e) => {
  if (!e.key?.startsWith('aperture:avance:')) return;
  const rm = ROADMAPS.find((r) => claveAvance(r) === e.key);
  if (rm) actualizarAvance(rm);
});

iniciar();
})();
