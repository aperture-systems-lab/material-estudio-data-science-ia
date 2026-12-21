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
SALIDA = RAIZ / "data" / "images.json"
MINIATURAS = RAIZ / "data" / "youtube-thumbnails.json"

RE_ITEM = re.compile(r"^\s*- \[(.+?)\]\((https?://\S+?)\)", re.M)
RE_META = re.compile(r"<meta\b[^>]*>", re.I)
RE_ATRIB = re.compile(r'([\w:-]+)\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)')
CLAVES = ("og:image:secure_url", "og:image", "twitter:image", "twitter:image:src")

RE_YT_LISTA = re.compile(r"^https?://(www\.)?youtube\.com/(@[^/?#]+|channel/|c/|user/|playlist\?)")
RE_VIDEO_ID = re.compile(r'"videoId":"([\w-]{11})"')
TURNO_YOUTUBE = threading.Lock()

SALTAR = re.compile(r"^https?://(www\.)?(youtu\.be/|youtube\.com/(watch|embed|shorts)|github\.com/[^/]+/[^/?#]+)")

CABECERAS = {
    "User-Agent": "Mozilla/5.0 (compatible; material-estudio-bot/1.0)",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "es,en;q=0.8",
}


def enlaces():
    vistos = {}
    for archivo in [RAIZ / "README.md", *sorted((RAIZ / "roadmaps").glob("*.md"))]:
        for titulo, url in RE_ITEM.findall(archivo.read_text(encoding="utf-8")):
            if url not in vistos and "." in url.split("/")[2]:
                vistos[url] = titulo
    return vistos


def descargar(url):
    with urlopen(Request(url, headers=CABECERAS), timeout=12) as r:
        return r.read(-1 if "youtube.com" in url else 600_000).decode(r.headers.get_content_charset() or "utf-8", "ignore"), r.geturl()


def pagina(url):
    for _ in range(2):
        try:
            return descargar(url)
        except Exception as e:
            error = e
            time.sleep(2)
    print(f"  ✗ {url}  ({type(error).__name__})", file=sys.stderr)
    return None, None


def miniatura_youtube(url, titulo):
    if "/playlist" not in url:
        url = "https://www.youtube.com/results?search_query=" + quote_plus(titulo.replace("—", " "))
    with TURNO_YOUTUBE:
        html, _ = pagina(url)
        time.sleep(1)
    m = html and RE_VIDEO_ID.search(html)
    return f"https://i.ytimg.com/vi/{m.group(1)}/maxresdefault.jpg" if m else None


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


def imagen(url, titulo):
    return miniatura_youtube(url, titulo) if RE_YT_LISTA.match(url) else og_image(url)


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

    nuevas = {u: img for u, img in imagenes.items() if RE_YT_LISTA.match(u)}
    if nuevas:
        MINIATURAS.write_text(json.dumps({**fijas, **nuevas}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"  + {len(nuevas)} miniaturas de YouTube en {MINIATURAS.name}")


if __name__ == "__main__":
    main()
