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

## Implementación

- Detecta el locale del dispositivo con `expo-localization`/APIs nativas y decide
  si la app sigue al sistema o tiene idioma propio en ajustes; guarda la preferencia
  en storage cosmético y permite `system` como opción.
- Usa una librería de catálogo (i18next, Lingui, FormattedMessage del proyecto) con
  claves namespaced (`profile.title`, `errors.network`) y fallback base explícito;
  nunca concatenes traducciones ni dejes strings en componentes.
- Idioma por app: soporta el ajuste de idioma de iOS/Android si el proyecto lo
  permite; en Android 13+ `LocalManager`/locales por app puede requerir config.
- Cambio de idioma en caliente: re-renderiza textos/formateadores sin reiniciar.
  **RTL** puede requerir `I18nManager.forceRTL(true/false)` y recarga de la app;
  explica el reinicio si es inevitable (no un flash misterioso).
- Carga lazy de catálogos si son grandes; precarga el idioma activo en el arranque;
  evita missing keys silenciosas (log en dev, fallback visible en QA).
- Formatos nativos con `Intl` en Hermes: verifica soporte de tu versión para
  locales; si falta, usa polyfill/formateadores del proyecto. No escribas tu propio
  formateador de moneda/fecha local.
- Plurales y género con ICU MessageFormat/`Intl.PluralRules`/`i18next`: incluye
  categorías (`zero`, `one`, `many`, `other`) y género cuando aplique; evita
  "1 elementos" y frases partidas por variables.
- Orden de palabras: no asumas `"{user} creó {n} proyectos"` en todos los idiomas;
  usa mensajes completos con placeholders posicionables.
- Fechas relativas ("hace 2 h", "mañana") con utilidades del proyecto y timezone
  correcta; calendarios/era no gregorianos solo si el dominio lo pide.
- Nombres y assets localizados: nombre de app y strings de permisos en
  `InfoPlist.strings`/`strings.xml`; notificaciones push con texto en el idioma del
  destinatario (o preferencia del usuario); variantes de imágenes/ilustraciones
  cuando el reflejo o el contenido cultural lo requiera.
- Fuentes: si usas custom font, incluye cobertura CJK/acentos/lenguajes soportados
  y fallback del sistema; verifica pesos y Dynamic Type por idioma.
- Copy de errores de red/servidor localizados: mapea códigos a mensajes del
  catálogo, no muestres el mensaje crudo del servidor.

## QA de internacionalización

- Pseudolocalización (textos expandidos con marca) para detectar layouts frágiles
  sin traducir todo; úsala antes de release.
- Matriz mínima: locale base (es), idioma largo (de/fr), CJK si aplica, RTL (ar/he)
  y locale con decimales/separadores distintos; combina con texto grande y tema
  oscuro.
- Prueba con catálogo incompleto/fallo de carga (claves faltantes no rompen).
- Revisa capturas/notificaciones/permisos/tiendas en idiomas soportados; no
  prometas idioma que no está traducido.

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
- [ ] `expo-localization`/librería de catálogo con fallback y cambio de idioma
      probado; RTL con su política de reinicio documentada si aplica.
- [ ] Plurales/género con ICU/`Intl.PluralRules`; fechas/monedas/timezone correctas
      en locales distintos.
- [ ] Nombre de app, permisos y notificaciones localizados; fuentes con cobertura.
- [ ] Pseudolocalización y catálogo incompleto probados sin romper layout.
