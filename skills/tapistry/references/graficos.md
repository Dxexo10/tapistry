# Gráficos y visualización de datos móvil

Un gráfico móvil no es un dashboard de escritorio encogido: cabe en un pulgar,
compite con el scroll y debe responder a una pregunta concreta del dominio. Si el
gráfico no cambia una decisión, es decoración. La base de color/contraste está en
`tokens.md` y `accesibilidad.md`.

## Elegir el gráfico

| Pregunta del dominio | Gráfico | Evita |
| --- | --- | --- |
| ¿Cómo cambia en el tiempo? | Línea o área ligera | Barras si son muchos puntos |
| ¿Cómo se comparan categorías? | Barras horizontales (etiquetas largas) o verticales (pocas) | Tarta con >3 porciones |
| ¿Cómo se reparte un total? | Barra apilada 100 % o lista con porcentajes | Tarta/donut de 3D |
| ¿Cómo se distribuye? | Histograma/box plot si el dominio lo justifica | Promedio único como única verdad |
| ¿Relación entre dos? | Scatter con pocos puntos o tabla | Líneas de tendencia inventadas |
| ¿Un progreso/KPI? | Big number + sparkline o barra | Gráfico completo para un dato |

- Un gráfico = **una idea**. Si necesitas comparar cinco métricas, usa tarjetas de
  KPI o pantallas separadas, no cinco ejes.
- Empieza en cero en barras y áreas; los ejes truncados pueden mentir. Si usas
  zoom, indícalo.
- Sin doble eje Y, sin 3D, sin shadows/bevels, sin gradientes decorativas, sin
  animaciones en bucle.
- Con pocos datos (<5), considera lista/tabla en vez de gráfico; el número con
  etiqueta es más claro.

## Layout y estética móvil

- Título claro + subtítulo con periodo/fuente; unidad visible (€, %, km) y formato
  local con `Intl`/`tabular-nums`.
- Pocas marcas y etiquetas: 3–5 ticks máximo; gira o reduce etiquetas sin volverlas
  ilegibles; evita solapamiento.
- Rejilla horizontal fina y discreta (`border`); sin rejilla vertical salvo
  necesidad; sin caja alrededor de cada gráfico si la sección ya delimita.
- Un solo acento para la serie principal; series secundarias con gris/tonos de
  `inkSecondary` y patrones si compiten con daltonismo. Nada de paletas arcoíris.
- Colores del tema (claro/oscuro) y contraste ≥3:1 para trazos/barras; texto con
  contraste AA. Verifica en ambos temas.
- Deja aire: el gráfico no toca los bordes; altura mínima 180–220 pt y responsive
  al ancho; en landscape/tablet reconsidera el layout.
- En RTL, el eje temporal puede seguir LTR (fechas/dirección del idioma según
  convención del producto) pero etiquetas y leyenda se localizan; prueba.

## Interacción táctil

- **Tap** selecciona una serie/punto y muestra un tooltip/detalle anclado cerca del
  dedo, sin tapar el punto; un segundo tap o tocar fuera lo cierra. No hay hover.
- Línea/crosshair: arrastre sobre el gráfico para inspeccionar valores con
  `selection` haptic sutil opcional; no cambies el layout al mostrar el tooltip.
- Leyenda interactiva (toggle de series) solo si aporta; botones ≥44 pt y estado
  accesible; no dependas de ella para entender el gráfico.
- Si hay zoom/pan, que sea con intención y con botón de reset; no pelees con el
  scroll vertical de la pantalla.
- `useReducedMotion`: sin animaciones de entrada de barras/puntos ni transiciones
  largas; muestra el resultado final.

## Estados y datos

- `loading`: skeleton con la forma del gráfico (no spinner centrado); datos
  parciales con indicador ("datos hasta hoy") y sin inventar huecos.
- `empty`: explica por qué no hay datos y qué hacer (cambiar rango, crear el
  primero); no dibujes un gráfico plano vacío sin explicación.
- `error`: qué falló + reintentar; conserva el rango seleccionado.
- Un solo rango/filtro por pantalla; opciones de rango con segmented/chip
  accesible; conserva la selección al volver del detalle.
- Data volume: downsample/agrega puntos para móvil (p. ej. ≤100 puntos visibles);
  no pases 10 000 puntos a SVG.
- Si el gráfico muestra datos sensibles, evita copiar al portapapeles/notificaciones
  (ver `seguridad-privacidad.md`).

## Accesibilidad

- Título y resumen textual del insight ("Ventas subieron 12 % vs. mes anterior");
  el gráfico no es la única fuente.
- Tabla o lista equivalente accesible (valores por periodo/categoría) detrás de
  "Ver datos" o directamente debajo si el dominio lo pide.
- Serie distinguible sin color: patrones/líneas discontinuas, etiquetas directas,
  símbolos; contraste ≥3:1 de trazos.
- Elementos enfocables con label/valor al seleccionar puntos; anuncia el valor
  seleccionado con `AccessibilityInfo.announceForAccessibility` sin spam.
- Gráficos decorativos ocultos al lector (`accessibilityElementsHidden`); los
  informativos nunca dependen solo de la imagen.

## Rendimiento y librerías

- Prefiere una librería mantenida con soporte de Reanimated/Skia del proyecto
  (p. ej. victory-native, gifted-charts, react-native-svg/Skia según el repo).
  No añadas dos librerías de gráficos.
- Limita animaciones/Reanimated a datos visibles; memoiza series y formateadores;
  evita recalcular escalas en cada render.
- Mide FPS con scroll y cambio de rango en dispositivo medio; libera recursos al
  salir de la pantalla.

## Qué evitar

- Tarta 3D, gradientes decorativos, sombras, iconos gigantes sin datos.
- Ejes sin unidad, escalas truncadas sin indicación, doble eje.
- Gráficos que solo se entienden con hover; leyendas minusculas imposibles de tocar.
- Exceso de color/acentos; series que solo se distinguen por un color parecido.
- Animaciones infinitas que no explican estado; gráficos decorativos en el
  dashboard sin acción.
- Datos de ejemplo sin etiquetar en producción o cifras inventadas.

## Checklist

- [ ] Un mensaje por gráfico; tipo adecuado a la pregunta y sin 3D/gradientes.
- [ ] Unidades/periodo/localización visibles; eje base honesto; pocas etiquetas.
- [ ] Paleta del tema, sin depender solo del color; contraste medido en claro/oscuro.
- [ ] Interacción táctil con tooltip/detalle, sin hover; leyenda operable si existe.
- [ ] Estados loading/empty/error/parcial con acción y sin datos falsos.
- [ ] Título, resumen y tabla/lista alternativa accesible.
- [ ] Puntos limitados/agregados; rendimiento medido en dispositivo real.
- [ ] Reduced motion respetado; RTL y texto grande probados.
