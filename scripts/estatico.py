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

from verificar_recursos import (ATRIBUTOS, clave_recurso, items_adicionales,
                               leer_clasificacion, orden_recurso, secciones, slug)

INICIO, FIN = '<!-- material:inicio -->', '<!-- material:fin -->'


def limpiar(texto):
    return re.sub(r'[*_`]', '', texto).strip()


def armar(md, raiz, datos):
    e = lambda s: html.escape(s, quote=True)

    def enlace(titulo, url, tags, ficha):
        valores = re.findall(r'`([^`]+)`', tags)
        if titulo.lower().startswith('charla:') and 'Charla' not in valores:
            valores.insert(0, 'Charla')
        valores += [opciones[ficha[campo]] for campo, opciones in ATRIBUTOS.items() if campo in ficha]
        if ficha.get('procedencia') == 'semillero':
            valores.append('Semillero')
        if ficha.get('serie'):
            valores += [ficha['serie'], f'Clase {ficha["sesion"]}']
        valores += [ficha[campo] for campo in ('duracion', 'autor') if campo in ficha]
        datos_html = ' · '.join(e(v) for v in valores)
        nombre = limpiar(titulo)
        secundario = ''
        if solucion := ficha.get('solucion'):
            nombre += ' (sin solución)'
            secundario = f' · <a href="{e(solucion)}">Con solución</a>'
        return f'<a href="{e(url)}">{e(nombre)}</a>{secundario} <small>{datos_html}</small>'

    def lista(items):
        html_items = ['<ul>']
        for titulo, url, tags, partes in items:
            ficha = datos.get(clave_recurso(datos, url), {})
            html_items.append(f'<li class="ficha-principal">{enlace(titulo, url, tags, ficha)}')
            if partes:
                html_items.append('<details><summary>Contenido del recurso</summary><ul>')
                for parte in partes:
                    html_items.append(f'<li class="parte-recurso">{enlace(*parte, ficha["partes"][parte[1]])}</li>')
                html_items.append('</ul></details>')
            html_items.append('</li>')
        html_items.append('</ul>')
        return html_items

    partes = ['<div class="estatico">']
    for s in list(secciones(md)):
        id_seccion = slug(s['titulo'])
        id_anterior = ''.join(c for c in unicodedata.normalize('NFD', id_seccion) if not unicodedata.combining(c))
        ancla = f'<span id="{e(id_anterior)}"></span>' if id_anterior != id_seccion else ''
        partes.append(f'<section>{ancla}<h2 id="{e(id_seccion)}">{e(limpiar(s["titulo"]))}</h2>')
        items = s['items']
        if s['mas']:
            items += items_adicionales(raiz, s['mas'])
        items.sort(key=lambda item: orden_recurso(datos, item[1]))
        partes.extend(lista(items[:3]))
        if len(items) > 3:
            partes.append(f'<details><summary>Ver {len(items) - 3} recursos más</summary>')
            partes.extend(lista(items[3:]))
            if s['mas']:
                partes.append(f'<p><a href="{e(s["mas"])}">Abrir el material adicional en Markdown</a></p>')
            partes.append('</details>')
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
    bloque = armar(readme.read_text(encoding='utf-8'), readme.parent, leer_clasificacion(readme.parent))
    index.write_text(f'{antes}{INICIO}\n{bloque}\n{FIN}{despues}', encoding='utf-8', newline='\n')
    fichas = bloque.count('class="ficha-principal"')
    partes = bloque.count('class="parte-recurso"')
    print(f'{index}: {bloque.count("<section>")} secciones, {fichas} fichas, {partes} enlaces agrupados')


if __name__ == '__main__':
    main()
