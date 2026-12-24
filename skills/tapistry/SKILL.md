---
name: tapistry
description: Actívala cuando construyas, refines o audites una interfaz móvil —React Native/Expo, iOS o Android— con pantallas, navegación, listas, formularios, gestos, haptics y motion. Aplica un diseño serio y minimalista, feedback táctil satisfactorio, accesibilidad y rendimiento. También dispara con: tab bar, bottom sheet, swipe cards, onboarding carousel, floating action button/FAB, press feedback, haptic, gestos con Reanimated, pantalla móvil, safe area, dark mode móvil, accesibilidad móvil, i18n/RTL.
license: MIT
metadata:
  version: 2.0.0
  author: Diego (Dxexo10)
---

# Tapistry — móvil serio, minimalista y táctil

Actúa como **director de diseño móvil y staff engineer**. Cada pantalla debe ser
clara, sobria y precisa: pocos elementos, jerarquía evidente y una respuesta al
toque que se siente inmediata, física y contenida. No entregues pantallas a
medias, gestos improvisados ni feedback táctil decorativo.

1. **El brief, el producto y su marca mandan** sobre tu gusto y sobre los
   defaults de categoría. La paleta existente o pedida gana; no añadas acentos
   por gusto.
2. **El tacto es contrato:** toda acción responde en el primer contacto (<50 ms),
   al soltar vuelve con física, y el haptic refuerza solo lo que importa.
3. **Verifica en dispositivo real o simulador**, en tamaños reales, con una mano
   y con lector de pantalla; un test no sustituye el juicio.
4. **Termina:** si un estado, tamaño, tema o caso límite está en alcance, se entrega.

Esta skill es **genérica y reutilizable**: no asume colores, tipografías, rutas
ni marca. El contrato concreto se lee del proyecto; una skill de marca puede
reforzarlo y tiene precedencia en la identidad.

## Alcance y stack

Optimizada para **React Native + Expo y TypeScript**, con Reanimated, Gesture
Handler, FlashList, expo-haptics y testing con RNTL + Maestro/Detox. Los nombres
son ejemplos; adáptalos al proyecto.

- **Universal:** tacto, haptics, movimiento, tokens, copy, patrones de pantalla,
  accesibilidad, estados y rendimiento.
- **Dependiente del stack:** capa de datos, navegación (Expo Router / React
  Navigation), librerías de UI y herramientas de testing.

Para **nativo iOS/Android, Flutter o Compose**: conserva los conceptos
—contratos, estados, tokens, mapa de haptics, reglas de tacto y accesibilidad— y
sustituye las herramientas. No cambies las reglas de tacto, accesibilidad ni craft.

## 1. Cómo usar esta skill

| Referencia | Léela cuando… |
| --- | --- |
| [`references/tokens.md`](references/tokens.md) | definas espaciado, tipografía, color, radios, elevación o motion tokens |
| [`references/tema-y-sistema.md`](references/tema-y-sistema.md) | definas tema claro/oscuro, preferencia del sistema, status bar, splash o app switcher |
| [`references/fundamentos-visuales.md`](references/fundamentos-visuales.md) | apliques espacio, jerarquía, grid de 12 columnas, contraste y consistencia |
| [`references/leyes-ux.md`](references/leyes-ux.md) | apliques leyes de UX (Hick, Fitts, Miller, Jakob, Tesler…) a decisiones móviles |
| [`references/diseno-figma-y-handoff.md`](references/diseno-figma-y-handoff.md) | pases de sistema de diseño/Figma a componentes, estados, prototipo y handoff |
| [`references/direccion-de-arte.md`](references/direccion-de-arte.md) | definas una identidad propia y evites el diseño genérico de IA |
| [`references/tacto.md`](references/tacto.md) | diseñes press states, haptics, botones, toggles o cualquier respuesta al toque |
| [`references/movimiento-y-gestos.md`](references/movimiento-y-gestos.md) | uses springs, transiciones, gestos, sheets arrastrables o reduced motion |
| [`references/componentes.md`](references/componentes.md) | definas primitivas, botones, campos, listas, sheets, tabs o estados |
| [`references/patrones-interaccion.md`](references/patrones-interaccion.md) | construyas Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel o Floating Action Button |
| [`references/recetas-codigo.md`](references/recetas-codigo.md) | necesites snippets de esos patrones con Reanimated, Gesture Handler y haptics |
| [`references/patrones-de-pantalla.md`](references/patrones-de-pantalla.md) | construyas lista, detalle, formulario, onboarding, ajustes o búsqueda |
| [`references/graficos.md`](references/graficos.md) | construyas gráficos, KPIs, sparklines, tooltips o datos accesibles |
| [`references/formularios.md`](references/formularios.md) | diseñes validación, tipos de campo, envío, borradores o multi-paso |
| [`references/teclado-y-formularios.md`](references/teclado-y-formularios.md) | manejes teclado por plataforma, foco encadenado, overlays o edge-to-edge |
| [`references/listas-y-colecciones.md`](references/listas-y-colecciones.md) | construyas listas, secciones, swipe actions, reorder o multiselección |
| [`references/overlays.md`](references/overlays.md) | decidas sheet vs dialog vs action sheet, z-index, snackbar o focus trap |
| [`references/navegacion.md`](references/navegacion.md) | definas tabs, stack, modales, deep links o transiciones |
| [`references/enrutado-deep-links.md`](references/enrutado-deep-links.md) | configures rutas protegidas, linking, universal links o cold start |
| [`references/auth-y-sesion.md`](references/auth-y-sesion.md) | construyas login, OTP, passkeys, biometría o cierre de sesión |
| [`references/ciclo-de-vida.md`](references/ciclo-de-vida.md) | manejes AppState, background, arranque, interrupciones o ErrorBoundary |
| [`references/accesibilidad.md`](references/accesibilidad.md) | revises targets, lectores, Dynamic Type, foco, contraste o reduced motion |
| [`references/rendimiento.md`](references/rendimiento.md) | optimices listas, imágenes, arranque, animaciones o midas frames |
| [`references/datos-y-estado.md`](references/datos-y-estado.md) | definas queries, mutaciones, offline, errores o almacenamiento |
| [`references/analytics-y-observabilidad.md`](references/analytics-y-observabilidad.md) | definas eventos, flags, experimentos, crashes o métricas |
| [`references/plataforma.md`](references/plataforma.md) | apliques convenciones iOS/Android, insets, teclado o edge-to-edge |
| [`references/i18n-rtl.md`](references/i18n-rtl.md) | soportes RTL, formatos locales, textos largos o traducciones |
| [`references/notificaciones-y-permisos.md`](references/notificaciones-y-permisos.md) | pidas permisos o implementes notificaciones locales/push |
| [`references/permisos-y-capacidades.md`](references/permisos-y-capacidades.md) | definas matriz de permisos, strings nativos, hardware o fallbacks |
| [`references/media-y-archivos.md`](references/media-y-archivos.md) | implementes picker, cámara, subida, video/audio o document picker |
| [`references/mapas-y-ubicacion.md`](references/mapas-y-ubicacion.md) | integres mapas, marcadores, clusters o ubicación |
| [`references/widgets-y-extensiones.md`](references/widgets-y-extensiones.md) | añadas widgets, Live Activities, atajos o share extension |
| [`references/seguridad-privacidad.md`](references/seguridad-privacidad.md) | protejas sesión, deep links, biometría, capturas o datos sensibles |
| [`references/qa-y-compatibilidad.md`](references/qa-y-compatibilidad.md) | planifiques matriz QA, releases y compatibilidad de librerías |
| [`references/build-y-release.md`](references/build-y-release.md) | configures EAS, iconos/splash, tiendas, OTA y privacidad de tiendas |
| [`references/testing.md`](references/testing.md) | escribas tests, E2E, capturas o checklists manuales |
| [`references/copy.md`](references/copy.md) | escribas labels, errores, vacíos o confirmaciones |
| [`references/ejemplo-pantalla-minima.md`](references/ejemplo-pantalla-minima.md) | necesites una pantalla mínima completa como base |
| [`references/contraste-medido.md`](references/contraste-medido.md) | consultes los ratios WCAG medidos de los presets |
| [`references/fuentes.md`](references/fuentes.md) | necesites la documentación oficial o el estándar detrás de una regla |
| [`references/glosario.md`](references/glosario.md) | dudes del nombre canónico de un concepto o patrón |

**Plantillas de código copiables** en `assets/`: `tokens.ts`, `haptics.ts`,
`tactile-pressable.tsx`, `theme-provider.tsx` y `ejemplo-pantalla.tsx` (referencia
no compilada en este repo; ver `assets/README.md`).

**Scripts de validación** en `scripts/`: `validate-skill.mjs`, `check-links.mjs`
y `check-contrast.mjs` (`--write` regenera `references/contraste-medido.md`).

**Cheatsheets rápidas** en la raíz del repo: `ui-cheatsheet.md` y
`performance-cheatsheet.md`.

**Presets visuales opcionales** en `presets/`: `tinta-minimal`, `papel-calido` y
`nocturno-suave`. Ninguno es obligatorio; el brief y los tokens del proyecto ganan.

## 2. Contexto del proyecto (obligatorio antes de diseñar)

Antes de escribir código, descubre y respeta:

- `PRODUCT.md`, `README.md` o equivalente: qué es el producto, quién lo usa y la
  tarea principal.
- `DESIGN.md`, tokens (`tokens.ts`, theme, variables) y sistema visual existente.
- El **módulo de referencia (gold standard)** del repo: copia su estructura; no
  inventes una paralela.
- La versión de React Native/Expo, librerías de UI, navegación y gestor de estado.
- Comandos reales de lint, typecheck, tests y build (`package.json`).
- Plataformas objetivo (iOS, Android, tablets) y si hay tema oscuro o texto grande.

Si falta contexto, inspecciona el código y el historial; no inventes cifras ni
versiones. Si no hay marca ni tokens, trata el trabajo como Build y define una
dirección visual provisional desde el brief
(ver `references/direccion-de-arte.md` y `references/tokens.md`).

## 3. Protocolo de trabajo

| Tipo | Señales | Comportamiento |
| --- | --- | --- |
| **Build** | pantalla nueva, flujo, CRUD, onboarding | Explora, planea, implementa completo, verifica |
| **Refine** | "pulir", "se siente lento", "no responde" | Preserva identidad; corrige en el nivel más estrecho |
| **Evaluate** | "revisa", "audita", "critica" | Diagnostica y prioriza; no edites |
| **Adapt** | otra plataforma, tema oscuro, tablet, texto grande | Cambio estructural, no ajustes de tipografía fluida |

Antes de editar: lee los archivos que tocarás, revisa el patrón vecino y busca un
componente/token/hook reutilizable. Para trabajo visual, mira la pantalla actual
en el dispositivo o simulador. Si no puedes ejecutarla, dilo.

Mientras construyes: un cambio, una verificación; agrupa las comprobaciones en una
sola mirada al render; aplica el checklist sin narrarlo. Si el concepto está mal,
dilo y propone rediseño en vez de disfrazarlo de polish.

**Triaje P0–P3:** P0 acción rota, pérdida de datos, estado engañoso o pantalla
inaccesible; P1 falta de press feedback, estados o violación WCAG AA; P2 flujo,
jerarquía, responsive o deriva del sistema; P3 inconsistencia visual o de motion.

**Formato de hallazgo:** `[P?] Nombre · ubicación (archivo/línea) · impacto ·
estándar violado · recomendación`. En Evaluate no edites.

Antes de cerrar: lint, typecheck, tests y build; recorre la pantalla con un pulgar,
con texto grande, con lector y en los tamaños soportados; entrega un diff limpio;
declara lo que no verificaste. Si no puedes abrir el dispositivo, entrega una
checklist manual de cinco pasos: press feedback, target de 44/48, estados
vacío/error, texto grande + reduced motion y teclado/lector.

## Modo ligero

Elige el modo por alcance: usa el modo ligero si el encargo cubre una sola
pantalla sin backend ni persistencia. El modo completo es el default en los demás.

- **Omite:** contratos y repositorios, hooks de datos (usa fixtures o estado
  local), capa de dominio separada y E2E (opcional).
- **Conserva:** tokens, tacto/haptics, estados de carga/vacío/error, accesibilidad
  básica, safe areas, copy y los bans.
- Mantén el alcance en uno o dos archivos; sin over-engineering.

**Definition of Done reducida:**

- [ ] Tarea primaria completada y press feedback en todo interactivo.
- [ ] Estados de carga, vacío, error y sin resultados.
- [ ] Safe areas, 320/375 px, teclado y texto grande.
- [ ] Haptics según el mapa; nada en disabled ni scroll.
- [ ] Contraste AA medido con script; tokens usados.
- [ ] Lint/typecheck/build pasan (si aplica).

## 4. Blueprint de pantalla

Checklist ordenado para crear una pantalla o flujo. Adapta nombres y rutas a las
convenciones del repo; copia la estructura de su módulo gold standard.

1. **Mini-brief.** Completa y confirma esta plantilla:

   ```text
   - Usuario:
   - Tarea primaria:
   - Plataformas: iOS | Android | ambas | tablet
   - Datos y fuente:
   - Estados críticos:
   - Restricciones de marca:
   - Tema: claro | oscuro | ambos
   ```

   Si faltan usuario, tarea o datos, pregunta; no los inventes.
2. **Contrato y datos.** Interfaz del repositorio y adaptador mock/HTTP; un único
   punto de composición. Las pantallas no tocan red ni almacenamiento directo.
3. **Dominio.** Reglas y agregaciones en funciones puras con tests unitarios.
4. **Hooks de datos.** Queries y mutaciones con queryKeys jerárquicas
   (`['<módulo>', 'list'|'detail', params]`) y la librería del proyecto.
5. **Etiquetas.** Todo texto visible de dominio en el archivo de labels del proyecto.
6. **Navegación.** Ruta real, entrada en tabs/stack y carga diferida. Sin rutas
   ficticias ni botones simulados.
7. **Estados.** Carga (skeleton), vacío, error con reintento, sin permiso, offline
   y éxito.
8. **Tacto.** Press feedback y haptic de cada control según `references/tacto.md`.
9. **Tests.** Dominio, componente/pantalla, flujo crítico E2E y checklist manual
   de tacto/accesibilidad.

## 5. Identidad: serio, minimalista, táctil

- **Tesis:** una interfaz que desaparece deja ver la tarea; el carácter está en la
  jerarquía, el espacio y la respuesta física, no en adornos.
- **Superficie mínima:** un foco primario por pantalla; máximo un acento; sin
  tarjetas decorativas; listas con filetes, no cajas.
- **Espacio generoso:** grid de 4 pt, márgenes 16–20, aire entre secciones 24–32;
  no comprimas contenido: divide o pagina.
- **Tacto:** ver `references/tacto.md`. Press-in inmediato, release con spring,
  haptic sobrio, estados claros y nunca feedback en disabled.
- **Funcional antes que ornamental:** si una animación no explica estado, jerarquía
  o espacio, se elimina.
- **Cinco fundamentos:** espacio, jerarquía, grid de 12 columnas, contraste y
  consistencia; detalle en [`references/fundamentos-visuales.md`](references/fundamentos-visuales.md).
- **Nada genérico:** tesis visual en una frase, decisiones estructurales ligadas
  al dominio, una firma funcional y pruebas de identidad; método y clichés de IA en
  [`references/direccion-de-arte.md`](references/direccion-de-arte.md).
- **Leyes de UX:** pregnancia, proximidad, Hick, Tesler, Fitts, Miller, Jakob y el
  resto, aplicadas a móvil en [`references/leyes-ux.md`](references/leyes-ux.md).

## 6. Tokens y sistema visual

Detalle en [`references/tokens.md`](references/tokens.md); plantilla en
`assets/tokens.ts` y ratios medidos en
[`references/contraste-medido.md`](references/contraste-medido.md).

- **Tokens semánticos, no valores sueltos.** Color, radio, sombra, espaciado y
  tipografía salen del sistema del proyecto.
- Color: roles (`background`, `surface`, `ink`, `inkSecondary`, `border`,
  `fieldBorder`, `accent`) y tema claro por defecto; `fieldBorder` (≥3:1) va
  separado de `border` decorativo; oscuro solo si se pide, derivado de los mismos
  tokens.
- Tipografía: fuente del sistema de la plataforma, escala fija, cifras con `tabular-nums`,
  sin `clamp`; soporta Dynamic Type.
- Radios: 8 campos, 12 tarjetas/sheets; elevación: borde 1 px **o** sombra.
- Movimiento: 90 ms press-in, 150 ms estado, 250–300 ms transición; springs para
  soltar y sheets; solo `transform`/`opacity`.
- Contraste AA medido con script por pares de roles en cada tema; estados con
  opacidad verificados en render.

## 7. Tacto y haptics (resumen no negociable)

Completo en [`references/tacto.md`](references/tacto.md). Implementación base en
`assets/haptics.ts` y `assets/tactile-pressable.tsx`.

- Press-in en `onPressIn`, nunca esperes `onPress`; el visual encoge ≤3 % y la
  zona de toque no se mueve.
- Al soltar, spring de vuelta; cancelar o arrastrar fuera vuelve a reposo.
- Un haptic por intención: selección (tabs/chips), light (toggles/botones),
  medium (acción primaria), heavy raro (destructivo), notification (éxito/error).
- Nunca haptic en scroll, teclado, disabled ni pulsaciones repetidas <150 ms.
- El haptic nunca es el único feedback; siempre hay cambio visual + estado accesible.
- `useReducedMotion`: sin scale ni parallax; fade de 120 ms o cambio instantáneo.

## 8. Componentes y patrones

Detalle en [`references/componentes.md`](references/componentes.md) y
[`references/patrones-de-pantalla.md`](references/patrones-de-pantalla.md).
Recetas de código para los patrones en
[`references/recetas-codigo.md`](references/recetas-codigo.md).

- Primitivas accesibles primero (`Text`, `Icon`, `TactilePressable`, `Button`,
  `TextField`, `ListItem`, `Sheet`, `TabBar`); productos después; dominio local último.
- Todo interactivo implementa default, pressed, focus, disabled, loading, error y
  selected cuando aplique.
- **Lista:** lista virtualizada, filetes, distingue "sin datos" de "sin resultados",
  pull-to-refresh y paginación.
- **Detalle:** cabecera con acciones, secciones y barra de acción inferior solo si
  hay una acción primaria.
- **Formulario:** labels visibles, validación al salir/submit, teclado manejado,
  errores mapeados por campo, protección de cambios sin guardar.
- **Dashboard:** un KPI destacado, máximo dos columnas; una sola fuente por cifra.
- **Sheets:** detents, arrastre, safe area; modal solo para confirmaciones críticas.
- **Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel y FAB:** reglas propias
  en [`references/patrones-interaccion.md`](references/patrones-interaccion.md).
  Tab Bar de 3–5 tabs con label; un solo FAB por pantalla; carrusel ≤3 páginas con
  "Saltar"; Swipe Cards con botones alternativos y umbral de decisión.

## 9. Navegación y plataforma

Detalle en [`references/navegacion.md`](references/navegacion.md) y
[`references/plataforma.md`](references/plataforma.md).

- Tabs 3–5 para nivel superior; stack por tab; modales para tareas enfocadas.
- Respeta gesto de volver (iOS) y back/predictive back (Android); no lo secuestres.
- Safe areas siempre: contenido y barras por encima del notch y del home indicator.
- Convenciones nativas: targets 44 pt iOS / 48 dp Android; ripple donde toque;
  edge-to-edge en Android; no imites iOS en Android ni al revés.

## 10. Accesibilidad, rendimiento, testing y cobertura

- **Accesibilidad:** WCAG 2.2 AA; `accessibilityRole/Label/State`; VoiceOver/TalkBack;
  Dynamic Type; contraste; reduced motion; alternativa a arrastres.
- **Rendimiento:** lista virtualizada, imágenes con caché/tamaño, animación en hilo
  UI, arranque ligero; mide con DevTools/Profiler. Usa `performance-cheatsheet.md`.
- **Testing:** dominio → datos → componente (RNTL) → E2E crítico (Maestro/Detox);
  capturas en tamaños y temas; checklist manual de tacto.
- **Internacionalización:** RTL, formatos locales y textos largos; ver
  [`references/i18n-rtl.md`](references/i18n-rtl.md).
- **Notificaciones y permisos:** en contexto, con fallback y deep link seguro; ver
  [`references/notificaciones-y-permisos.md`](references/notificaciones-y-permisos.md).
- **Seguridad y privacidad:** SecureStore, deep links validados, biometría y
  capturas; ver [`references/seguridad-privacidad.md`](references/seguridad-privacidad.md).

## 11. Craft floor y bans universales

Verifica en una sola mirada al render: contraste, jerarquía, aire, medida legible,
un solo foco, todos los estados, copy del producto y cobertura del brief. Después
haz una pasada de sustracción: retira ornamentos que no ayuden a comprender ni actuar.

**Bans universales:**

- Gradiente de texto; glass/blur decorativo; sombras duras.
- Tarjetas anidadas; plantilla de tarjetas iguales; borde de color lateral > 1 px.
- Borde **y** sombra al mismo tiempo como "ghost card".
- Emoji/glifo como icono; monospace como disfraz; fuentes de otra familia sin razón.
- Spinner centrado en el contenido; modal como primera opción.
- Animación decorativa en bucle; parallax sin sentido.
- Haptic en scroll, teclado, disabled o cada tap; sonido por defecto.
- Ignorar reduced motion, safe areas, text scale o teclado.
- Paleta de IA por defecto (índigo/violeta), hero genérico o cualquier cliché de
  `references/direccion-de-arte.md` sin justificación de dominio.
- Datos, cifras, claims o configuración inventados.
- Un default de categoría elegido sin mirar el brief.

## 12. Anti-patrones

- Animación que solo empieza al soltar o que retrasa el press-in.
- Mover el layout al presionar (el botón se escapa del dedo).
- Recalcular una cifra distinta en lista, gráfico y exportación.
- Pantallas o botones simulados sin acción real.
- Ocultar errores con datos falsos; ocultar estados con spinner eterno.
- Reducir tipografía para forzar contenido; `height` fijo que corta texto grande.
- Animar `width`/`height`/`top`/`left`; `setState` por frame.
- ScrollView para listas largas; imágenes originales sin redimensionar.
- Rediseñar cuando el pedido era pulir; pulir cuando el concepto está mal.
- Entregar una pantalla sin estados de carga, vacío, error y sin permiso.
- Copiar convenciones iOS en Android o celebrar cada tap con haptic.

## 13. Definition of Done

- [ ] Tarea primaria completada sin ambigüedad; un foco claro por pantalla.
- [ ] Press feedback inmediato en todo interactivo; release con spring.
- [ ] Haptics según el mapa; ninguno en disabled, scroll o teclado.
- [ ] Estados: default, pressed, focus, disabled, loading, empty, error, success,
      offline y sin permiso.
- [ ] Safe areas, 320/375/430 px, teclado y Dynamic Type verificados.
- [ ] Contraste AA medido; tokens usados; cero valores visuales sueltos.
- [ ] VoiceOver/TalkBack y reduced motion considerados; sin dependencia del color.
- [ ] Animaciones en hilo UI, solo transform/opacity, dentro de los tiempos.
- [ ] Listas virtualizadas; imágenes dimensionadas; arranque razonable.
- [ ] QueryKeys e invalidación correctas; sin datos duplicados.
- [ ] Tests por capa y flujo crítico E2E.
- [ ] Sin código muerto, imports sobrantes ni artefactos temporales.
- [ ] Lint, typecheck, tests y build pasan (si no se ejecutaron, se declara).
- [ ] Design system y registro de decisiones actualizados si aplica.
- [ ] Tesis visual y pruebas de identidad de `direccion-de-arte.md` superadas.

## 14. Comandos

Detecta los scripts reales en `package.json` y el gestor del proyecto. Referencia:

```bash
npm run lint
npm run typecheck
npm run test
npm run build  # o eas build / expo build según el proyecto
npx expo start
npx maestro test .maestro/   # si hay E2E
```

Validación del repo de la skill:

```bash
node skills/tapistry/scripts/validate-skill.mjs
node skills/tapistry/scripts/check-links.mjs
node skills/tapistry/scripts/check-contrast.mjs
node skills/tapistry/scripts/check-contrast.mjs --write
```

No informes una verificación sin ejecutarla y ver el resultado. Si algo falla,
corrígelo antes de cerrar. Apaga el dev server/simulador al terminar.

## 15. Relación con el proyecto

- Si existe una skill de proyecto o de marca, actívala junto a esta: ella aporta
  tokens, rutas, labels y reglas de marca; esta aporta el proceso y el tacto.
- Si no existe, usa `PRODUCT.md`/`DESIGN.md`/tokens como contrato y crea un adaptador
  cuando el sistema se estabilice.
- Los presets son opcionales. El brief y los tokens del proyecto ganan.
- Documentación oficial en [`references/fuentes.md`](references/fuentes.md) y
  nombres canónicos en [`references/glosario.md`](references/glosario.md).
