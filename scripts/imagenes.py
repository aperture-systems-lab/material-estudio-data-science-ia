"""Busca la imagen de portada (og:image) de cada enlace del README, de material-adicional y de roadmaps.

Escribe imagenes.json con {url: imagen}. La web lo usa para poner una foto a cada recurso.
Los videos de YouTube y los repos de GitHub no hace falta buscarlos: la web arma su imagen sola.
Los canales y playlists de YouTube reciben la miniatura de un video (ver miniatura_youtube).
Como desde GitHub Actions YouTube suele no responder, sus miniaturas se guardan fijas en
assets/miniaturas-youtube.json: aquí solo se buscan las que todavía no están en ese archivo.
Al agregar un canal o playlist nuevo, corre este script en local para que quede guardada.

Uso:  python scripts/imagenes.py
Solo usa la biblioteca estándar, así corre igual en local y en GitHub Actions.
"""

import json
import re
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from pathlib import Path
from urllib.parse import quote_plus, urljoin
from urllib.request import Request, urlopen

RAIZ = Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "imagenes.json"
MINIATURAS = RAIZ / "assets" / "miniaturas-youtube.json"

RE_ITEM = re.compile(r"^\s*- \[(.+?)\]\((https?://\S+?)\)", re.M)
RE_META = re.compile(r"<meta\b[^>]*>", re.I)
RE_ATRIB = re.compile(r'([\w:-]+)\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)')
CLAVES = ("og:image:secure_url", "og:image", "twitter:image", "twitter:image:src")

RE_YT_LISTA = re.compile(r"^https?://(www\.)?youtube\.com/(@[^/?#]+|channel/|c/|user/|playlist\?)")
RE_VIDEO_ID = re.compile(r'"videoId":"([\w-]{11})"')
# YouTube limita varias peticiones seguidas: a YouTube se le pregunta de una en una.
TURNO_YOUTUBE = threading.Lock()

SALTAR = re.compile(r"^https?://(www\.)?(youtu\.be/|youtube\.com/(watch|embed|shorts)|github\.com/[^/]+/[^/?#]+)")

CABECERAS = {
    "User-Agent": "Mozilla/5.0 (compatible; material-estudio-bot/1.0)",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "es,en;q=0.8",
}


def enlaces():
    archivos = [
        RAIZ / "README.md",
        *sorted((RAIZ / "material-adicional").glob("*.md")),
        *sorted((RAIZ / "roadmaps").glob("*.md")),
    ]
    vistos = {}
    for a in archivos:
        for titulo, url in RE_ITEM.findall(a.read_text(encoding="utf-8")):
            if url not in vistos and "." in url.split("/")[2]:  # descarta la plantilla https://enlace
                vistos[url] = titulo
    return vistos


def descargar(url):
    with urlopen(Request(url, headers=CABECERAS), timeout=12) as r:
        return r.read(-1 if "youtube.com" in url else 600_000).decode(r.headers.get_content_charset() or "utf-8", "ignore"), r.geturl()


def pagina(url):
    # Un reintento tras una pausa corta, por si el sitio limitó la velocidad.
    for _ in range(2):
        try:
            return descargar(url)
        except Exception as e:  # noqa: BLE001 un enlace caído no debe romper la publicación
            error = e
            time.sleep(2)
    print(f"  ✗ {url}  ({type(error).__name__})", file=sys.stderr)
    return None, None


def miniatura_youtube(url, titulo):
    """Canales y playlists no tienen miniatura propia: se usa la de un video.
    En una playlist, el primero. En un canal, el primer resultado de buscar en YouTube el nombre
    del recurso (p. ej. «MoureDev — Curso de Python desde cero»), porque el último video del canal
    suele no tener que ver con el curso."""
    if "/playlist" not in url:
        url = "https://www.youtube.com/results?search_query=" + quote_plus(titulo.replace("—", " "))
    with TURNO_YOUTUBE:
        html, _ = pagina(url)
        time.sleep(1)
    m = html and RE_VIDEO_ID.search(html)
    if not m:
        return None
    # La web prueba la versión en alta y, si no existe, la normal.
    return f"https://i.ytimg.com/vi/{m.group(1)}/maxresdefault.jpg"


def imagen(url, titulo):
    return miniatura_youtube(url, titulo) if RE_YT_LISTA.match(url) else og_image(url)


def og_image(url):
    html, final = pagina(url)
    if html is None:
        return None
    encontrados = {}
    for meta in RE_META.findall(html):
        atrib = {k.lower(): v.strip("\"'") for k, v in RE_ATRIB.findall(meta)}
        clave = (atrib.get("property") or atrib.get("name") or "").lower()
        if clave in CLAVES and atrib.get("content"):
            encontrados.setdefault(clave, unescape(atrib["content"]).strip())
    for clave in CLAVES:
        if encontrados.get(clave):
            return urljoin(final, encontrados[clave])
    return None


def main():
    todos = enlaces()
    fijas = json.loads(MINIATURAS.read_text(encoding="utf-8")) if MINIATURAS.exists() else {}
    buscar = [u for u in todos if not SALTAR.match(u) and u not in fijas]
    print(f"{len(todos)} enlaces, {len(buscar)} por revisar")
    with ThreadPoolExecutor(max_workers=4) as ex:
        resultados = dict(zip(buscar, ex.map(imagen, buscar, [todos[u] for u in buscar])))
    imagenes = {u: img for u, img in resultados.items() if img}
    SALIDA.write_text(json.dumps(imagenes, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"OK · {len(imagenes)} imágenes en {SALIDA.name}")

    # Guarda las miniaturas de YouTube nuevas para no depender de YouTube en la próxima publicación.
    nuevas = {u: img for u, img in imagenes.items() if RE_YT_LISTA.match(u)}
    if nuevas:
        MINIATURAS.write_text(json.dumps({**fijas, **nuevas}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"  + {len(nuevas)} miniaturas de YouTube en {MINIATURAS.name}")


if __name__ == "__main__":
    main()
