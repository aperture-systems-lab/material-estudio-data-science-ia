"""Valida las fichas de práctica y sus referencias en los roadmaps."""

import json
import re
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit

from verificar_recursos import indice_partes, leer_clasificacion


RAIZ = Path(__file__).resolve().parents[1]
ID = r'[a-z0-9]+(?:-[a-z0-9]+)*'
RE_REFERENCIA = re.compile(rf'\s{{2,}}- ejercicio: ({ID})')
DIFICULTADES = ('facil', 'intermedio', 'avanzado')
CAMPOS = {'titulo', 'url', 'plataforma', 'dificultad', 'acceso'}
# Patrones de enlaces directos. Las colecciones, los cursos completos y los listados quedan fuera.
ENLACES = {
    'Deep-ML': {'deep-ml.com': r'/problems/[1-9][0-9]*'},
    'LeetCode': {'leetcode.com': rf'/problems/{ID}'},
    'Kaggle Learn': {'kaggle.com': rf'/code/{ID}/exercise-{ID}'},
    'DataLemur': {'datalemur.com': rf'/questions/{ID}'},
    'HackerRank': {'hackerrank.com': rf'/challenges/{ID}/problem'},
    'GitHub Skills': {'github.com': rf'/skills/{ID}'},
    'CS50': {'cs50.harvard.edu': r'/python/psets/[0-9]+/[a-z0-9]+(?:_[a-z0-9]+)*'},
    'Project Euler': {'projecteuler.net': r'/problem=[1-9][0-9]*'},
    'Microsoft Learn': {
        'learn.microsoft.com': rf'/[a-z-]+/training/modules/{ID}/[0-9]+-{ID}',
        'microsoftlearning.github.io': rf'/PL-300-Microsoft-Power-BI-Data-Analyst/Instructions/Labs/[0-9]+-{ID}\.html',
    },
    'Docker': {'docs.docker.com': rf'/learn/content/{ID}'},
    'Kubernetes': {'kubernetes.io': rf'/[a-z/-]*docs/tutorials/kubernetes-basics/{ID}/{ID}'},
    'Full Stack Open': {'fullstackopen.com': rf'/[a-z]+/part[0-9]+/[a-z_]+#(?:exercises|ejercicios)-{ID}'},
    'LogicExcel': {'logicexcel.com': r'/practice/[1-9][0-9]*'},
    'DataTalks.Club': {'github.com': rf'/DataTalksClub/{ID}/blob/main/cohorts/[0-9]{{4}}/{ID}/homework\.md'},
    'MIT OpenCourseWare': {'ocw.mit.edu': r'/courses/[^/]+/[^/]+\.pdf(?:#page=[1-9][0-9]*)?'},
    'Universidad de Tubinga': {'na.uni-tuebingen.de': r'/ex/math_finance_ss25/Exercise_[0-9]+(?:st|nd|rd|th)\.pdf'},
    'The Work Gym': {'theworkgym.com': rf'/airflow/{ID}'},
    'Tutorials Center': {'tutorialscenter.com': rf'/fastapi/project-{ID}'},
    'Wise Owl': {'wiseowl.co.uk': rf'/power-bi/exercises/dax/{ID}/[1-9][0-9]*'},
    'DAX Practice': {'daxpractice.com': rf'/dax/{ID}'},
}


def sin_ids_repetidos(pares):
    datos = dict(pares)
    if len(datos) != len(pares):
        raise ValueError('ejercicios.json contiene claves duplicadas')
    return datos


def destino(url):
    partes = urlsplit(url)
    ruta = unquote(partes.path).rstrip('/')
    if partes.fragment:
        ruta += '#' + unquote(partes.fragment)
    return partes.netloc.lower().removeprefix('www.'), ruta


def verificar_catalogo(raiz, errores):
    fichas = json.loads((raiz / 'assets/ejercicios.json').read_text(encoding='utf-8'),
                        object_pairs_hook=sin_ids_repetidos)
    if not isinstance(fichas, dict) or not fichas:
        raise ValueError('ejercicios.json debe ser un objeto con fichas indexadas por ID')

    biblioteca = leer_clasificacion(raiz)
    urls_biblioteca = {destino(url) for url in biblioteca.keys() | indice_partes(biblioteca).keys()}
    urls = set()
    for id_ejercicio, ficha in fichas.items():
        if not re.fullmatch(ID, id_ejercicio):
            errores.append(f'ID de ejercicio inválido: {id_ejercicio}')
        if (not isinstance(ficha, dict) or ficha.keys() != CAMPOS or
                any(not isinstance(v, str) or not v.strip() or v != v.strip() or '\n' in v or '\r' in v
                    for v in ficha.values())):
            errores.append(f'{id_ejercicio}: metadatos incompletos o inválidos')
            continue
        if ficha['dificultad'] not in DIFICULTADES:
            errores.append(f'{id_ejercicio}: dificultad inválida')

        plataforma = ficha['plataforma']
        url = ficha['url']
        dominio, ruta = destino(url)
        patron = ENLACES.get(plataforma, {}).get(dominio)
        consulta = urlsplit(url).query
        # Deep-ML enlaza al mismo problema desde sus colecciones con el parámetro «from».
        consulta_valida = not consulta or (plataforma == 'Deep-ML' and
                                            re.fullmatch(r'from=(?:[\w+.-]|%[\da-fA-F]{2})+', consulta))
        if (not re.fullmatch(r'https://[^\s?#]+(?:\?[^\s?#]+)?(?:#[^\s?#]+)?', url) or not consulta_valida or
                not patron or not re.fullmatch(patron, ruta)):
            errores.append(f'{id_ejercicio}: enlace inválido, genérico o ajeno a {plataforma}: {url}')
        if (dominio, ruta) in urls_biblioteca:
            errores.append(f'{id_ejercicio}: el enlace ya tiene ficha en la biblioteca')
        if (dominio, ruta) in urls:
            errores.append(f'{id_ejercicio}: ejercicio duplicado')
        urls.add((dominio, ruta))
    return fichas


def verificar_asociaciones(archivo, fichas, usados, errores):
    etapa = ''
    tema = ''
    ids = set()
    temas = total = 0
    for numero, linea in enumerate(archivo.read_text(encoding='utf-8').splitlines(), 1):
        if linea.startswith('## '):
            etapa = linea[3:].strip().casefold()
            tema = ''
        if linea.startswith('- ') and etapa and not linea.startswith('- ejercicio:'):
            tema = linea[2:]
            ids = set()
        if not re.match(r'\s*-\s+ejercicio\s*:', linea):
            continue

        referencia = RE_REFERENCIA.fullmatch(linea)
        contexto = f'{archivo.name}:{numero}'
        if not referencia:
            errores.append(f'{contexto}: referencia de ejercicio vacía o inválida')
        elif not tema or etapa in {'proyecto', 'proyectos', 'a postularse'}:
            errores.append(f'{contexto}: el ejercicio debe pertenecer a un conocimiento de aprendizaje')
        else:
            id_ejercicio = referencia[1]
            if id_ejercicio not in fichas:
                errores.append(f'{contexto}: ejercicio inexistente: {id_ejercicio}')
            elif id_ejercicio in ids:
                errores.append(f'{contexto}: ejercicio repetido en el mismo conocimiento: {id_ejercicio}')
            else:
                temas += not ids
                total += 1
                ids.add(id_ejercicio)
                usados.add(id_ejercicio)
    return temas, total


def verificar(raiz):
    errores = []
    fichas = verificar_catalogo(raiz, errores)
    usados = set()
    rutas = {}
    for archivo in sorted((raiz / 'roadmaps').glob('*.md')):
        if archivo.name != 'README.md':
            rutas[archivo.stem] = verificar_asociaciones(archivo, fichas, usados, errores)
    errores.extend(f'Ejercicio sin asociación: {id_ejercicio}' for id_ejercicio in sorted(fichas.keys() - usados))
    if errores:
        raise ValueError('\n'.join(errores))
    return fichas, rutas


if __name__ == '__main__':
    try:
        fichas, rutas = verificar(RAIZ)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
    for ruta, (temas, total) in rutas.items():
        print(f'{ruta}: {temas} conocimientos, {total} asociaciones')
    print(f'{len(fichas)} ejercicios únicos, {sum(total for _, total in rutas.values())} asociaciones')
    for campo in ('plataforma', 'dificultad'):
        print(', '.join(f'{valor}: {total}' for valor, total in sorted(Counter(f[campo] for f in fichas.values()).items())))
