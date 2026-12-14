# SecureAudit — Biblia de Auditoría de Aplicaciones

**Grupo 15 · Auditoría de Sistemas · Ingeniería de Sistemas**

Aplicación de consulta rápida, implementada con HTML, CSS y JavaScript sin dependencias externas. Contiene 30 conceptos (10 OWASP, 10 ISO/IEC 27034 y 10 CMMI), cada uno con referencia, objetivo, evidencias, prueba y riesgo. Búsqueda en tiempo real por nombre, código, alias y contenido; filtros de marco e índice exacto.

## Ejecutar localmente
Descomprime el paquete y abre `index.html` en un navegador moderno. No necesita servidor ni conexión para consultar las fichas. Los enlaces de fuentes sí requieren Internet.

## Publicar en GitHub Pages
1. Crea un repositorio **público** en GitHub, por ejemplo `secureaudit-grupo15`.
2. Sube al directorio raíz `index.html`, `styles.css`, `fichas.js`, `app.js`, este README y, opcionalmente, `test.js`.
3. En Settings → Pages, selecciona **Deploy from a branch**, luego `main` y `/ (root)`. Guarda.
4. Espera al despliegue y abre la dirección indicada por Pages. Verifica el repositorio y la URL en una ventana privada antes de elaborar el PDF institucional.

## Pruebas
Con Node.js instalado, ejecuta `node test.js` desde la raíz del paquete. También puedes verificar manualmente:
- Buscar «inyección SQL» y localizar A05.
- Buscar «ANF» y localizar 8.3.
- Filtrar CMMI y seleccionar «Gestión de configuración».
- Buscar un término inexistente y restablecer la búsqueda.

## Referencias
- [OWASP Top 10:2025](https://top10.owasp.org/2025/es/): categorías de riesgos A01–A10, edición vigente.
- [ISO/IEC 27034-1:2011](https://www.iso.org/standard/44378.html): selección de apartados de la Parte 1. [Vista pública del índice](https://cdn.standards.iteh.ai/samples/44378/c231021a5f9b4c2682ce87744a142812/ISO-IEC-27034-1-2011.pdf). Partes complementarias: [27034-2:2015](https://www.iso.org/standard/55582.html) y [27034-3:2018](https://www.iso.org/standard/55583.html).
- [CMMI Institute](https://cmmiinstitute.com/) · [Guía de adopción de credenciales ISACA](https://dev.cmmiinstitute.com/getattachment/f048f40c-0276-4d4f-aeaf-0883257b05a2/Adoption-Guide-for-CMMI-Credentials.pdf) · [Áreas de práctica V3.0](https://cmmicertification.com/blog/cmmi-v3-practice-areas-explained/). Se usan códigos de área de práctica, no números de prácticas individuales ni un nivel de madurez atribuido.

La aplicación no reproduce normas completas. Objetivos, evidencias, pruebas y riesgos son síntesis académicas y recomendaciones prácticas, no transcripciones ni requisitos literales. La consulta de ISO y CMMI se limitó a referencias públicas: una auditoría formal requeriría acceso a los textos licenciados. Las pruebas de seguridad deben realizarse con autorización y en entornos controlados.

## Estructura
- index.html: interfaz.
- styles.css: presentación adaptable.
- fichas.js: catálogo de 30 fichas.
- app.js: búsqueda, filtro, índice y renderizado.
- test.js: comprobaciones del catálogo y motor de consulta.
