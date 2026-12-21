"""Descarga las imágenes de portada y las guarda como WebP pequeñas dentro del sitio.

Uso: python scripts/optimize_images.py _site

Escribe las imágenes en <sitio>/assets/img/ y el mapa «imagen original -> copia local»
en <sitio>/data/images-local.json, que la web usa antes de pedir la imagen original.
"""

import hashlib
import io
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.request import Request, urlopen

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
LADO_MAX = 640
CALIDAD = 72

RE_ITEM = re.compile(r"^\s*- \[.+?\]\((https?://\S+?)\)", re.M)
RE_IMAGEN = re.compile(r"<!--\s*imagen:\s*(\S+?)\s*-->", re.I)
RE_YT = re.compile(r"(?:youtu\.be/|youtube\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/))([\w-]{11})")
RE_GH = re.compile(r"^https?://github\.com/([^/]+)/([^/?#]+)")
CABECERAS = {"User-Agent": "Mozilla/5.0 (compatible; material-estudio-bot/1.0)"}


def leer_json(ruta):
    return json.loads(ruta.read_text(encoding="utf-8")) if ruta.exists() else {}


def origenes():
    """Todas las imágenes que la web puede pedir, igual que imagenDe() en assets/common.js."""
    fuentes = set()
    for archivo in [RAIZ / "README.md", *sorted((RAIZ / "roadmaps").glob("*.md"))]:
        texto = archivo.read_text(encoding="utf-8")
        fuentes.update(RE_IMAGEN.findall(texto))
        for url in RE_ITEM.findall(texto):
            if yt := RE_YT.search(url):
                fuentes.add(f"https://i.ytimg.com/vi/{yt.group(1)}/maxresdefault.jpg")
            elif gh := RE_GH.match(url):
                fuentes.add(f"https://opengraph.githubassets.com/1/{gh.group(1)}/{gh.group(2)}")
    for mapa in ("images.json", "youtube-thumbnails.json"):
        fuentes.update(v for v in leer_json(RAIZ / "data" / mapa).values() if isinstance(v, str))
    return sorted(u for u in fuentes if u.startswith("http"))


def descargar(url):
    with urlopen(Request(url, headers=CABECERAS), timeout=20) as r:
        return r.read(15_000_000)


def abrir(url):
    intentos = [url]
    if "/maxresdefault." in url:
        intentos.append(url.replace("/maxresdefault.", "/hqdefault."))
    for intento in intentos:
        try:
            img = Image.open(io.BytesIO(descargar(intento)))
            img.load()
            if img.width > 120:
                return img
        except Exception:
            pass
    return None


def optimizar(url, carpeta):
    img = abrir(url)
    if img is None:
        print(f"  x {url}", file=sys.stderr)
        return url, None
    img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
    img.thumbnail((LADO_MAX, LADO_MAX), Image.LANCZOS)
    nombre = hashlib.sha1(url.encode()).hexdigest()[:16] + ".webp"
    img.save(carpeta / nombre, "WEBP", quality=CALIDAD, method=6)
    return url, f"assets/img/{nombre}"


def main():
    sitio = Path(sys.argv[1] if len(sys.argv) > 1 else RAIZ)
    carpeta = sitio / "assets" / "img"
    carpeta.mkdir(parents=True, exist_ok=True)
    urls = origenes()
    print(f"{len(urls)} imágenes por optimizar")
    with ThreadPoolExecutor(max_workers=8) as ex:
        locales = {u: local for u, local in ex.map(lambda u: optimizar(u, carpeta), urls) if local}
    (sitio / "data").mkdir(exist_ok=True)
    (sitio / "data" / "images-local.json").write_text(
        json.dumps(locales, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    peso = sum(f.stat().st_size for f in carpeta.glob("*.webp")) / 1024
    print(f"OK · {len(locales)} imágenes WebP, {peso:.0f} KB en total")


if __name__ == "__main__":
    main()
