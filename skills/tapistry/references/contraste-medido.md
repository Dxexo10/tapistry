# Contraste medido

Generado automáticamente por `skills/tapistry/scripts/check-contrast.mjs` (`--write`).
No editar a mano: cambia los presets y vuelve a ejecutar el script.

Mínimos: **4.5:1** texto normal y **3:1** texto grande, componentes y bordes de campo.
Los ratios están redondeados a dos decimales.

## nocturno-suave

| Par | Ratio | Mínimo | Estado | Uso |
| --- | --- | --- | --- | --- |
| `ink`/`background` | 16.90:1 | 4.5:1 | OK | Texto principal sobre fondo |
| `ink`/`surface` | 15.40:1 | 4.5:1 | OK | Texto principal sobre superficie |
| `inkSecondary`/`background` | 7.11:1 | 4.5:1 | OK | Texto de apoyo sobre fondo |
| `inkSecondary`/`surface` | 6.48:1 | 4.5:1 | OK | Texto de apoyo sobre superficie |
| `accent`/`background` | 8.91:1 | 4.5:1 | OK | Acento como texto sobre fondo |
| `accent`/`surface` | 8.12:1 | 4.5:1 | OK | Acento como texto sobre superficie |
| `accentInk`/`accent` | 8.88:1 | 4.5:1 | OK | Texto sobre acento |
| `danger`/`surface` | 6.14:1 | 4.5:1 | OK | Error sobre superficie |
| `warning`/`surface` | 10.25:1 | 4.5:1 | OK | Advertencia sobre superficie |
| `success`/`surface` | 9.82:1 | 4.5:1 | OK | Éxito sobre superficie |
| `fieldBorder`/`surface` | 3.94:1 | 3:1 | OK | Borde de campo sobre superficie |
| `fieldBorder`/`background` | 4.32:1 | 3:1 | OK | Borde de campo sobre fondo |

## papel-calido

| Par | Ratio | Mínimo | Estado | Uso |
| --- | --- | --- | --- | --- |
| `ink`/`background` | 15.23:1 | 4.5:1 | OK | Texto principal sobre fondo |
| `ink`/`surface` | 16.88:1 | 4.5:1 | OK | Texto principal sobre superficie |
| `inkSecondary`/`background` | 5.32:1 | 4.5:1 | OK | Texto de apoyo sobre fondo |
| `inkSecondary`/`surface` | 5.90:1 | 4.5:1 | OK | Texto de apoyo sobre superficie |
| `accent`/`background` | 5.21:1 | 4.5:1 | OK | Acento como texto sobre fondo |
| `accent`/`surface` | 5.77:1 | 4.5:1 | OK | Acento como texto sobre superficie |
| `accentInk`/`accent` | 5.87:1 | 4.5:1 | OK | Texto sobre acento |
| `danger`/`surface` | 6.80:1 | 4.5:1 | OK | Error sobre superficie |
| `warning`/`surface` | 5.43:1 | 4.5:1 | OK | Advertencia sobre superficie |
| `success`/`surface` | 6.27:1 | 4.5:1 | OK | Éxito sobre superficie |
| `fieldBorder`/`surface` | 4.63:1 | 3:1 | OK | Borde de campo sobre superficie |
| `fieldBorder`/`background` | 4.17:1 | 3:1 | OK | Borde de campo sobre fondo |

## tinta-minimal

| Par | Ratio | Mínimo | Estado | Uso |
| --- | --- | --- | --- | --- |
| `ink`/`background` | 17.60:1 | 4.5:1 | OK | Texto principal sobre fondo |
| `ink`/`surface` | 18.88:1 | 4.5:1 | OK | Texto principal sobre superficie |
| `inkSecondary`/`background` | 4.97:1 | 4.5:1 | OK | Texto de apoyo sobre fondo |
| `inkSecondary`/`surface` | 5.33:1 | 4.5:1 | OK | Texto de apoyo sobre superficie |
| `accent`/`background` | 6.25:1 | 4.5:1 | OK | Acento como texto sobre fondo |
| `accent`/`surface` | 6.70:1 | 4.5:1 | OK | Acento como texto sobre superficie |
| `accentInk`/`accent` | 6.70:1 | 4.5:1 | OK | Texto sobre acento |
| `danger`/`surface` | 6.57:1 | 4.5:1 | OK | Error sobre superficie |
| `warning`/`surface` | 4.87:1 | 4.5:1 | OK | Advertencia sobre superficie |
| `success`/`surface` | 5.37:1 | 4.5:1 | OK | Éxito sobre superficie |
| `fieldBorder`/`surface` | 4.54:1 | 3:1 | OK | Borde de campo sobre superficie |
| `fieldBorder`/`background` | 4.23:1 | 3:1 | OK | Borde de campo sobre fondo |

## Resumen

- Pares comprobados: **36**
- Fallos: **0**

Si un preset o token cambia, ejecuta `node skills/tapistry/scripts/check-contrast.mjs --write`.
