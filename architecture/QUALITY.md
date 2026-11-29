# Calidad técnica · V3

La web sigue siendo estática y se publica desde docs/. Node.js se utiliza exclusivamente para herramientas de desarrollo y pruebas.

## Comandos

Requisitos: Node.js 22 o superior, Python 3 y conexión a internet.

```bash
npm install
npm run lint
npm run format:check
npm run format
npm test
npx playwright install chromium
npm run test:e2e
npm run lighthouse
```

## Estrategia

- Pruebas unitarias: partículas deterministas y geometría Three.js sin GPU.
- Pruebas estructurales: referencias locales, imports y recursos SVG.
- Playwright: navegación, adaptación móvil, degradación sin CDN y terminal animada. Estas pruebas no certifican el renderizado WebGL real; se mantiene la verificación manual de la escena.
- ESLint: errores de JavaScript y variables no definidas.
- Prettier: reglas de formato compartidas. La comprobación inicial de formato es informativa hasta normalizar el código existente.
- Lighthouse CI: tres mediciones locales por ejecución. Umbrales iniciales informativos: rendimiento 75, accesibilidad 90, buenas prácticas 85 y SEO 90 (sobre 100). Se guardan los informes como artefactos de Actions. No son puntuaciones obtenidas.
- CI: se ejecuta al actualizar main, abrir/actualizar PR o manualmente. Las pruebas y ESLint son obligatorias para que el job termine correctamente; la protección de rama debe configurarse aparte.

## Reproducibilidad

Las dependencias directas tienen versiones fijadas. El primer npm install generará package-lock.json; incorporarlo al repositorio y sustituir npm install por npm ci en el workflow para fijar dependencias transitivas. No se almacena node_modules.

## Limitaciones

La disponibilidad de Three.js depende de la CDN en el sitio publicado. Lighthouse requiere Chrome/Chromium disponible; el runner de Ubuntu incluye Chrome. Los resultados deben evaluarse en la primera ejecución de CI antes de endurecer los umbrales.
