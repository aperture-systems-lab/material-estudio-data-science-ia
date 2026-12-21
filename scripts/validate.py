import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
TIPOS = {'Curso', 'Video', 'Libro', 'Repo', 'Sitio', 'Paper'}
OMITIR = {'tabla de contenidos', 'cómo contribuir'}
RE_RECURSO = re.compile(r'^- \[(.+?)\]\((https?://[^)\s]+)\)(.*)$')
CAMPOS = {'autor', 'serie', 'sesion', 'duracion', 'solucion', 'partes'}


def slug(titulo):
    return re.sub(r'[^\w _-]', '', titulo.strip().lower()).replace(' ', '-')


def items_markdown(lineas):
    items = []
    for linea in lineas:
        if recurso := RE_RECURSO.fullmatch(linea):
            items.append((*recurso.groups(), []))
        elif linea.startswith('  - ') and (parte := RE_RECURSO.fullmatch(linea[2:])):
            if not items:
                raise ValueError(f'Parte sin recurso principal: {parte[2]}')
            items[-1][3].append(parte.groups())
    return items


def secciones(md):
    actual = None
    en_codigo = False
    for linea in md.splitlines():
        if linea.startswith('```'):
            en_codigo = not en_codigo
        if en_codigo:
            continue
        if linea.startswith('## '):
            if actual is not None:
                actual['items'] = items_markdown(actual.pop('lineas'))
                yield actual
            titulo = linea[3:].strip()
            actual = None if titulo.lower() in OMITIR else {'titulo': titulo, 'lineas': []}
        elif actual is not None:
            actual['lineas'].append(linea)
    if actual is not None:
        actual['items'] = items_markdown(actual.pop('lineas'))
        yield actual


def leer_datos(raiz):
    datos = json.loads((raiz / 'data/resources.json').read_text(encoding='utf-8'))
    for url, ficha in datos.items():
        if isinstance(ficha, str):
            if not isinstance(datos.get(ficha), dict):
                raise ValueError(f'{url}: el alias debe apuntar a una ficha')
        elif not isinstance(ficha, dict) or ficha.keys() - CAMPOS:
            raise ValueError(f'{url}: campos desconocidos en resources.json')
    return datos


def clave_recurso(datos, url):
    ficha = datos.get(url)
    return ficha if isinstance(ficha, str) else url


def ficha_de(datos, url):
    ficha = datos.get(clave_recurso(datos, url))
    if ficha is None:
        ficha = next((f['partes'][url] for f in datos.values() if isinstance(f, dict) and url in f.get('partes', {})), {})
    return ficha


def verificar(raiz):
    leer_datos(raiz)
    errores, secciones_validas, recursos = [], set(), 0

    def verificar_item(titulo, url, etiquetas):
        marcas = set(re.findall(r'`([^`]+)`', etiquetas))
        if len(marcas & TIPOS) != 1 or not (marcas - TIPOS):
            errores.append(f'Pon un tipo y un idioma: {titulo} ({url})')

    for seccion in secciones((raiz / 'README.md').read_text(encoding='utf-8')):
        secciones_validas.add(slug(seccion['titulo']))
        for titulo, url, tags, partes in seccion['items']:
            verificar_item(titulo, url, tags)
            recursos += 1
            for parte in partes:
                verificar_item(*parte)

    for archivo in (raiz / 'roadmaps').glob('*.md'):
        for linea in archivo.read_text(encoding='utf-8').splitlines():
            if linea[:1].isspace() and (recurso := RE_RECURSO.fullmatch(linea.strip())):
                verificar_item(*recurso.groups())
            elif linea.startswith('- '):
                for ancla in re.findall(r'`#([^`]+)`', linea):
                    if ancla not in secciones_validas:
                        errores.append(f'{archivo.name}: sección inexistente #{ancla}')

    if errores:
        raise ValueError('\n'.join(errores))
    return recursos, len(secciones_validas)


if __name__ == '__main__':
    try:
        recursos, tematicas = verificar(RAIZ)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
    print(f'{recursos} recursos y {tematicas} temáticas verificadas')
