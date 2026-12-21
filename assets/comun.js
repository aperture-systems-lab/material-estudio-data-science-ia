// Lo que comparten el material (app.js) y las rutas (roadmaps.js): markdown mínimo, etiquetas,
// descargas e imágenes de los recursos. Las imágenes se piden una sola vez para las dos partes.

const Comun = (() => {
  const REPO = 'https://github.com/aperture-systems-lab/material-estudio-data-science-ia';
  const TIPOS = { Curso: '#33c9d6', Video: '#ff5a61', Libro: '#f5b94d', Repo: '#c79bff', Sitio: '#5fb0ff', Paper: '#4fd6a0', Charla: '#33c9d6' };
  const ATRIBUTOS = {
    uso: { formacion: 'Formación', practica: 'Práctica', consulta: 'Consulta', datos: 'Datos' },
    nivel: { principiante: 'Principiante', intermedio: 'Intermedio', avanzado: 'Avanzado' },
    acceso: { gratuito: 'Gratuito', parcial: 'Parcialmente gratuito', pago: 'De pago' },
    prioridad: { esencial: 'Esencial', complementario: 'Complementario' },
  };
  const NIVELES = Object.keys(ATRIBUTOS.nivel);
  const FILTROS = { tipo: 'Tipo', idioma: 'Idioma', nivel: 'Nivel', acceso: 'Acceso', prioridad: 'Prioridad', uso: 'Uso' };

  const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const enLinea = (md) => escapar(md)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

  const plano = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  const dominio = (url) => {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
  };

  // Lo que va entre `comillas` al final de un recurso: su tipo y sus idiomas.
  const tags = (s) => [...s.matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
  const tipoEIdiomas = (s) => {
    const t = tags(s);
    return { tipo: t.find((x) => x in TIPOS) || '', idiomas: t.filter((x) => !(x in TIPOS)) };
  };

  const esCharla = (r) => r.tipo === 'Charla' || /^Charla\s*:/i.test(r.titulo);

  const etiquetas = (r) =>
    (esCharla(r) ? '<span class="etiqueta etiqueta-charla" style="--c:var(--cian)">Charla</span>' : '') +
    (r.tipo && r.tipo !== 'Charla' ? `<span class="etiqueta" style="--c:${TIPOS[r.tipo]}">${escapar(r.tipo)}</span>` : '') +
    (r.procedencia === 'semillero' ? '<span class="etiqueta etiqueta-semillero">Semillero</span>' : '') +
    r.idiomas.map((i) => `<span class="etiqueta idioma">${escapar(i)}</span>`).join('');

  const serieRecurso = (r) => r.serie ? [r.serie, `Clase ${r.sesion}`, r.duracion].filter(Boolean).join(' · ') : '';

  const nombreAtributo = (clave, valor) => ATRIBUTOS[clave]?.[valor] || valor;
  const atributos = (r) => Object.keys(ATRIBUTOS).flatMap((clave) => {
    const nombre = ATRIBUTOS[clave][r[clave]];
    return nombre ? [`<span>${nombre}</span>`] : [];
  }).join('');

  const valoresDe = (r, clave) => {
    if (clave === 'idioma') return r.idiomas;
    if (clave === 'tipo' && esCharla(r) && r.tipo !== 'Charla') return [r.tipo, 'Charla'];
    return r[clave] ? [r[clave]] : [];
  };

  function controlesRecursos(cont, recursos, actualizar, alRestablecer) {
    const opciones = cont.appendChild(document.createElement('div'));
    opciones.className = 'opciones-filtros';
    const campos = Object.entries(FILTROS).map(([clave, nombre]) => {
      const etiqueta = document.createElement('label');
      etiqueta.textContent = nombre;
      const campo = etiqueta.appendChild(document.createElement('select'));
      campo.setAttribute('aria-label', nombre);
      campo.add(new Option('Todos', ''));
      const valores = new Set(recursos.flatMap((r) => valoresDe(r, clave)));
      const orden = Object.keys(ATRIBUTOS[clave] || (clave === 'tipo' ? TIPOS : {}));
      for (const valor of (orden.length ? orden.filter((v) => valores.has(v)) : [...valores].sort())) {
        campo.add(new Option(nombreAtributo(clave, valor), valor));
      }
      campo.disabled = !valores.size;
      opciones.appendChild(etiqueta);
      campo.addEventListener('change', actualizar);
      return [clave, campo];
    });
    const acciones = cont.appendChild(document.createElement('div'));
    acciones.className = 'acciones-filtros';
    const total = acciones.appendChild(document.createElement('span'));
    total.setAttribute('role', 'status');
    const boton = acciones.appendChild(document.createElement('button'));
    boton.type = 'button';
    boton.textContent = 'Restablecer';
    boton.addEventListener('click', () => {
      for (const [, campo] of campos) campo.value = '';
      alRestablecer?.();
      actualizar();
    });
    const activo = () => campos.some(([, campo]) => campo.value);
    return {
      activo,
      coincide: (r) => campos.every(([clave, campo]) => !campo.value || valoresDe(r, clave).includes(campo.value)),
      mostrar: (n, busqueda = false, visibles = n) => {
        total.textContent = visibles < n ? `${visibles} de ${n} recursos` : `${n} ${n === 1 ? 'recurso' : 'recursos'}`;
        boton.disabled = !busqueda && !activo();
      },
    };
  }

  async function texto(url) {
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    return r.text();
  }
  const json = (url) => fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  let CLASIFICACION = {};
  const clasificacion = json('assets/recursos.json').then((datos) => {
    CLASIFICACION = Object.assign(datos, ...Object.values(datos).map((ficha) => ficha.partes));
  });

  const claveRecurso = (url) => typeof CLASIFICACION[url] === 'string' ? CLASIFICACION[url] : url;
  function clasificar(r) {
    const { partes, ...atributos } = CLASIFICACION[claveRecurso(r.url)] || {};
    return Object.assign(r, atributos);
  }
  const nivelDe = (r) => NIVELES.includes(r.nivel) ? NIVELES.indexOf(r.nivel) : NIVELES.length;
  const ordenarRecursos = (recursos) => [...recursos].sort((a, b) =>
    nivelDe(a) - nivelDe(b) || Number(b.prioridad === 'esencial') - Number(a.prioridad === 'esencial'));

  // Portadas encontradas por scripts/imagenes.py, más las fijas de canales y playlists de
  // YouTube (desde GitHub Actions YouTube no responde).
  const IMAGENES = {};
  const imagenes = Promise.all([json('imagenes.json'), json('assets/miniaturas-youtube.json')])
    .then((partes) => Object.assign(IMAGENES, ...partes));

  const idYoutube = (url) =>
    (url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/) || [])[1] || '';

  function imagenDe(r) {
    if (r.imagen || IMAGENES[r.url]) return r.imagen || IMAGENES[r.url];
    const yt = idYoutube(r.url);
    if (yt) return `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`;
    const gh = r.url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/);
    return gh ? `https://opengraph.githubassets.com/1/${gh[1]}/${gh[2]}` : '';
  }

  // Un <div class="clase"> con la imagen. YouTube no siempre tiene la miniatura en alta (devuelve
  // una de 120x90): se prueba la normal y, si tampoco carga, queda lo que dé `reemplazo()`.
  function foto(src, clase, reemplazo) {
    const div = document.createElement('div');
    div.className = clase;
    const img = Object.assign(document.createElement('img'), { src, alt: '', loading: 'lazy', referrerPolicy: 'no-referrer' });
    const fallo = () => {
      if (img.src.includes('/maxresdefault.')) img.src = img.src.replace('/maxresdefault.', '/hqdefault.');
      else div.replaceWith(reemplazo());
    };
    img.onerror = fallo;
    img.onload = () => { if (img.naturalWidth <= 120) fallo(); };
    div.appendChild(img);
    return div;
  }

  return { REPO, TIPOS, ATRIBUTOS, escapar, enLinea, plano, dominio, tags, tipoEIdiomas, etiquetas, texto, IMAGENES, imagenes, imagenDe, foto,
    atributos, esCharla, serieRecurso, clasificacion, clasificar, claveRecurso, ordenarRecursos, controlesRecursos };
})();
