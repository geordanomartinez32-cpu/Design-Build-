# Design & Build by Javier Rafel — Sitio web

Sitio corporativo estático (HTML, CSS y JavaScript, sin dependencias) construido a partir del diseño UI de alta fidelidad.

## Páginas

| Archivo | Página |
|---|---|
| `index.html` | Home (con pantalla de carga) |
| `quienes-somos.html` | Quiénes somos: valores, metodología, LEED y WELL |
| `proyectos.html` | Portafolio con filtros por categoría |
| `proyecto-santroni-parsons.html` | Detalle de proyecto (caso de éxito) |
| `equipo.html` | Equipo |
| `javier-rafel.html` | Perfil de integrante |

## Estructura

```
assets/
  css/styles.css   estilos compartidos y adaptación a móvil
  js/main.js       pantalla de carga, menú móvil, preguntas, filtros y animaciones
  js/vendor/       Lenis 1.3.32 (scroll suave, licencia MIT)
  img/             fotografías, logotipos y bocetos de marca
```

Identidad: tipografía Onest (Google Fonts); terracota `#A1472C`, verde oliva `#5A5E3B`, marfil `#F3EFE7` y carbón `#2A2926`.

## Animaciones

- Scroll suave (Lenis).
- Hero con tres fotos que se alternan cada 6 s, sincronizadas con las tarjetas de «Proyectos recientes» (barra de progreso; al pasar el cursor por una tarjeta cambia la foto).
- Entrada del hero, indicador «Desliza para descubrir» y titulares que aparecen palabra por palabra.
- Textos y tarjetas que suben al entrar en pantalla; fotos que se descubren de abajo hacia arriba, con paralaje suave en las grandes.
- Navegación que se oculta al bajar y vuelve al subir.
- Cortina color carbón entre páginas.
- Todo se desactiva si el sistema pide reducir el movimiento.

## Ver en local

Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
```

## Publicar con GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.

## Pendiente

- Textos entre corchetes `[...]`: resumen, desafío, respuesta y resultado del caso; cita y biografía de Javier Rafel; integrantes adicionales del equipo; nombre del tercer proyecto residencial.
- Páginas de Insights y Contacto (los enlaces apuntan a `#`).
- Versión en inglés (el selector ES / EN es visual).
- Formulario de contacto conectado a HubSpot.
