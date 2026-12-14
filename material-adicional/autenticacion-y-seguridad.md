# Autenticación y seguridad — Material adicional

- [OWASP Cheat Sheet Series: seguridad de aplicaciones web](https://cheatsheetseries.owasp.org/) `Sitio` - `Inglés`

  Guías defensivas para el diseño de autenticación, autorización, sesiones, secretos y registros. Úsalas para revisar decisiones y pruebas antes de publicar.

  - [OWASP: controles de autenticación y reautenticación](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) `Sitio` - `Inglés`

    Guía defensiva para autenticación, recuperación de cuentas, sesiones y autenticación multifactor.

  - [OWASP: protección de contraseñas almacenadas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) `Sitio` - `Inglés`

    Explica el uso de hashing de contraseñas con Argon2id, parámetros apropiados y migración desde algoritmos anteriores.

  - [OWASP: autorización y mínimo privilegio](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) `Sitio` - `Inglés`

    Define permisos explícitos, verificación en el servidor y pruebas rutinarias de propiedad del recurso.

  - [OWASP: gestión de sesiones y cookies](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) `Sitio` - `Inglés`

    Explica ciclo de vida, renovación, expiración y atributos de cookies, con controles para sesiones autenticadas.

  - [OWASP: administración de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) `Sitio` - `Inglés`

    Guía de gestión central, acceso por privilegio y rotación de secretos sin registrarlos ni incorporarlos al repositorio.

  - [OWASP: registros de aplicación y datos sensibles](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) `Sitio` - `Inglés`

    Define eventos de operación, información que debe excluirse de los registros, y consideraciones de retención y revisión.

- [Seguridad defensiva de agentes de IA — OWASP](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) `Sitio` - `Inglés`

  Guía de defensa en profundidad. Detalla mínimo privilegio, aprobación, validación de argumentos, límites de ejecución y manejo de datos sensibles. Comprueba estas garantías con herramientas simuladas antes de habilitar acciones reales.

- [RFC 9700: prácticas actuales de seguridad para OAuth 2.0](https://www.rfc-editor.org/rfc/rfc9700.html) `Sitio` - `Inglés`

  Especificación de referencia para Authorization Code con PKCE y verificación de redirecciones. Ayuda a distinguir un ejemplo local de credenciales de un flujo de autorización delegada.

- [OWASP Top 10 para aplicaciones de modelos de lenguaje](https://genai.owasp.org/llm-top-10/) `Sitio` - `Inglés`

  Catálogo de riesgos de IA generativa con orientaciones de mitigación. Sirve de referencia para seleccionar controles defensivos y diseñar pruebas de regresión.

  - [OWASP: mitigaciones de inyección de instrucciones](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) `Sitio` - `Inglés`

    La sección de mitigación propone delimitar la entrada externa, aplicar privilegio mínimo, validar las acciones y exigir autorización humana cuando corresponda.
