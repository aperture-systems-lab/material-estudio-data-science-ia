const Comun = (() => {
  const REPO = 'https://github.com/aperture-systems-lab/material-estudio-data-science-ia';
  const TIPOS = { Curso: '#33c9d6', Video: '#ff5a61', Libro: '#f5b94d', Repo: '#c79bff', Sitio: '#5fb0ff', Paper: '#4fd6a0' };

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

  const tags = (s) => [...s.matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
  const tipoEIdiomas = (s) => {
    const t = tags(s);
    return { tipo: t.find((x) => x in TIPOS) || '', idiomas: t.filter((x) => !(x in TIPOS)) };
  };

  const etiquetas = (r) =>
    (r.tipo ? `<span class="etiqueta" style="--c:${TIPOS[r.tipo]}">${escapar(r.tipo)}</span>` : '') +
    r.idiomas.map((i) => `<span class="etiqueta idioma">${escapar(i)}</span>`).join('');

  const serieRecurso = (r) => r.serie ? [r.serie, `Clase ${r.sesion}`, r.duracion].filter(Boolean).join(', ') : '';

  const tipoFiltro = (r) => (r.tipo ? [r.tipo] : []);
  function controlesRecursos(cont, recursos, actualizar) {
    const presentes = new Set(recursos.flatMap(tipoFiltro));
    let elegido = '';
    const pastillas = ['', ...Object.keys(TIPOS).filter((t) => presentes.has(t))].map((tipo) => {
      const b = cont.appendChild(document.createElement('button'));
      b.type = 'button';
      b.className = 'pastilla-filtro';
      b.textContent = tipo || 'Todos';
      if (tipo) b.style.setProperty('--c', TIPOS[tipo]);
      b.setAttribute('aria-pressed', String(!tipo));
      b.addEventListener('click', () => {
        elegido = tipo;
        for (const p of pastillas) p.setAttribute('aria-pressed', String(p === b));
        actualizar();
      });
      return b;
    });
    return {
      activo: () => Boolean(elegido),
      coincide: (r) => !elegido || tipoFiltro(r).includes(elegido),
    };
  }

  async function texto(url) {
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    return r.text();
  }
  const json = (url) => fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));

  let CLASIFICACION = {};
  const clasificacion = json('data/resources.json').then((datos) => {
    CLASIFICACION = Object.assign(datos, ...Object.values(datos).map((ficha) => ficha.partes));
  });

  const claveRecurso = (url) => typeof CLASIFICACION[url] === 'string' ? CLASIFICACION[url] : url;
  function clasificar(r) {
    const { partes, ...atributos } = CLASIFICACION[claveRecurso(r.url)] || {};
    return Object.assign(r, atributos);
  }

  const IMAGENES = {};
  const LOCALES = {};
  const imagenes = Promise.all([json('data/images.json'), json('data/youtube-thumbnails.json'), json('data/images-local.json')])
    .then(([og, youtube, locales]) => { Object.assign(IMAGENES, og, youtube); Object.assign(LOCALES, locales); });

  const idYoutube = (url) =>
    (url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/) || [])[1] || '';

  function imagenDe(r) {
    if (r.imagen || IMAGENES[r.url]) return r.imagen || IMAGENES[r.url];
    const yt = idYoutube(r.url);
    if (yt) return `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`;
    const gh = r.url.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/);
    return gh ? `https://opengraph.githubassets.com/1/${gh[1]}/${gh[2]}` : '';
  }

  function foto(src, clase, reemplazo) {
    const div = document.createElement('div');
    div.className = clase;
    const local = LOCALES[src];
    const img = Object.assign(document.createElement('img'), {
      src: local || src, alt: '', loading: 'lazy', decoding: 'async', referrerPolicy: 'no-referrer',
    });
    const fallo = () => {
      if (local && img.getAttribute('src') === local) img.src = src;
      else if (img.src.includes('/maxresdefault.')) img.src = img.src.replace('/maxresdefault.', '/hqdefault.');
      else div.replaceWith(reemplazo());
    };
    img.onerror = fallo;
    img.onload = () => { if (img.naturalWidth <= 120) fallo(); };
    div.appendChild(img);
    return div;
  }

  return { REPO, TIPOS, escapar, enLinea, plano, dominio, tags, tipoEIdiomas, etiquetas, texto, IMAGENES, imagenes, imagenDe, foto,
    serieRecurso, clasificacion, clasificar, claveRecurso, controlesRecursos };
})();
