"""Valida la clasificación compartida y las referencias del material."""

import json
import re
import sys
from pathlib import Path


RAIZ = Path(__file__).resolve().parents[1]
ATRIBUTOS = {
    'nivel': {'principiante': 'Principiante', 'intermedio': 'Intermedio', 'avanzado': 'Avanzado'},
    'acceso': {'gratuito': 'Gratuito', 'parcial': 'Parcialmente gratuito', 'pago': 'De pago'},
    'prioridad': {'esencial': 'Esencial', 'complementario': 'Complementario'},
}
TIPOS = {'Curso', 'Video', 'Libro', 'Repo', 'Sitio', 'Paper', 'Charla'}
OMITIR = {'tabla de contenidos', 'cómo contribuir'}
RE_RECURSO = re.compile(r'^- \[(.+?)\]\((https?://[^)\s]+)\)(.*)$')
RE_REFERENCIA = re.compile(r'^- ref: (https?://\S+)$')
RE_MAS = re.compile(r'^\[Ver más[^\]]*\]\(([^)]+)\)', re.I)
OPCIONALES = {'procedencia', 'autor', 'serie', 'sesion', 'duracion', 'solucion'}


def slug(titulo):
    return re.sub(r'[^\w _-]', '', titulo.strip().lower()).replace(' ', '-')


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
                yield actual
            titulo = linea[3:].strip()
            actual = None if titulo.lower() in OMITIR else {'titulo': titulo, 'items': [], 'mas': None}
        elif actual is not None:
            if recurso := RE_RECURSO.fullmatch(linea):
                actual['items'].append(recurso.groups())
            elif extra := RE_MAS.match(linea):
                actual['mas'] = extra[1]
    if actual is not None:
        yield actual


def sin_claves_repetidas(pares):
    datos = {}
    for clave, valor in pares:
        if clave in datos:
            raise ValueError(f'Clave duplicada en la clasificación: {clave}')
        datos[clave] = valor
    return datos


def leer_clasificacion(raiz):
    datos = json.loads((raiz / 'assets/recursos.json').read_text(encoding='utf-8'),
                       object_pairs_hook=sin_claves_repetidas)
    if not isinstance(datos, dict):
        raise ValueError('recursos.json debe ser un objeto indexado por URL')
    sesiones = set()
    for url, ficha in datos.items():
        if not re.fullmatch(r'https?://\S+', url):
            raise ValueError(f'URL inválida: {url}')
        if isinstance(ficha, str):
            if not isinstance(datos.get(ficha), dict):
                raise ValueError(f'{url}: el alias debe apuntar a una ficha directa')
            continue
        if (not isinstance(ficha, dict) or ficha.keys() - (ATRIBUTOS.keys() | OPCIONALES) or
                any(not isinstance(ficha.get(clave), str) or ficha[clave] not in opciones
                    for clave, opciones in ATRIBUTOS.items())):
            raise ValueError(f'{url}: nivel, acceso o prioridad inválidos')
        for campo in {'autor', 'serie', 'solucion', 'duracion', 'procedencia'} & ficha.keys():
            if not isinstance(ficha[campo], str) or not ficha[campo].strip():
                raise ValueError(f'{url}: {campo} debe ser un texto')
        if 'procedencia' in ficha and ficha['procedencia'] != 'semillero':
            raise ValueError(f'{url}: procedencia desconocida')
        if 'serie' in ficha or 'sesion' in ficha:
            sesion = ficha.get('sesion')
            if 'serie' not in ficha or type(sesion) is not int or sesion < 1:
                raise ValueError(f'{url}: una serie requiere un número de sesión positivo')
            clave = (ficha['serie'], sesion)
            if clave in sesiones:
                raise ValueError(f'{url}: sesión duplicada en {ficha["serie"]}')
            sesiones.add(clave)
        if 'duracion' in ficha and not re.fullmatch(r'\d+:[0-5]\d:[0-5]\d', ficha['duracion']):
            raise ValueError(f'{url}: duración inválida')
        if solucion := ficha.get('solucion'):
            if not re.fullmatch(r'https?://\S+', solucion) or solucion in datos:
                raise ValueError(f'{url}: la solución debe ser un enlace asociado sin ficha propia')
    return datos


def clave_recurso(datos, url):
    ficha = datos.get(url)
    return ficha if isinstance(ficha, str) else url


def orden_recurso(datos, url):
    ficha = datos.get(clave_recurso(datos, url), {})
    niveles = list(ATRIBUTOS['nivel'])
    return (niveles.index(ficha['nivel']) if ficha else len(niveles), ficha.get('prioridad') != 'esencial')


def items_adicionales(raiz, ruta):
    return [m.groups() for linea in (raiz / ruta).read_text(encoding='utf-8').splitlines()
            if (m := RE_RECURSO.fullmatch(linea))]


def verificar(raiz):
    datos = leer_clasificacion(raiz)
    biblioteca, secciones_validas, extras, usados = set(), set(), set(), set()
    errores = []

    def verificar_item(item):
        titulo, url, etiquetas = item
        marcas = set(re.findall(r'`([^`]+)`', etiquetas))
        if url not in datos:
            errores.append(f'Falta clasificar: {titulo} ({url})')
        if len(marcas & TIPOS) != 1 or not (marcas - TIPOS):
            errores.append(f'Revisa tipo e idioma: {titulo} ({url})')
        usados.add(url)
        return clave_recurso(datos, url)

    md = (raiz / 'README.md').read_text(encoding='utf-8')
    for seccion in secciones(md):
        secciones_validas.add(slug(seccion['titulo']))
        items = seccion['items']
        if ruta := seccion['mas']:
            extras.add(ruta)
            items += items_adicionales(raiz, ruta)
        for item in items:
            clave = verificar_item(item)
            if clave in biblioteca:
                errores.append(f'Ficha duplicada en la biblioteca: {clave}')
            biblioteca.add(clave)
        if items != sorted(items, key=lambda item: orden_recurso(datos, item[1])):
            errores.append(f'Revisa la progresión de {seccion["titulo"]}')

    for archivo in (raiz / 'material-adicional').glob('*.md'):
        if archivo.relative_to(raiz).as_posix() not in extras:
            errores.append(f'Archivo sin enlace desde la biblioteca: {archivo.name}')

    referencias = 0
    for archivo in (raiz / 'roadmaps').glob('*.md'):
        if archivo.name == 'README.md':
            continue
        for linea in archivo.read_text(encoding='utf-8').splitlines():
            if linea[:1].isspace() and (recurso := RE_RECURSO.fullmatch(linea.strip())):
                verificar_item(recurso.groups())
                referencias += 1
            elif linea[:1].isspace() and (referencia := RE_REFERENCIA.fullmatch(linea.strip())):
                url = referencia[1]
                if clave_recurso(datos, url) not in biblioteca:
                    errores.append(f'{archivo.name}: recurso compartido inexistente {url}')
                usados.add(url)
                referencias += 1
            elif linea.startswith('- '):
                for ancla in re.findall(r'`#([^`]+)`', linea):
                    if ancla not in secciones_validas:
                        errores.append(f'{archivo.name}: sección inexistente #{ancla}')

    usados.update(clave_recurso(datos, url) for url in list(usados))
    for url in sorted(datos.keys() - usados):
        errores.append(f'Clasificación sin recurso: {url}')
    if errores:
        raise ValueError('\n'.join(errores))
    return len(biblioteca), referencias, len(secciones_validas)


if __name__ == '__main__':
    try:
        biblioteca, referencias, tematicas = verificar(RAIZ)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
    print(f'{biblioteca} fichas, {referencias} referencias de rutas y {tematicas} temáticas verificadas')
