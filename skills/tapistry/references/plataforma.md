# Plataforma iOS y Android

Las convenciones nativas forman parte del tacto: un usuario siente que una app
"es correcta" cuando respeta las reglas de su sistema. Comparte la mayor parte
del diseño y adapta solo lo que el sistema espera. La ley de Jakob (preferir lo
familiar) está detallada en [`leyes-ux.md`](leyes-ux.md).

## Tabla comparativa

| Aspecto | iOS (HIG) | Android (Material 3) |
| --- | --- | --- |
| Fuente | SF Pro (sistema) | Roboto (sistema) |
| Target mínimo | 44 pt | 48 dp |
| Estado pressed | Cambio de opacidad/tono; sin ripple | Ripple nativo (`android_ripple`) + estado |
| Back | Swipe desde el borde + botón back | Botón/gesto back + predictive back |
| Transición | Push/pop lateral | Fade / shared axis |
| Header | Título centrado o large title | Título a la izquierda |
| Haptics | `UIImpactFeedbackGenerator`/selection/notification | `HapticFeedbackConstants`/vibration API |
| Barras | Safe area notch + home indicator (34 pt) | Edge-to-edge API 35+; insets de sistema |
| Elevación | Sombra sutil | Tonos dinámicos/elevation; evita imitar sombras iOS |
| Picker | Wheel/sheet | Bottom sheet / diálogo M3 |
| Superficies | Claras, separadores finos | Tonal surfaces; bordes sutiles |

## iOS

- Respeta el swipe-back de borde; no añadas overlays que lo bloqueen.
- Large title en pantallas de nivel superior si el producto lo permite; colapsa al
  scrollear.
- Sheet con detents (`medium`/`large`), grabber visible y swipe para cerrar.
- Contenido bajo el home indicator con inset; barra de acción sobre la safe area.
- Límites de selección/texto: usa `selectable` con intención, no por defecto.
- Haptics discretos; el usuario iOS espera trayectoria física y poco ruido.

## Android

- **Edge-to-edge** (API 35+): consume insets (`useSafeAreaInsets`) en barras y
  contenido; no pintes texto bajo la barra de estado/navegación sin padding.
- Ripple en superficies táctiles: `Pressable.android_ripple` o Material `Button`;
  combínalo con el press state de escala si el proyecto lo hace, sin duplicar ruido.
- Predictive back/gesture: no interceptes `BackHandler` salvo confirmación real;
  anima la salida si puedes (predictive back).
- Material 3: superficies tonales, corners consistentes, tipografía Roboto; color
  dinámico opcional solo si el proyecto lo pide.
- Bottom sheet M3 para tareas cortas; diálogo M3 para confirmación.
- La barra de navegación/gesto de sistema se respeta con padding inferior.

## Código compartido

- Usa `Platform.select` **solo** para diferencias reales de comportamiento (back,
  ripple, haptics, insets); no para crear dos apps con pieles distintas.
- Tokens y sistema visual compartidos; variantes por plataforma solo cuando la
  convención lo exige.
- Detecta plataforma en archivos `*.ios.tsx`/`*.android.tsx` si el comportamiento
  diverge mucho; mantén la API común del componente.
- Fuentes: usa el sistema; si la marca exige una fuente propia, empaquétala y
  pruébala con Dynamic Type y Android.

## Tamaños y orientación

- Diseña primero para 375–390 pt de ancho; verifica 320 (mínimo operable), 430 y,
  si aplica, tablet.
- Landscape solo si el producto lo soporta; si no, bloquea/ajusta con intención.
- Prueba en pantallas pequeñas y con notch/islas (safe areas superiores).

## Teclado y entrada

- iOS: `KeyboardAvoidingView` con `behavior="padding"`, `automaticallyAdjustKeyboardInsets`
  en ScrollView; teclado no tapa el campo activo.
- Android: ajuste nativo (`windowSoftInputMode="adjustResize"`) y edge-to-edge
  considerado; prueba en ambos.
- Selector de fecha/hora: usa nativo (wheel/calendario) o sheet coherente.
- Comparte `inputMode`, `autoComplete` y `textContentType` correctos por plataforma.

## Permisos

- Pide permisos en contexto (cámara al escanear, ubicación al usar el mapa), con
  explicación breve antes del diálogo del sistema.
- Maneja denegado/no preguntar: explica cómo activarlo en Ajustes y ofrece un fallback.
- No bloquees toda la app por un permiso opcional.

## Tablets, foldables y multiwindow

- **Breakpoints:** móvil compacto 320–430; tablet 768+; pantallas grandes 1024+.
  El layout cambia de estructura (más columnas, paneles), no solo se estira.
- Usa el **12-column grid** (`fundamentos-visuales.md`): en tablet reparte 6/6 o
  4/4/4, márgenes 24–32 y ancho máximo de texto (680–720) y de dashboard (≈1200).
- **Tablet:** considera layout de dos paneles (lista + detalle) si el dominio lo
  pide; si no, una columna centrada con márgenes amplios.
- **Foldable/multiwindow:** escucha `useWindowDimensions` y redimensiona sin
  romper; evita asumir orientación fija; prueba plegado/desplegado y split-screen.
- **Landscape:** si no hay diseño específico, mantén la tarea usable y no bloquees
  la orientación sin razón; alturas no deben cortar contenido.
- **Teclado/ratón externo:** foco visible, hover opcional discreto, targets que
  siguen siendo táctiles; `Escape` cierra overlays.
- En Android, edge-to-edge y barras siguen aplicando; en tablet comprueba insets
  laterales (algunos dispositivos los usan para navegación).

## Checklist

- [ ] Target 44/48 y feedback pressed nativo en cada plataforma.
- [ ] Back/swipe del sistema funciona sin bloqueos innecesarios.
- [ ] Insets/safe areas correctos en ambas, incluido Android edge-to-edge.
- [ ] Haptics coherentes con la plataforma.
- [ ] Teclado no tapa campos en iOS ni Android.
- [ ] Header/transiciones respetan convenciones nativas.
- [ ] Permisos pedidos en contexto y con fallback.
