"""Comprueba la jerarquía y la estructura curricular de los roadmaps Markdown."""

import json
import re
import sys
from pathlib import Path


CARPETA = Path(__file__).resolve().parents[1] / 'roadmaps'
ETAPA = re.compile(r'^## (.+?)\s*$', re.M)
TEMA = re.compile(r'^- \S', re.M)


def verificar_etapas(archivo):
    md = archivo.read_text(encoding='utf-8')
    encabezados = list(ETAPA.finditer(md))
    nombres = [encabezado[1].strip().casefold() for encabezado in encabezados]
    if nombres and nombres[-1] == 'a postularse':
        nombres.pop()
    if not nombres or nombres[-1] not in {'proyecto', 'proyectos'}:
        raise ValueError(f'{archivo.name}: falta la sección final de proyectos')
    etapas = nombres[:-1]
    if any(nombre in {'proyecto', 'proyectos', 'a postularse'} for nombre in etapas):
        raise ValueError(f'{archivo.name}: proyectos y preparación profesional van al final')
    if not 8 <= len(etapas) <= 12:
        raise ValueError(f'{archivo.name}: {len(etapas)} etapas de aprendizaje, se requieren entre 8 y 12')
    cortes = [encabezado.start() for encabezado in encabezados] + [len(md)]
    for indice, nombre in enumerate(nombres):
        temas = TEMA.findall(md[encabezados[indice].end():cortes[indice + 1]])
        if not temas:
            raise ValueError(f'{archivo.name}: la sección {nombre} está vacía')
        if nombre in {'proyecto', 'proyectos'} and not 2 <= len(temas) <= 3:
            raise ValueError(f'{archivo.name}: la sección de proyectos debe tener dos o tres propuestas')


def verificar(carpeta):
    jerarquia = json.loads((carpeta / 'jerarquia.json').read_text(encoding='utf-8'))
    rutas = set()

    def revisar(nodos, contexto, nivel=0):
        if not isinstance(nodos, list) or not nodos:
            raise ValueError(f'{contexto}: se esperaba una lista de nodos con al menos un elemento')
        for i, nodo in enumerate(nodos, 1):
            ubicacion = f'{contexto} / nodo {i}'
            if not isinstance(nodo, dict):
                raise ValueError(f'{ubicacion}: se esperaba un objeto')

            titulo = nodo.get('titulo', '')
            if 'titulo' in nodo and (not isinstance(titulo, str) or not titulo.strip()):
                raise ValueError(f'{ubicacion}: el título debe ser un texto no vacío')

            if 'hijos' in nodo:
                if not titulo or 'ruta' in nodo:
                    raise ValueError(f'{ubicacion}: una categoría necesita título y no lleva ruta')
                color = nodo.get('color', '')
                if (nivel == 0 or 'color' in nodo) and (
                    not isinstance(color, str) or not re.fullmatch(r'#[0-9a-fA-F]{6}', color)
                ):
                    raise ValueError(f'{ubicacion}: se esperaba un color hexadecimal de seis dígitos')
                revisar(nodo['hijos'], f'{contexto} / {titulo}', nivel + 1)
                continue

            ruta = nodo.get('ruta')
            if nivel == 0 or not isinstance(ruta, str) or not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', ruta):
                raise ValueError(f'{ubicacion}: se esperaba una ruta dentro de una categoría')
            if ruta in rutas:
                raise ValueError(f'{ubicacion}: ruta duplicada ({ruta})')
            rutas.add(ruta)

    revisar(jerarquia, 'jerarquia.json')
    archivos = {archivo.stem for archivo in carpeta.glob('*.md') if archivo.name != 'README.md'}
    errores = []
    if faltantes := archivos - rutas:
        errores.append(f'Markdown sin categoría: {", ".join(sorted(faltantes))}')
    if sobrantes := rutas - archivos:
        errores.append(f'Rutas sin Markdown: {", ".join(sorted(sobrantes))}')
    if errores:
        raise ValueError('\n'.join(errores))
    for ruta in sorted(rutas):
        verificar_etapas(carpeta / f'{ruta}.md')
    return len(jerarquia), len(rutas)


if __name__ == '__main__':
    try:
        categorias, rutas = verificar(CARPETA)
    except (OSError, ValueError) as error:
        sys.exit(str(error))
    print(f'{categorias} categorías principales, {rutas} rutas verificadas')
