"""Mete en index.html una versión estática del material (secciones y enlaces del README).

Sirve para buscadores y lectores sin JavaScript: assets/app.js reemplaza todo
#contenido al cargar, así que con JS no se ve. Se corre en el workflow antes de
publicar; no hace falta correrlo a mano.

Uso: python scripts/estatico.py [index.html] [README.md]
"""
import html
import re
import sys
import unicodedata
from pathlib import Path

INICIO, FIN = '<!-- material:inicio -->', '<!-- material:fin -->'
OMITIR = {'tabla de contenidos', 'cómo contribuir'}
ENLACE = re.compile(r'\[([^\]]+)\]\(([^)\s]+)\)')


def limpiar(texto):
    return re.sub(r'[*_`]', '', texto).strip()


def slug(titulo):
    return re.sub(r'[^\w _-]', '', titulo.strip().lower()).replace(' ', '-')


def secciones(md):
    actual = None
    for linea in md.splitlines():
        if linea.startswith('## '):
            titulo = limpiar(linea[3:])
            actual = None if titulo.lower() in OMITIR else {'titulo': titulo, 'items': [], 'mas': None}
            if actual:
                yield actual
        elif actual and linea.startswith('- '):
            m = ENLACE.search(linea)
            if m:
                actual['items'].append((limpiar(m.group(1)), m.group(2)))
        elif actual and linea.startswith('[Ver más'):
            m = ENLACE.search(linea)
            if m:
                actual['mas'] = m.group(2)


def armar(md):
    e = lambda s: html.escape(s, quote=True)
    partes = ['<div class="estatico">']
    for s in list(secciones(md)):
        id_seccion = slug(s['titulo'])
        id_anterior = ''.join(c for c in unicodedata.normalize('NFD', id_seccion) if not unicodedata.combining(c))
        ancla = f'<span id="{e(id_anterior)}"></span>' if id_anterior != id_seccion else ''
        partes.append(f'<section>{ancla}<h2 id="{e(id_seccion)}">{e(s["titulo"])}</h2><ul>')
        partes += [f'<li><a href="{e(u)}">{e(t)}</a></li>' for t, u in s['items']]
        partes.append('</ul>')
        if s['mas']:
            partes.append(f'<p><a href="{e(s["mas"])}">Ver más material</a></p>')
        partes.append('</section>')
    partes.append('</div>')
    return '\n'.join(partes)


def main():
    index = Path(sys.argv[1] if len(sys.argv) > 1 else 'index.html')
    readme = Path(sys.argv[2] if len(sys.argv) > 2 else 'README.md')
    pagina = index.read_text(encoding='utf-8')
    if INICIO not in pagina or FIN not in pagina:
        sys.exit(f'{index}: faltan las marcas {INICIO} {FIN}')
    antes, resto = pagina.split(INICIO, 1)
    _, despues = resto.split(FIN, 1)
    bloque = armar(readme.read_text(encoding='utf-8'))
    index.write_text(f'{antes}{INICIO}\n{bloque}\n{FIN}{despues}', encoding='utf-8', newline='\n')
    print(f'{index}: {bloque.count("<section>")} secciones, {bloque.count("<li>")} enlaces')


if __name__ == '__main__':
    main()
