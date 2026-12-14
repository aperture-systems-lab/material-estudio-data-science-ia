# Práctica local de integración full-stack

El objetivo es construir y verificar un recorrido vertical desde un formulario de React hasta PostgreSQL. Empieza por formularios accesibles con HTML y React, levanta un endpoint con FastAPI y valida sus entradas con Pydantic. La plantilla sirve después para comparar cómo se conectan esas piezas en una aplicación completa. [Formularios HTML](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms) · [Formularios de React](https://fullstackopen.com/es/part2/formularios/) · [Validación con FastAPI](https://fastapi.tiangolo.com/tutorial/body/)

## Preparar el entorno

Usa una copia de trabajo independiente de la revisión `a79cf1cd4c4b3884b24a9361844726736ae423fb` de la plantilla, que exige Python 3.14. La demostración se ejecutó con Python 3.14.7, Bun 1.4.5 y PostgreSQL 19.0 en Windows. La configuración Compose de la plantilla cita PostgreSQL 18. Puedes usar una instancia local con una base exclusiva de la práctica y conservar los archivos de bloqueo de la revisión. [Plantilla oficial](https://github.com/fastapi/full-stack-fastapi-template) · [Guía de desarrollo](https://github.com/fastapi/full-stack-fastapi-template/blob/master/development.md)

En la raíz de la plantilla:

```sh
uv sync --frozen --python 3.14 --all-packages
bun install --frozen-lockfile
bun run --cwd frontend build
```

Configura `DATABASE_URL`, `SECRET_KEY`, `FIRST_SUPERUSER` y `FIRST_SUPERUSER_PASSWORD` en el entorno local y genera valores exclusivos para la práctica. Usa `FASTAPI_ENV=development` en el ensayo local. Configura `FRONTEND_HOST` con el origen exacto de Vite y `VITE_API_URL` con la URL de la API. Mantén los servicios de prueba en loopback y guarda las credenciales fuera del control de versiones. [Configuración de la aplicación](https://fastapi.tiangolo.com/advanced/settings/) · [CORS](https://fastapi.tiangolo.com/tutorial/cors/)

## Construir y verificar el recorrido

1. Diseña un formulario con etiquetas, avisos de validación y mensajes para carga, éxito y error. En React, consume la colección de elementos desde la API y revisa que el estado cambie al confirmar la operación. [Datos desde el servidor en React](https://fullstackopen.com/es/part2/obteniendo_datos_del_servidor/)
2. En `backend`, aplica las migraciones con `uv run alembic upgrade head`. Aísla la sesión de base de datos por petición y valida tanto el cuerpo de entrada como el modelo de respuesta. [Alembic](https://alembic.sqlalchemy.org/en/latest/tutorial.html) · [Modelos de respuesta](https://fastapi.tiangolo.com/tutorial/response-model/)
3. Ejecuta `uv run pytest -q tests/api/routes/test_items.py tests/crud/test_user.py` desde `backend`. Las fixtures de la plantilla eliminan filas al finalizar. Usa una base descartable creada para esta prueba. Después, ejecuta `uv run python -m app.initial_data` para volver a preparar la cuenta local de la prueba de navegador.
4. Arranca la API con Uvicorn y Vite con `bun run dev`, cada uno en el origen configurado. Desde `frontend`, prepara Chromium con `bunx playwright install chromium` y ejecuta `bunx playwright test tests/items.spec.ts --project=chromium --workers=1`. Para usar Chrome instalado, como en la verificación, configura el canal `chrome` en ambos proyectos de Playwright, incluida la preparación del inicio de sesión. Si empleas otra URL, exporta `PLAYWRIGHT_BASE_URL` con el origen de Vite. Comprueba el inicio de sesión, el alta, la validación, la edición y la eliminación. Comprueba también que la API acepte el preflight del origen configurado y rechace los demás. [Pruebas de CRUD de la plantilla](https://github.com/fastapi/full-stack-fastapi-template/blob/master/frontend/tests/items.spec.ts)
5. Para el proyecto multiusuario, añade casos que demuestren propiedad de datos y roles desde el servidor. Automatiza las pruebas y la compilación. Antes de publicar, documenta el artefacto estable, la comprobación de salud y el procedimiento para volver a esa versión. [Autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Despliegue con Compose](https://github.com/fastapi/full-stack-fastapi-template/blob/master/deployment-docker-compose.md)

## Pasar de la práctica a producción

En la revisión probada, el servidor genera hashes Argon2id y verifica la propiedad de registros. El cliente de demostración persiste el token de acceso en `localStorage` y el ejemplo usa un flujo de contraseña con JWT. Para sesiones de una aplicación pública, evalúa una sesión administrada por el servidor con cookies `HttpOnly`, `Secure` y protección CSRF. Para autenticación delegada usa OpenID Connect mediante Authorization Code con PKCE. Configura HTTPS, secretos del entorno, expiración de sesión y registros que excluyan contraseñas y tokens. [Gestión de sesiones de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) · [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html)
