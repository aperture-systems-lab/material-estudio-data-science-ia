// Lo que comparten el material (app.js) y las rutas (roadmaps.js): markdown mínimo, etiquetas,
// descargas e imágenes de los recursos. Las imágenes se piden una sola vez para las dos partes.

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

  // Lo que va entre `comillas` al final de un recurso: su tipo y sus idiomas.
  const tags = (s) => [...s.matchAll(/`([^`]+)`/g)].map((x) => x[1].trim());
  const tipoEIdiomas = (s) => {
    const t = tags(s);
    return { tipo: t.find((x) => x in TIPOS) || '', idiomas: t.filter((x) => !(x in TIPOS)) };
  };

  const etiquetas = (r) =>
    (r.tipo ? `<span class="etiqueta" style="--c:${TIPOS[r.tipo]}">${escapar(r.tipo)}</span>` : '') +
    r.idiomas.map((i) => `<span class="etiqueta idioma">${escapar(i)}</span>`).join('');

  async function texto(url) {
    const r = await fetch(url, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${url}: ${r.status}`);
    return r.text();
  }
  const json = (url) => fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));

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

  return { REPO, TIPOS, escapar, enLinea, plano, dominio, tags, tipoEIdiomas, etiquetas, texto, IMAGENES, imagenes, imagenDe, foto };
})();
