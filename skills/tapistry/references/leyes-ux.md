# Leyes de UX aplicadas a móvil

Las leyes de UX son heurísticas basadas en cómo percibimos, decidimos y
recordamos. No son dogma: se aplican al brief y al dominio, se verifican en
dispositivo y no justifican patrones oscuros ni spam. Esta referencia traduce las
12 leyes clásicas a decisiones concretas de interfaz móvil; complementa
[`fundamentos-visuales.md`](fundamentos-visuales.md), [`componentes.md`](componentes.md)
y [`patrones-de-pantalla.md`](patrones-de-pantalla.md).

| # | Ley | Idea en una línea |
| --- | --- | --- |
| 1 | **Pregnancia** (Gestalt) | El cerebro simplifica y agrupa; diseña para la interpretación con menos esfuerzo |
| 2 | **Hick** | Más opciones y complejidad = más tiempo para decidir |
| 3 | **Tesler** | La complejidad irreducible existe: muévela al sistema, no la escondas |
| 4 | **Proximidad** (Gestalt) | Lo cercano se percibe como un grupo; lo separado, como otro |
| 5 | **Posición serial** | Se recuerda mejor el primer y el último elemento de una serie |
| 6 | **Fitts** | El tiempo de alcanzar un objetivo depende de su distancia y tamaño |
| 7 | **Parkinson** | La tarea se expande hasta llenar el tiempo disponible |
| 8 | **Aislamiento** (Von Restorff) | Destaca solo lo que difiere del resto |
| 9 | **Pareto** | ~20 % de causas genera ~80 % de resultados |
| 10 | **Zeigarnik** | Las tareas incompletas se recuerdan y motivan a terminarse |
| 11 | **Miller** | La memoria de trabajo maneja ~5–7 chunks a la vez |
| 12 | **Jakob** | Los usuarios prefieren lo familiar y las convenciones conocidas |

## 1. Pregnancia (Gestalt)

**Idea:** el cerebro tiende a simplificar estímulos complejos y a percibir la forma
más simple posible; la interpretación con menos esfuerzo cognitivo gana.

**En móvil:**

- Una pantalla = un mensaje y un foco primario; si hay dos ideas compitiendo,
  divide en secciones o pasos.
- Agrupa elementos relacionados en bloques claros (tarjeta/filete/sección) y evita
  ruido decorativo: iconos, líneas y badges que no comunican se quitan.
- Prefiere formas cerradas y estructuras predecibles (misma alineación, mismos
  márgenes); una silueta ambigua obliga a pensar.
- En formularios, agrupa campos del mismo tema y oculta lo avanzado tras una
  acción clara ("Opciones avanzadas").
- Aplica la pasada de sustracción: si algo no ayuda a comprender o actuar, elimínalo.

**Evita:** todo en negrita/acentos, iconos decorativos, tarjetas dentro de tarjetas,
textos largos sin títulos ni separación, layouts que requieren adivinar dónde tocar.

Relacionado: [`direccion-de-arte.md`](direccion-de-arte.md),
[`fundamentos-visuales.md`](fundamentos-visuales.md).

## 2. Hick

**Idea:** el tiempo de decisión crece con el número y la complejidad de las
alternativas. Menos opciones, mejor elegidas, deciden más rápido.

**En móvil:**

- Máximo 3–5 opciones en una barra de navegación, 2–4 en un segmented/chips, 1
  acción primaria por bloque visible; el resto va en secundario o menú.
- Usa **defaults inteligentes** (la opción más común preseleccionada) y "recomendado"
  cuando el dominio lo permite; el usuario puede cambiarlo.
- **Progressive disclosure:** muestra lo básico primero; detalles, filtros avanzados
  y ajustes secundarios en un sheet o pantalla aparte.
- En acciones destructivas o de varios pasos, separa las decisiones (no un modal con
  6 botones); agrupa por intención.
- Si el usuario es experto, recuerda sus preferencias o atajos para reducir su coste
  de decisión; no asumas que todos son expertos.

**Evita:** menús con 10 acciones del mismo peso, diálogos con "Aceptar/Cancelar/
Aplicar/Guardar/Cerrar", formularios con todos los campos opcionales abiertos,
preguntar algo que ya se sabía o se puede inferir.

Relacionado: [`componentes.md`](componentes.md) (Button, SegmentedControl, Sheet),
[`formularios.md`](formularios.md), [`overlays.md`](overlays.md).

## 3. Tesler (conservación de la complejidad)

**Idea:** todo sistema tiene una complejidad irreducible; simplificar está bien
hasta que rompe la funcionalidad. La complejidad no desaparece: se mueve a otro
sitio (sistema, default, automatización) o al usuario.

**En móvil:**

- Distingue **complejidad esencial** (datos/reglas que hacen útil el producto) de
  **complejidad accidental** (pasos, campos o controles que no aportan).
- Mueve complejidad al sistema: defaults sensatos, autocompletado/autofill, detección
  de ubicación, recordar preferencias, validación en servidor con mensajes claros.
- No recortes funciones necesarias solo para ver la pantalla "limpia"; divídelas en
  pasos o secciones (ver Miller y Hick).
- Si un campo se puede inferir, infiérelo y permite editarlo después; no lo pidas
  de nuevo.
- "Modo ligero" de la skill: simplifica la entrega sin eliminar estados ni reglas
  de tacto/accesibilidad.

**Evita:** eliminar campos obligatorios y romper el flujo, esconder requisitos
legales/datos en un "después", o usar un wizard para saltarse la validación real.

Relacionado: [`formularios.md`](formularios.md), [`datos-y-estado.md`](datos-y-estado.md).

## 4. Proximidad (Gestalt)

**Idea:** los objetos próximos entre sí se perciben como un grupo; la distancia
separa y crea jerarquía sin necesidad de líneas.

**En móvil:**

- Usa la escala de espacio: lo relacionado 8–12, grupos separados 24–32, márgenes
  16–20. El aire es la primera herramienta de agrupación.
- Agrupa por espacio **y** por encabezado/forma; el color es apoyo, no la única
  señal. No pongas juntos un título y un control que no tienen relación.
- Una acción destructiva va separada del resto y al final de la sección.
- En filas con leading/trailing, el espacio y el separador sangrado indican qué
  pertenece a cada ítem.
- En ajustes, agrupa por secciones con encabezado y separador fino; no mezcles
  apariencia, cuenta y datos.

**Evita:** separar con huecos enormes y luego compensar con líneas; agrupar por
color únicamente; acciones críticas pegadas a acciones frecuentes.

Relacionado: [`fundamentos-visuales.md`](fundamentos-visuales.md) (Whitespace),
[`patrones-de-pantalla.md`](patrones-de-pantalla.md) (Ajustes).

## 5. Posición serial

**Idea:** en una serie se recuerda mejor lo primero y lo último (y lo que destaca
visualmente); lo del medio tiende a olvidarse.

**En móvil:**

- Coloca lo crítico en los **extremos**: primer ítem de una lista/menú o última
  posición con CTA sticky/barra inferior; no entierres la acción principal entre
  otras iguales.
- En listas largas, ordena por relevancia: lo más importante arriba; lo destructivo
  o administrativo al final y separado.
- En onboarding/pasos, el primer paso debe captar el valor y el último cerrar con
  la acción esperada ("Empezar").
- Los tabs de los extremos se recuerdan mejor que los del centro; si hay una sección
  clave, considera primer/último lugar o un acceso directo.
- En un bottom sheet, el título/acción principal arriba y la acción de cierre abajo
  con safe area; evita enterrar el CTA en scroll.

**Evita:** poner 10 acciones equivalentes en fila y esperar que el usuario
encuentre la correcta; esconder la acción primaria en el medio de un formulario.

Relacionado: [`navegacion.md`](navegacion.md),
[`patrones-de-pantalla.md`](patrones-de-pantalla.md) (Detalle, Lista).

## 6. Fitts

**Idea:** el tiempo/error de alcanzar un objetivo depende de su tamaño y distancia;
objetivos pequeños y lejanos son más difíciles.

**En móvil:**

- Objetivo táctil mínimo **44 pt iOS / 48 dp Android**; iconos pequeños con
  `hitSlop`; separación mínima 8 entre targets.
- **Zona del pulgar:** acción principal y frecuente al alcanzable con una mano
  (parte inferior/media), no en la esquina superior; en pantallas grandes considera
  barra inferior o FAB al alcance.
- Junta la acción con su campo: el submit va junto al último campo/bloque, no a
  kilómetros ni escondido tras el teclado.
- Los controles dentro de un flujo deben estar cerca del lugar donde termina la
  interacción anterior (cadena de foco, "Siguiente" al final del paso).
- Un target visual puede ser pequeño si el área real es amplia; no sacrifiques
  separación por meter más filas.

**Evita:** iconos de 20 px sin hit area, botones de cerrar en la esquina lejana para
acciones frecuentes, CTAs diminutos al pie de una página larga sin sticky, tocar
dos acciones vecinas con umbral ambiguo.

Relacionado: [`accesibilidad.md`](accesibilidad.md),
[`fundamentos-visuales.md`](fundamentos-visuales.md), [`tacto.md`](tacto.md).

## 7. Parkinson

**Idea:** una tarea se dilata hasta ocupar todo el tiempo disponible. Si das más
tiempo o esperas innecesarias, el usuario tarda más y abandona.

**En móvil:**

- Acorta la tarea: menos pasos, defaults, autofill y acciones directas; mide el
  tiempo real de los flujos críticos.
- No añadas esperas artificiales, splash largos, timers falsos ni animaciones que
  retrasan la acción (respetar el press feedback y las transiciones del sistema).
- Muestra feedback inmediato y progreso en tareas que tardan; el usuario no debe
  preguntarse si el botón funcionó.
- En onboarding/permisos, no alargues con pasos que no aportan; en formularios
  largos, permite guardar y continuar donde quedó.
- La carga en segundo plano debe seguir disponible; no bloquees la interacción con
  un spinner centrado si puedes mostrar skeleton/contenido.

**Evita:** "Cargando..." eterno sin estado, retrasar la navegación con animaciones
de 1 s, pedir 5 confirmaciones para una acción reversible, forzar esperas para
"simular realismo".

Relacionado: [`rendimiento.md`](rendimiento.md), [`copy.md`](copy.md),
[`ciclo-de-vida.md`](ciclo-de-vida.md).

## 8. Aislamiento (Von Restorff)

**Idea:** en un grupo de elementos similares se recuerda el que difiere del resto.
Si todo destaca, nada destaca.

**En móvil:**

- Un solo foco visual y **un solo primary** por pantalla/bloque; un solo acento
  (~10 % de superficie) y un solo elemento "especial" por grupo.
- Diferencia con tamaño, peso, forma, posición o patrón además de color; no uses
  solo el color (también por accesibilidad).
- El elemento destacado debe ser el que importa para la tarea: acción primaria,
  dato clave o advertencia, no decoración.
- En listas, si una fila es crítica (error, no leída, destacada), que sea la única
  con ese tratamiento; no pongas badges de colores en todas.
- Estado seleccionado/activo con indicador claro y único; el resto en reposo.

**Evita:** varios botones rellenos, múltiples acentos/badges compitiendo, resaltar
todo con negrita o colores de marca, usar el mismo énfasis para primary y
secundario.

Relacionado: [`tokens.md`](tokens.md), [`componentes.md`](componentes.md),
[`graficos.md`](graficos.md).

## 9. Pareto (80/20)

**Idea:** aproximadamente el 20 % de las causas produce el 80 % de los resultados;
enfoca el esfuerzo en ese 20 %.

**En móvil:**

- Identifica los **flujos, acciones, pantallas o errores** que generan el mayor
  valor o abandono y prioriza su calidad de tacto, estados, accesibilidad y
  rendimiento (enlaza con el triaje P0–P3 de `SKILL.md`).
- En dashboards, destaca el KPI que de verdad mueve la decisión; en analytics,
  instrumenta los eventos que permiten encontrar ese 20 %.
- Audita: ¿qué pocas pantallas reciben la mayoría de los toques? Invierte ahí;
  no pulas por igual un flujo raro y el core.
- En performance, mide el arranque y el flujo crítico primero; el resto después.
- Usa la ley para **priorizar**, no para ignorar casos minoritarios con riesgo
  legal/accesibilidad (esos nunca se "recortan" por frecuencia).

**Evita:** rediseñar todo por igual, añadir features por moda sin medir su uso,
optimizar micro-detalles de una pantalla que casi nadie usa mientras el flujo
principal falla.

Relacionado: [`analytics-y-observabilidad.md`](analytics-y-observabilidad.md),
[`qa-y-compatibilidad.md`](qa-y-compatibilidad.md), `SKILL.md` (triaje).

## 10. Zeigarnik

**Idea:** las tareas incompletas o interrumpidas se recuerdan más y generan
tensión para completarse; las terminadas se olvidan antes.

**En móvil:**

- Muestra **progreso visible**: "Paso 2 de 4", barra/indicador, checklist con
  elementos completados y pendientes.
- Permite **reanudar donde se quedó**: borrador guardado, "Continuar" en dashboards,
  onboarding retomable, formulario con datos conservados al volver.
- Divide tareas largas en subobjetivos alcanzables (ver Miller) y celebra el
  progreso de forma sobria (estado + haptic `Success`, sin ruido).
- Recordatorios de tareas pendientes solo con consentimiento y en contexto, con
  frecuencia contenida; nunca como spam ni patrones oscuros de urgencia falsa.
- Un estado vacío puede invitar a iniciar una tarea concreta ("Crea tu primer
  proyecto") pero sin bloquear la exploración.

**Evita:** progreso falso o barras que no corresponden a datos reales, forzar
onboarding obligatorio, notificaciones de culpa/urgencia artificial, ocultar el
botón de terminar para alargar la sesión.

Relacionado: [`formularios.md`](formularios.md) (multi-paso y borradores),
[`patrones-interaccion.md`](patrones-interaccion.md) (Onboarding),
[`notificaciones-y-permisos.md`](notificaciones-y-permisos.md).

## 11. Miller

**Idea:** la memoria de trabajo retiene unos 7±2 elementos (chunks); más
información de golpe abruma y se procesa peor.

**En móvil:**

- Agrupa la información en bloques de **5–7 elementos como máximo**; si hay más,
  secciones, paginación, búsqueda o pasos.
- Usa **progressive disclosure**: muestra el resumen y permite expandir/abrir
  detalle; no vuelques toda la información en una sola pantalla.
- En formularios largos, split en 2–4 pasos/secciones; en menús, divide en grupos;
  en navegación, 3–5 tabs (ver Hick).
- Presenta cifras/datos en chunks cortos y legibles; usa titulares y jerarquía en
  lugar de párrafos densos.
- En onboarding, una idea por paso y máximo ~3 pasos; en listas, no más de un
  nivel de énfasis por fila.

**Evita:** una pantalla con 20 campos, 10 tabs o 15 acciones; listas de ajustes sin
secciones; volcar todo el detalle de un pedido/documento sin quién lo lea.

Relacionado: [`componentes.md`](componentes.md), [`formularios.md`](formularios.md),
[`navegacion.md`](navegacion.md), [`patrones-de-pantalla.md`](patrones-de-pantalla.md).

## 12. Jakob

**Idea:** los usuarios prefieren interfaces que ya conocen; aprenden un patrón
nuevo solo si el beneficio es claro y la convención existente no basta.

**En móvil:**

- Respeta las convenciones de la plataforma: back/swipe iOS, back/gesture Android,
  ripple en Android, headers nativos, sheet/alert según sistema (ver
  [`plataforma.md`](plataforma.md)).
- Reutiliza los patrones del proyecto (módulo gold standard) y las librerías de UI
  existentes; no inventes un componente paralelo para lo mismo.
- Usa nombres y significados familiares: rojo/danger para destructivo, verde/éxito
  para positivo, iconos estándar (lupa, hamburguesa, chevron), copy consistente.
- Cambia una convención solo con una **razón de dominio** documentada y con
  beneficio evidente; explica el cambio si altera un flujo conocido.
- En deep links, atajos y notificaciones, usa destinos predecibles que el usuario
  ya conoce; no "secuestres" el back ni cambies el orden de navegación sin motivo.

**Evita:** reinventar tabs/drawer/modales por moda, cambiar colores semánticos
(rojo para éxito), esconder acciones estándar en gestos raros, copiar un patrón de
otra plataforma sin adaptación.

Relacionado: [`plataforma.md`](plataforma.md), [`navegacion.md`](navegacion.md),
[`direccion-de-arte.md`](direccion-de-arte.md).

## Cómo usar estas leyes

- Elige 2–3 leyes relevantes para la pantalla en lugar de "aplicar las 12" de golpe;
  las leyes se refuerzan entre sí, no se sustituyen.
- Úsalas como diagnóstico en **Evaluate/Refine**: "aquí hay sobrecarga (Miller),
  esto está buried (posición serial), este CTA está lejos del pulgar (Fitts)".
- Valídalas con una prueba real (tareas con un pulgar, lector, texto grande) y con
  los datos de `analytics-y-observabilidad.md`; no las conviertas en excusas para
  patrones oscuros o para recortar accesibilidad.
- En **Adapt** (tablet/foldable/landscape), revisa qué leyes cambian: más espacio
  para grouping (proximidad), distancias mayores (Fitts), más contenido por
  pantalla (Miller/Hick).

## Checklist

- [ ] Pregnancia: una idea por pantalla; elementos no esenciales eliminados.
- [ ] Hick: opciones por decisión limitadas, default/recomendado, avanzado oculto.
- [ ] Tesler: no se perdió funcionalidad necesaria; complejidad movida a defaults/
      automatización.
- [ ] Proximidad: grupos definidos por espacio/forma, no solo por color.
- [ ] Posición serial: lo crítico al inicio/final; CTA sticky o al alcance.
- [ ] Fitts: 44/48 + separación 8; acción principal en zona del pulgar; hitSlop.
- [ ] Parkinson: sin demoras/animaciones artificiales; tarea medida y acortada.
- [ ] Aislamiento: un solo foco/acento/primary por pantalla o bloque.
- [ ] Pareto: flujos críticos priorizados con datos; nada crítico recortado por
      frecuencia.
- [ ] Zeigarnik: progreso visible, borrador/reanudar, recordatorio no spam.
- [ ] Miller: bloques de 5–7; pasos/secciones/progressive disclosure.
- [ ] Jakob: convenciones de plataforma y patrones del proyecto respetados.
