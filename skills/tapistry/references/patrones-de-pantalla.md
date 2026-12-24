# Patrones de pantalla móvil

Reglas por patrón. Los valores concretos (debounce, tamaño de página, umbral de
virtualización) son defaults ajustables al proyecto. Aplica las decisiones de
opciones, agrupación y progreso de [`leyes-ux.md`](leyes-ux.md).

## Lista

- Lista virtualizada (FlashList/SectionList); nunca `ScrollView` para listas largas.
- Filas de 56 pt mínimo; separador con filete de 1 px; sin tarjetas con sombra.
- Encabezado fijo o sticky; opcional búsqueda y filtros.
- **Filtros:** en sheet o chips removibles; estado en navegación/estado local.
  Búsqueda con debounce 250–300 ms.
- **Paginación:** infinite scroll con umbral (~50 % de la lista) o paginación
  explícita; mantén la posición al volver.
- **Pull-to-refresh** con indicador nativo; haptic ninguno.
- Distingue **"sin datos"** (vacío inicial) de **"sin resultados de filtro"**; ambos
  con mensaje y acción de recuperación.
- Press feedback en fila si navega; haptic `light`.
- Swipe solo para acciones secundarias; alternativa accesible en menú.
- Contadores/títulos con truncación; skeleton con la forma de las filas.

## Detalle

- Cabecera con back y acciones (overflow si >2); título truncado de forma elegante.
- Secciones con encabezados claros; no metas todo en una card.
- Se abre como push en el stack (con url/ruta real si hay deep link); no en drawer.
- Si hay una acción primaria, barra inferior fija con safe area; el contenido
  scrollea por debajo sin taparse.
- Preserva scroll al volver a la lista; invalida solo lo necesario tras mutaciones.
- Estado de carga con skeleton; error con reintento; sin permiso con explicación.

## Formulario

- Stack: React Hook Form + Zod (o equivalentes del proyecto).
- Label visible encima del campo; placeholder solo como ejemplo, no como etiqueta.
- Teclado: `KeyboardAvoidingView`/`automaticallyAdjustKeyboardInsets`; `inputMode`,
  `autoComplete`, `textContentType`, `returnKeyType` correctos; foco salta al
  siguiente campo.
- Validación al salir del campo y al enviar; resumen de errores accesible al inicio
  si hay varios.
- Errores mapeados a su campo (servidor incluido); texto + icono, no solo borde.
- Botón submit: ancho completo en móvil, loading estable, disabled si no hay cambios
  o mientras envía.
- **Protección de cambios sin guardar** al volver (confirmación).
- Tras enviar: navega o muestra éxito con `notificationAsync(Success)`; no cierres
  sin confirmación visible.
- Un formulario largo: divide en pasos breves o secciones; guarda progreso si aplica.
- Cierre del teclado: tocar fuera sin bloquear scroll; no pierdas datos.

## Dashboard móvil

- Un KPI destacado + máximo 4 datos en rejilla de 2 columnas; una sola fuente por
  cifra (misma función pura para lista, gráfico y exportación).
- Gráficos simples (barras, línea corta, anillo); ejes con unidad y etiqueta legible;
  resumen accesible + tabla alternativa.
- No apiles tarjetas; usa separadores y jerarquía.
- Estado vacío del dashboard con acción para crear datos.

## Onboarding y permisos

- Máximo 3 pasos; cada uno con una idea; se puede omitir.
- No pidas permisos al abrir: pídelos en contexto cuando se usan, con explicación
  breve.
- Sin datos falsos ni cifras inventadas.
- CTAs claros: "Empezar", "Saltar" (solo si no rompe la tarea).

## Ajustes

- Lista agrupada por secciones con encabezados; separadores finos; sin cards.
- Toggle con efecto inmediato + haptic `light`; si requiere guardado, indícalo.
- Acciones destructivas al final, separadas, en color danger y con confirmación.
- Valores de fila a la derecha; chevron si navega.
- Abre sub-pantallas en stack; no drawers.

## Búsqueda

- Pantalla o barra de búsqueda dedicada; foco automático con teclado abierto.
- Debounce 250–300 ms; muestra resultados por categoría si aplica.
- Búsquedas recientes como chips; botón limpiar; estado "sin resultados" con sugerencia.
- No despides la pantalla al tocar un resultado: navega y al volver conserva la query.

## Sheets y modales

- Sheet para tareas cortas/opcionales (filtros, picker, detalle rápido).
- Modal full-screen solo si tiene ruta propia o flujo profundo.
- Nada de modal como primera opción para un formulario simple.
- El sheet tiene título, cierre, safe area y arrastre; no anida sheets.

## Estados de datos

| Estado | Patrón |
| --- | --- |
| Carga | Skeleton con forma real; no spinner centrado |
| Vacío inicial | Icono sobrio, mensaje, CTA para crear |
| Sin resultados | Mensaje de filtro + "Limpiar filtros" |
| Error | Mensaje claro + "Reintentar"; preserva datos si es refresco |
| Sin permiso | Explica qué falta y cómo obtenerlo; sin botón falso |
| Offline | Banner discreto + datos en caché; reintento al volver |
| Éxito | Feedback visual breve + haptic `Success`; no toast si es obvio |

## Checklist del patrón

- [ ] Tarea primaria alcanzable con una mano y un foco claro.
- [ ] Todos los estados existen y se anuncian accesiblemente.
- [ ] Press feedback y haptic según `tacto.md`.
- [ ] Scroll largo virtualizado; posición preservada al volver.
- [ ] Safe areas y teclado manejados.
- [ ] Texto grande y reduced motion verificados.
