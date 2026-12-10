"""Valida la clasificación compartida y las referencias del material."""

import json
import re
import sys
from pathlib import Path


RAIZ = Path(__file__).resolve().parents[1]
ATRIBUTOS = {
    'uso': {'formacion': 'Formación', 'practica': 'Práctica', 'consulta': 'Consulta', 'datos': 'Datos'},
    'nivel': {'principiante': 'Principiante', 'intermedio': 'Intermedio', 'avanzado': 'Avanzado'},
    'acceso': {'gratuito': 'Gratuito', 'parcial': 'Parcialmente gratuito', 'pago': 'De pago'},
    'prioridad': {'esencial': 'Esencial', 'complementario': 'Complementario'},
}
TIPOS = {'Curso', 'Video', 'Libro', 'Repo', 'Sitio', 'Paper', 'Charla'}
OMITIR = {'tabla de contenidos', 'cómo contribuir'}
RE_RECURSO = re.compile(r'^- \[(.+?)\]\((https?://[^)\s]+)\)(.*)$')
RE_REFERENCIA = re.compile(r'^- ref: (https?://\S+)$')
RE_MAS = re.compile(r'^\[Ver más[^\]]*\]\(([^)]+)\)', re.I)
REQUERIDOS = {'nivel', 'acceso', 'prioridad'}
OPCIONALES = {'uso', 'procedencia', 'autor', 'serie', 'sesion', 'duracion', 'solucion', 'partes'}


def slug(titulo):
    return re.sub(r'[^\w _-]', '', titulo.strip().lower()).replace(' ', '-')


def items_markdown(lineas):
    items = []
    for linea in lineas:
        if recurso := RE_RECURSO.fullmatch(linea):
            items.append((*recurso.groups(), []))
        elif linea.startswith('  - ') and (parte := RE_RECURSO.fullmatch(linea[2:])):
            if not items:
                raise ValueError(f'Parte sin ficha principal: {parte[2]}')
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
            actual = None if titulo.lower() in OMITIR else {'titulo': titulo, 'lineas': [], 'mas': None}
        elif actual is not None:
            if extra := RE_MAS.match(linea):
                actual['mas'] = extra[1]
            actual['lineas'].append(linea)
    if actual is not None:
        actual['items'] = items_markdown(actual.pop('lineas'))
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
    partes = indice_partes(datos)

    def verificar_atributos(url, ficha, permitidos):
        if (not isinstance(ficha, dict) or ficha.keys() - permitidos or
                not REQUERIDOS <= ficha.keys() or any(
                    not isinstance(ficha[clave], str) or ficha[clave] not in opciones
                    for clave, opciones in ATRIBUTOS.items() if clave in ficha
                )):
            raise ValueError(f'{url}: atributos de clasificación inválidos')

    for url, ficha in datos.items():
        if not re.fullmatch(r'https?://\S+', url):
            raise ValueError(f'URL inválida: {url}')
        if isinstance(ficha, str):
            if not isinstance(datos.get(ficha), dict):
                raise ValueError(f'{url}: el alias debe apuntar a una ficha directa')
            continue
        verificar_atributos(url, ficha, REQUERIDOS | OPCIONALES)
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
            if not re.fullmatch(r'https?://\S+', solucion) or solucion in datos or solucion in partes:
                raise ValueError(f'{url}: la solución debe ser un enlace asociado sin ficha propia')
        for enlace, meta in ficha.get('partes', {}).items():
            verificar_atributos(enlace, meta, ATRIBUTOS.keys() | {'autor'})
            if 'autor' in meta and (not isinstance(meta['autor'], str) or not meta['autor'].strip()):
                raise ValueError(f'{enlace}: autor debe ser un texto')
    return datos


def indice_partes(datos):
    indice = {}
    for url, ficha in datos.items():
        if not isinstance(ficha, dict) or 'partes' not in ficha:
            continue
        partes = ficha['partes']
        if not isinstance(partes, dict) or not partes:
            raise ValueError(f'{url}: partes debe ser un objeto con enlaces')
        for enlace in partes:
            if not re.fullmatch(r'https?://\S+', enlace) or enlace in datos or enlace in indice:
                raise ValueError(f'{url}: URL de parte inválida o duplicada: {enlace}')
            indice[enlace] = url
    return indice


def clave_recurso(datos, url):
    ficha = datos.get(url)
    return ficha if isinstance(ficha, str) else url


def orden_recurso(datos, url):
    ficha = datos.get(clave_recurso(datos, url), {})
    niveles = list(ATRIBUTOS['nivel'])
    return (niveles.index(ficha['nivel']) if ficha else len(niveles), ficha.get('prioridad') != 'esencial')


def items_adicionales(raiz, ruta):
    return items_markdown((raiz / ruta).read_text(encoding='utf-8').splitlines())


def verificar(raiz):
    datos = leer_clasificacion(raiz)
    partes = indice_partes(datos)
    biblioteca, partes_publicadas, secciones_validas, extras, usados = set(), set(), set(), set(), set()
    errores = []

    def verificar_item(item):
        titulo, url, etiquetas = item
        marcas = set(re.findall(r'`([^`]+)`', etiquetas))
        if url not in datos and url not in partes:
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
        for titulo, url, tags, enlaces in items:
            clave = verificar_item((titulo, url, tags))
            if clave in partes:
                errores.append(f'Parte publicada como ficha principal: {clave}')
            if clave in biblioteca:
                errores.append(f'Ficha duplicada en la biblioteca: {clave}')
            biblioteca.add(clave)
            for enlace in enlaces:
                url_parte = verificar_item(enlace)
                if partes.get(url_parte) != clave or url_parte in partes_publicadas:
                    errores.append(f'Parte duplicada o asociada a otra ficha: {url_parte} ({clave})')
                partes_publicadas.add(url_parte)
        if items != sorted(items, key=lambda item: orden_recurso(datos, item[1])):
            errores.append(f'Revisa la progresión de {seccion["titulo"]}')

    for enlace in sorted(partes.keys() - partes_publicadas):
        errores.append(f'Parte sin enlace en la ficha principal: {enlace}')

    for archivo in (raiz / 'material-adicional').glob('*.md'):
        if archivo.relative_to(raiz).as_posix() not in extras:
            errores.append(f'Archivo sin enlace desde la biblioteca: {archivo.name}')

    referencias = 0
    for archivo in (raiz / 'roadmaps').glob('*.md'):
        if archivo.name == 'README.md':
            continue
        ruta = archivo.read_text(encoding='utf-8')
        if '<!-- recursos: seleccionados -->' in ruta.splitlines():
            for tema in re.split(r'(?m)(?=^- |^## )', ruta):
                titulo, _, cuerpo = tema.partition('\n')
                if titulo.startswith('- ') and '`clave`' in titulo and not any(
                    RE_RECURSO.fullmatch(linea.strip()) or RE_REFERENCIA.fullmatch(linea.strip())
                    for linea in cuerpo.splitlines() if linea[:1].isspace()
                ):
                    errores.append(f'{archivo.name}: tema clave sin recurso explícito: {titulo[2:]}')
        for linea in ruta.splitlines():
            if linea[:1].isspace() and (recurso := RE_RECURSO.fullmatch(linea.strip())):
                verificar_item(recurso.groups())
                referencias += 1
            elif linea[:1].isspace() and (referencia := RE_REFERENCIA.fullmatch(linea.strip())):
                url = referencia[1]
                principal = partes.get(url, clave_recurso(datos, url))
                if principal not in biblioteca:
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
    return len(biblioteca), len(partes_publicadas), referencias, len(secciones_validas)


if __name__ == '__main__':
    try:
        biblioteca, partes, referencias, tematicas = verificar(RAIZ)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
    print(f'{biblioteca} fichas principales, {partes} enlaces agrupados, '
          f'{referencias} referencias de rutas y {tematicas} temáticas verificadas')
