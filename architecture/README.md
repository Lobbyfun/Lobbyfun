# Arquitectura · LOBBYFUN Blue Core

El repositorio contiene dos superficies: el perfil de GitHub (README y SVG propios) y el portafolio estático publicado desde `docs/`. Se aplica una arquitectura frontend modular con separación de responsabilidades, sin servidor de aplicación ni base de datos.

## Organización

```text
Lobbyfun/
├── README.md
├── assets/
│   ├── profile/             # SVG activos del perfil
│   └── archive/             # Versiones visuales anteriores
├── architecture/
│   └── README.md            # Decisiones y guía técnica
└── docs/                    # Raíz de GitHub Pages
    ├── index.html           # Estructura semántica y contenido
    ├── assets/
    │   └── scene-fallback.svg
    ├── css/
    │   ├── base.css         # Tokens, reset y utilidades
    │   ├── layout.css       # Navegación, secciones y componentes
    │   ├── scene.css        # Contenedor de WebGL
    │   ├── terminal.css     # Terminal, sintaxis y cursor
    │   └── responsive.css   # Adaptación y movimiento reducido
    └── js/
        ├── main.js          # Inicialización
        ├── scene/
        │   ├── scene.js     # Renderer, cámara, interacción y ciclo
        │   └── geometry.js  # Objetos 3D, partículas y luces
        └── animations/
            └── typewriter.js
```

## Dependencias y flujo

`index.html → css/* + js/main.js`

`main.js → scene/scene.js → scene/geometry.js`

`main.js → animations/typewriter.js`

Three.js se importa dinámicamente desde jsDelivr con versión fija 0.170.0. El contenido permanece disponible aunque WebGL o la CDN no estén accesibles. El README usa SVG y no ejecuta los módulos del sitio.

## Ejecución local

Desde la raíz del repositorio, ejecutar:

```bash
python -m http.server 8000 --directory docs
```

Abrir http://localhost:8000/. Se necesita internet para descargar Three.js. No requiere instalar paquetes npm. Para GitHub Pages: seleccionar rama main y carpeta /docs.

## Verificación manual

- Abrir el perfil y confirmar que ambos SVG activos cargan y se animan.
- Abrir el portafolio, rotar la escena y probar pausa/reproducción.
- Desplazarse hasta la terminal; probar escritura progresiva y repetición.
- Revisar la vista móvil y la preferencia de movimiento reducido.
- Bloquear la CDN o WebGL; comprobar la vista de respaldo y el contenido.
- Revisar la consola y la pestaña Network del navegador.

Las versiones visuales antiguas se conservan en assets/archive/ y el historial de Git. No se publican como parte del portafolio.

## Calidad técnica V3

[Guía de calidad, pruebas y CI](QUALITY.md).
