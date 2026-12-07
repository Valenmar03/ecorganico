# DESIGN.md · Ecorganico / DiatomiD

## Mundo visual: "la bolsa"
La landing toma su lenguaje de la bolsa real de DiatomiD: polipropileno tejido blanco, impresión en verde
fuerte, textos grandes en grotesca angosta y el peso de la presentación bien visible.

## Color (estrategia comprometida: el verde ocupa regiones enteras)
| Token | Hex | Uso |
|---|---|---|
| `chalk` | #EEF2EC | Fondo general (blanco mineral frío, no crema) |
| `sack` | #FBFCFA | Superficies tipo bolsa (con trama `.weave`) |
| `leaf` | #17793A | Verde de la bolsa: franja lateral, botones, acentos (texto blanco ≥4.5:1) |
| `leaf-deep` | #0D4F25 | Sección "Cómo actúa" |
| `sprout` | #A6D66F | Verde claro del logo, solo sobre fondos oscuros |
| `ink` | #13324D | Texto (azul del logo Ecorganico) |
| `ink-deep` | #0B2236 | Pie |
| `rule` | #C9D3C6 | Líneas y bordes |

## Tipografía
Archivo Variable (self-hosted vía `@fontsource-variable/archivo`, eje de ancho 62–125%).
- `.type-sack`: 68% de ancho, 820 de peso, mayúsculas, interlineado 0.9. Títulos y pesos (1 KG, 5 KG…).
- `.type-label`: 85%, 650, mayúsculas con tracking. Rótulos de campos.
- Cuerpo: 96–100% de ancho, 400.

## Componentes
- Botones rectos (radio 3px): `.btn-leaf` (primario, WhatsApp) y `.btn-line`.
- `.chip`: radios visibles para producto y presentación.
- `.weave`: trama del polipropileno, apenas visible, en paneles con borde de 2px tinta.
- Listas con reglas (no tarjetas) para productos y canales de contacto.
- Íconos: Tabler en línea, `Icon.astro`, trazo 2.

## Movimiento
Un solo momento: al elegir producto en el armado de pedido, la foto de la bolsa entra con un barrido de abajo
hacia arriba (clip-path, 650 ms, ease-out exponencial). La diatomea gira muy lento. Todo se desactiva con
`prefers-reduced-motion`.
