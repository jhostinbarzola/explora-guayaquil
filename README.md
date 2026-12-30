# Explora Guayaquil 🌎

Guía turística de Guayaquil con **Mundi** como guía: rutas con GPS, audioguías en español e inglés, favoritos, retos diarios, XP y logros. Es el demo de una app que irá sumando ciudades hasta ser internacional.

## Qué incluye
- Bienvenida con elección de idioma e intereses
- Explorar: búsqueda, recomendados, reto del día
- Mapa real (OpenStreetMap) con GPS: atractivos de todo el cantón Guayaquil, urbanos y rurales ("Escapadas"), con dibujos en su ubicación exacta, filtros por tipo y ficha con foto real
- Datos oficiales en vivo del Municipio de Guayaquil (horarios, precios, descripciones) con copia guardada si no hay conexión
- Recorrido guiado del Malecón 2000 (6 paradas, caminata GPS simulada)
- Fichas con audioguía (voz del navegador), historia y enlace a Google Maps
- Favoritos, perfil con nivel, XP y logros
- Se instala en el celular como app (PWA)

## Cómo probarlo
Abre el link de GitHub Pages en el celular y, desde el menú del navegador, elige **Agregar a pantalla de inicio**.

## Estructura
- `index.html`: la app (pantallas y lógica)
- `support.js`, `image-slot.js`: motor que dibuja la app
- `assets/`: poses de Mundi
- `photos/`: fotos de los lugares
- `manifest.webmanifest`, `sw.js`, `icons/`: instalación como app

## Créditos de fotos (Wikimedia Commons)
| Lugar | Autor | Licencia |
|---|---|---|
| Cerro Santa Ana | Freddy eduardo | CC BY-SA 4.0 |
| La Rotonda / Malecón 2000 | Freddy eduardo | CC BY-SA 4.0 |
| Las Peñas | Diegoarielvega | CC BY-SA 4.0 |
| Parque Seminario | Padaguan | CC BY-SA 3.0 |
| Malecón del Salado | SantosJD | CC BY-SA 4.0 |
| Torre Morisca | Arabsalam | CC BY-SA 4.0 |
| Jardines del Malecón | Freddy eduardo | CC BY-SA 4.0 |
| La Perla | Sebastian Reategui | CC0 |

Las fotos fueron redimensionadas. Mundi y el diseño de la app son propios del proyecto.

## Fuentes de datos
- Ubicaciones: © colaboradores de OpenStreetMap (ODbL). Mapa base: © OpenStreetMap.
- Atractivos, horarios y precios: capa pública "Atractivos Turísticos de Guayaquil" de la M.I. Municipalidad de Guayaquil (ArcGIS), consultada en vivo.
