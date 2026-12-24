# Glosario

Nombres canónicos usados en toda la skill (se mantienen en inglés dentro de la
documentación en español para evitar ambigüedad y mantener consistencia).

## Diseño visual

| Término canónico | Significado en esta skill |
| --- | --- |
| **Whitespace** | Espacio en blanco activo que agrupa, separa y da respiro |
| **Hierarchy** | Orden de lectura y énfasis; un foco primario por pantalla |
| **12-column grid** | Rejilla de 12 columnas con márgenes y gutter consistentes |
| **Contrast** | Diferencia tonal (WCAG) y de jerarquía (tamaño/peso/espacio) |
| **Consistency** | Mismos tokens, componentes, tacto, motion y copy en toda la app |
| **Design system** | Tokens + componentes + reglas documentadas del proyecto |
| **Token** | Valor semántico (color, espacio, radio, motion) en vez de valor suelto |
| **Elevation** | Nivel de sombra/borde; borde **o** sombra, nunca ambos a la vez |
| **Dynamic Type** | Escalado de texto del sistema; el layout debe soportarlo |
| **Reduced motion** | Preferencia del usuario para eliminar movimiento no esencial |
| **Handoff** | Paso de tokens, componentes y estados del diseño a código y pruebas |
| **Prototype** | Modelo navegable para validar interacciones antes de programar |

## Leyes de UX

| Término canónico | Significado en esta skill |
| --- | --- |
| **Pregnancia** (Gestalt) | El cerebro simplifica estímulos; diseña para la interpretación con menos esfuerzo |
| **Hick** | Más opciones/complejidad alargan la decisión; limita y jerarquiza opciones |
| **Tesler** | La complejidad irreducible se mueve al sistema/defaults, no se esconde rompiendo funcionalidad |
| **Proximidad** (Gestalt) | Lo cercano se percibe como grupo; la distancia agrupa y separa |
| **Posición serial** | Se recuerda mejor el primer y el último elemento de una serie |
| **Fitts** | El tiempo/error de alcanzar un objetivo depende de su tamaño y distancia |
| **Parkinson** | La tarea se expande hasta llenar el tiempo disponible; acorta pasos y esperas |
| **Aislamiento** (Von Restorff) | Destaca el elemento que difiere del resto; un solo foco por pantalla |
| **Pareto** (80/20) | ~20 % de causas genera ~80 % de resultados; prioriza ese 20 % |
| **Zeigarnik** | Las tareas incompletas se recuerdan y motivan a terminarse |
| **Miller** | La memoria de trabajo maneja ~5–7 chunks; agrupa y trocea |
| **Jakob** | Los usuarios prefieren lo familiar: convenciones de plataforma y patrones conocidos |

Detalle y aplicación móvil en [`leyes-ux.md`](leyes-ux.md).

## Componentes y patrones

| Término canónico | Significado en esta skill |
| --- | --- |
| **Tab Bar** | Barra inferior de navegación de nivel superior, 3–5 tabs |
| **Bottom sheet** | Panel deslizable inferior para tareas cortas/contextuales |
| **Swipe Cards** | Mazo de cartas arrastrables para decidir una a una |
| **Onboarding Carousel** | Carrusel breve de orientación en el primer uso |
| **Floating Action Button (FAB)** | Botón flotante de una única acción primaria |
| **Snackbar** | Aviso breve inferior con acción opcional (p. ej. Deshacer) |
| **Toast** | Sinónimo de Snackbar; aviso no bloqueante y auto-dismiss |
| **Dialog** | Confirmación crítica; no es un contenedor de formularios |
| **Badge** | Etiqueta breve de estado o categoría, con texto además del color |
| **Tooltip** | Ayuda contextual breve; nunca para acciones ni datos críticos |
| **Skeleton** | Placeholder con la forma del contenido final durante la carga |
| **Accordion** | Sección colapsable que expande contenido y empuja lo siguiente |
| **InlineAlert** | Aviso contextual no flotante con variantes info/success/warning/error |
| **Feature card** | Tarjeta con icono/imagen, título, texto y acción |
| **List item** | Fila de lista con altura mínima y separador |

## Tacto y movimiento

| Término canónico | Significado en esta skill |
| --- | --- |
| **Press-in** | Estado al primer contacto (90 ms, scale 0.97, opacity 0.92) |
| **Press-out** | Soltar/cancelar; retorno con spring |
| **Press state** | Conjunto pressed/pressed-out de un control |
| **Haptic feedback** | Vibración discreta según el mapa de `tacto.md` |
| **Selection haptic** | Haptic de tab, chip, segmento o picker |
| **Spring** | Animación física para soltar controles y sheets |
| **Moment** | Único gesto autoral de movimiento por pantalla como máximo |

## Accesibilidad y plataforma

| Término canónico | Significado en esta skill |
| --- | --- |
| **Touch target** | Área táctil real: ≥44 pt iOS / ≥48 dp Android |
| **Hit slop** | Ampliación invisible del área táctil en iconos pequeños |
| **Safe area** | Zona libre de notch, home indicator y barras del sistema |
| **Insets** | Márgenes que compensan las barras/sistema (useSafeAreaInsets) |
| **VoiceOver / TalkBack** | Lectores de pantalla de iOS y Android |
| **RTL** | Dirección derecha-izquierda (árabe, hebreo) |
| **Edge-to-edge** | Contenido bajo las barras del sistema en Android moderno |

## Escritura en este repo

- **Tab Bar** (dos palabras, mayúsculas) · **Bottom sheet** (minúscula en sheet) ·
  **Swipe Cards** · **Onboarding Carousel** · **Floating Action Button (FAB)**.
- En prosa: **press state**, **haptic feedback**, **reduced motion**, **safe area**.
- No usar "bottom-sheet", "tabbar", "swipe card" en singular cuando se nombra el
  patrón; mantén la tabla de arriba como referencia.
