# Internacionalización y RTL

Toda app móvil real recibe usuarios con otro idioma, otra longitud de texto y, en
árabe o hebreo, otra dirección de lectura. Diseña para ello desde el inicio, no
como parche final.

## Dirección (RTL)

- Usa propiedades lógicas de inicio/fin (`marginStart`/`marginEnd`,
  `paddingStart`/`paddingEnd`, `start`/`end`) en lugar de `left`/`right` fijos.
- `I18nManager.isRTL` indica la dirección activa; en desarrollo prueba
  `I18nManager.forceRTL(true)` y reinicia la app.
- `flexDirection: 'row'` se invierte automáticamente en RTL: verifica que iconos y
  textos no queden al revés; usa `row-reverse` solo con intención.
- Espeja iconos con significado direccional (chevron de back, flechas, siguiente/
  atrás). No espejes logos, fotos, relojes ni iconos sin dirección.
- Las animaciones con dirección (slide de push/pop) deben corresponder al idioma;
  la navegación nativa suele resolverlo; si animas manualmente, usa la dirección
  del layout.
- Revisa alineación de títulos, listas y campos; en RTL el texto y los labels se
  alinean al inicio lógico (derecha).
- Los números y teléfonos dentro de texto RTL pueden requerir aislamiento bidi
  (separadores o estilos de dirección); pruébalo con datos reales.

## Textos y formatos

- Externaliza todo el texto visible en archivos de labels/locale; nada hardcodeado
  en componentes (ver `copy.md`).
- Evita concatenar fragmentos; usa plantillas con placeholders ordenables
  (`{{name}}`) y plurales con la librería del proyecto (`Intl.PluralRules` o
  i18next).
- Formatea números, moneda y fechas con `Intl.NumberFormat` / `Intl.DateTimeFormat`
  y el locale activo; nunca asumas `,` o `.` decimales ni formato de fecha.
- Zonas horarias y fechas relativas ("hace 2 h") con utilidades del proyecto.
- Unidades y abreviaturas localizadas; evita abreviaturas de una sola letra.
- El texto en alemán, francés o ruso puede ser 30–50 % más largo: sin alturas
  fijas, sin truncación sin alternativa; verifica con la longitud máxima.
- Dynamic Type y longitudes largas se prueban juntos.

## Entrada y datos

- `keyboardType`, `inputMode` y `autoComplete`/`textContentType` correctos para
  email, teléfono, nombre, dirección, código postal.
- Autocorrección desactivada en campos de código/usuario/número.
- Formatos de nombre y dirección no asumidos: un solo campo de nombre si el
  producto no necesita apellido; no valides patrones anglosajones.
- Fechas y horas con selector nativo o sheet localizado.

## Pruebas

- [ ] Cambia el locale de prueba a un idioma más largo (alemán/francés) y revisa
      botones, filas, headers y sheets.
- [ ] RTL (árabe/hebreo): layout espejado, iconos direccionales, back, padding,
      listas y animaciones.
- [ ] Números, monedas y fechas con locale distinto al español.
- [ ] Textos largos + Dynamic Type máximo sin cortes ni solapes.
- [ ] Placeholders y plurales correctos; no queda copy hardcodeado.
- [ ] Deep links/rutas no dependen de textos localizados (identificadores estables).
