import html
import re
import sys
import unicodedata
from pathlib import Path

from validate import ficha_de, leer_datos, secciones, slug

INICIO, FIN = '<!-- material:inicio -->', '<!-- material:fin -->'


def limpiar(texto):
    return re.sub(r'[*_`]', '', texto).strip()


def armar(md, datos):
    e = lambda s: html.escape(s, quote=True)

    def enlace(titulo, url, tags, ficha):
        valores = re.findall(r'`([^`]+)`', tags)
        if ficha.get('serie'):
            valores += [ficha['serie'], f'Clase {ficha["sesion"]}']
        valores += [ficha[campo] for campo in ('duracion', 'autor') if campo in ficha]
        nombre = limpiar(titulo)
        secundario = ''
        if solucion := ficha.get('solucion'):
            nombre += ' (sin solución)'
            secundario = f' · <a href="{e(solucion)}">Con solución</a>'
        return f'<a href="{e(url)}">{e(nombre)}</a>{secundario} <small>{" · ".join(e(v) for v in valores)}</small>'

    def lista(items):
        salida = ['<ul>']
        for titulo, url, tags, partes in items:
            ficha = ficha_de(datos, url)
            salida.append(f'<li class="ficha-principal">{enlace(titulo, url, tags, ficha)}')
            if partes:
                salida.append('<details><summary>Contenido del recurso</summary><ul>')
                for parte in partes:
                    salida.append(f'<li class="parte-recurso">{enlace(*parte, ficha_de(datos, parte[1]))}</li>')
                salida.append('</ul></details>')
            salida.append('</li>')
        salida.append('</ul>')
        return salida

    partes = ['<div class="estatico">']
    for s in secciones(md):
        id_seccion = slug(s['titulo'])
        id_anterior = ''.join(c for c in unicodedata.normalize('NFD', id_seccion) if not unicodedata.combining(c))
        ancla = f'<span id="{e(id_anterior)}"></span>' if id_anterior != id_seccion else ''
        partes.append(f'<section>{ancla}<h2 id="{e(id_seccion)}">{e(limpiar(s["titulo"]))}</h2>')
        items = s['items']
        partes.extend(lista(items[:3]))
        if len(items) > 3:
            partes.append(f'<details><summary>Ver {len(items) - 3} recursos más</summary>')
            partes.extend(lista(items[3:]))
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
    bloque = armar(readme.read_text(encoding='utf-8'), leer_datos(readme.parent))
    index.write_text(f'{antes}{INICIO}\n{bloque}\n{FIN}{despues}', encoding='utf-8', newline='\n')
    print(f'{index}: {bloque.count("<section>")} secciones, {bloque.count("class=\"ficha-principal\"")} fichas, '
          f'{bloque.count("class=\"parte-recurso\"")} enlaces agrupados')


if __name__ == '__main__':
    main()
