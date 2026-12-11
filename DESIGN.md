# DESIGN.md · Ecorganico / DiatomiD

## Mundo visual: "campo tranquilo"
Minimalista y sereno: mucho aire, fotografía de campo con luz natural y el verde DiatomiD como único acento.
La marca se ve en las bolsas, recortadas sobre un fondo común.

## Color
| Token | Hex | Uso |
|---|---|---|
| `chalk` | #F7F5F0 | Fondo general (blanco hueso cálido) |
| `sack` | #FFFFFF | Secciones alternas, header y tarjetas |
| `mist` | #E3EBDC | Sección "Cómo actúa" (verde suave) |
| `tile` | #EEF1E8 | Fondo común de las bolsas recortadas |
| `leaf` | #17793A | Verde DiatomiD: botones, cursivas, filetes |
| `ink` | #17331F | Texto y pie (verde casi negro) |
| `ink-soft` | #3F5547 | Texto secundario |
| `rule` | #D8DDD0 | Líneas y bordes |

## Tipografía
- Títulos: Fraunces Variable (serif), peso 600, sin mayúsculas; la palabra clave va en cursiva verde (`<em>` dentro de `.type-sack`).
- Cuerpo: Inter Variable.

## Imágenes de producto
Las bolsas están recortadas (`src/assets/products/*-recorte.webp`, fondo transparente) y se muestran sobre `tile` con
sombra suave, para que todas compartan fondo. `recorteProducto()` en `src/lib/productos.ts`. Si se agrega un producto,
generar su recorte con el mismo nombre (`Nombre-recorte.webp`).

## Componentes
Botones rectos de 3px (`.btn-leaf`, `.btn-line`), listas con reglas, tarjetas de producto con filete verde inferior.
Movimiento: solo la diatomea girando muy lento (se desactiva con `prefers-reduced-motion`).
