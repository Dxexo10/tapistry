# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).
Versión del plugin y de la skill: `2.1.0`.

## [Unreleased]

### Añadido

- `componentes.md`: variante shimmer del Skeleton (barrido suave ~1.4 s como
  feedback de carga, congelado con reduced motion) y regla que descarta el loader
  animado con logo.
- `navegacion.md`: barra superior de progreso de 3 px solo para web/Expo web, con
  progreso real y sin sustituir los estados de carga/vacío/error.
- `recetas-codigo.md`: recetas de Skeleton con shimmer y de mutación optimista
  (like) con rollback y reconciliación.
- `leyes-ux.md` y `SKILL.md`: el logo-draw loader que retrasa el primer frame útil
  queda como anti-patrón; la marca pertenece al splash, no a una puerta de carga.
- `rubrica-de-auditoria.md`: rúbrica del modo Evaluate (10 dimensiones 0–4,
  límite de evidencia, gates P0/P1, veredictos Ready/Needs work/Not ready,
  plantilla de salida, ejemplo y checklist); enlazada desde `SKILL.md` y los
  READMEs.
- `scripts/check-snippets.mjs` (`npm run validate:snippets`, integrado en CI):
  comprueba la sintaxis de los 18 fences `ts`/`tsx` de las referencias con
  `@babel/parser` (devDependency declarada); corregido el snippet de
  `ejemplo-pantalla-minima.md` que usaba placeholders `...` no válidos.

### Cambiado

- CI: `actions/setup-node` pasa de `v4` a `v7` y la versión de Node de `20` a
  `22` (LTS, evita el aviso de deprecación de Node 20 en los runners); `package.json`
  declara `engines.node >=22`.
- `scripts/validate-skill.mjs` contrasta la versión de `SKILL.md` también con
  `package.json`, `README.md`/`README.en.md` (`vX.Y.Z`) y `CHANGELOG.md`
  (versión declarada y sección de release), además de `marketplace.json`.
- `SKILL.md` §1: índice de referencias agrupado por dominio en listas compactas
  (mismas 41 rutas y disparadores, ~28 % menos de tokens en la sección y ~8 % en
  el cuerpo), sin enlaces Markdown redundantes.

## [2.1.0] — 2026-12-26

### Añadido

- `package.json` + `tsconfig.json` + `package-lock.json`: `npm run typecheck`
  (`tsc --noEmit` en estricto sobre `skills/tapistry/assets/`, con los tipos de
  React Native/Expo) y `npm run smoke` (runner `example/smoke-runner.mjs`).
- `example/smoke-runner.mjs`: ejecuta `smoke-test.js` (el mismo script de
  playwright-cli) en Chromium headless con 16 aserciones sobre la demo.
- CI: instala dependencias, ejecuta el typecheck, comprueba sintaxis de
  `smoke-runner.mjs` e instala Playwright Chromium y corre el smoke test.
- Demo ampliada: pestaña `Sistema` (`InlineAlert`, `FeatureCard`, `Accordion`),
  tab bar de 4 tabs, header sticky, fade inferior y subpágina con scrim/back;
  nuevas capturas `sistema-tinta.png` y `subpagina-tinta.png`, resto regeneradas y
  galería de READMEs en 3 filas de 3; smoke test ampliado con acordeón y subpágina.
- Nueva referencia `diseno-figma-y-handoff.md`: sistema de diseño en la herramienta
  (estilos, variantes, propiedades, instancias anidadas, auto layout), prototipado,
  shell móvil, handoff y checklist.
- `componentes.md`: `Accordion`, `InlineAlert`, `FeatureCard` y checkbox de fila
  completa con área táctil completa.
- `navegacion.md` / `movimiento-y-gestos.md`: shell con barras fijas, fade inferior,
  header sticky, subpágina con scrim/back de área amplia y pressed con profundidad
  contenida.
- `tokens.md` / `fundamentos-visuales.md`: radios concéntricos, grosor único de 1 px
  e iconos con variante clara/oscura.
- Limpieza de menciones de marca en documentación y CSS (se conserva solo el nombre
  técnico obligatorio del archivo de verificación de enlaces de iOS).
- Nueva referencia `leyes-ux.md`: las 12 leyes de UX (pregnancia, Hick, Tesler,
  proximidad, posición serial, Fitts, Parkinson, aislamiento, Pareto, Zeigarnik,
  Miller y Jakob) aplicadas a decisiones móviles, con checklist.
- Enlaces cruzados desde `fundamentos-visuales.md`, `componentes.md`,
  `patrones-de-pantalla.md`, `formularios.md`, `navegacion.md`, `plataforma.md`,
  `accesibilidad.md` y `analytics-y-observabilidad.md`; las 12 leyes en
  `glosario.md`; mención en `SKILL.md` y READMEs.

## [2.0.0] — 2026-12-23

### Añadido

- Nuevas referencias P1: `tema-y-sistema.md`, `teclado-y-formularios.md`,
  `formularios.md`, `enrutado-deep-links.md`, `auth-y-sesion.md`,
  `ciclo-de-vida.md`, `listas-y-colecciones.md`, `overlays.md`,
  `permisos-y-capacidades.md` y `media-y-archivos.md`.
- Nuevas referencias P2: `graficos.md`, `build-y-release.md`,
  `analytics-y-observabilidad.md`, `mapas-y-ubicacion.md`,
  `widgets-y-extensiones.md` y `qa-y-compatibilidad.md` (matriz QA de dispositivos
  y compatibilidad Expo/RN/Reanimated/Gesture Handler/FlashList).
- Ampliaciones P2: `i18n-rtl.md` (implementación con expo-localization/librería de
  catálogo, plurales/género, idioma por app, assets/notificaciones localizados, QA
  de pseudolocalización) y `seguridad-privacidad.md` (Keychain/Keystore y backups,
  ATS/network config, certificate pinning con rotación, App Attest/Play Integrity,
  FLAG_SECURE/app switcher, WebView hardening, Privacy Manifest/Data Safety/ATT,
  consentimiento y borrado).
- Plantilla `assets/theme-provider.tsx` con preferencia `system|light|dark`
  persistida, tokens claro/oscuro y cambio en caliente.
- Ampliaciones: `notificaciones-y-permisos.md` (canales Android, categorías iOS,
  token lifecycle, foreground/cold start, badges, quiet hours, EAS),
  `accesibilidad.md` (acciones accesibles, foco programático, live regions,
  preferencias del sistema, media/gráficos, herramientas), `testing.md` (setup
  Jest, mocks, navegación/deep links/permisos/offline, E2E en repo y CI),
  `rendimiento.md` (build/release, Hermes, EAS Update, fugas, FlashList v2, React
  Compiler) y `componentes.md` (Text, EmptyState, ErrorState, SearchBar,
  DatePicker, Avatar, Progress).
- `navegacion.md` enlaza enrutado/deep links y teclado; `SKILL.md` incorpora las
  10 nuevas referencias y el asset de tema.
- Decisión documentada: `assets/` son plantillas no compiladas en este repo (ver
  `assets/README.md` y README); la demo `example/` es un prototipo visual web.

### Cambiado

- Cuerpo de la skill traducido íntegramente al inglés: `SKILL.md` (frontmatter
  `description` y cuerpo), las 41 referencias, los 3 presets, `assets/README.md`,
  comentarios y textos de ejemplo de `assets/`, las cheatsheets de la raíz, los
  mensajes de `scripts/` y el reporte `references/contraste-medido.md` (generado
  por `check-contrast.mjs --write`). Nombres de archivo, rutas, enlaces, tokens y
  presets se mantienen; los READMEs conservan su versión en español e inglés.
- `.claude-plugin/marketplace.json`: descripciones traducidas al inglés.
- Nombres de archivo, carpetas y presets permanecen en español como rutas
  estables entre versiones; la decisión queda documentada en `glosario.md` y en
  ambos READMEs.

### Corregido

- Puntos editoriales de las referencias: `testing.md` ("Scripts and commands"),
  `copy.md` (separadores y carga por lista), `patrones-interaccion.md` (haptic al
  seleccionar un hijo), `qa-y-compatibilidad.md` (release notes y docs),
  `build-y-release.md` (Play Families) y `direccion-de-arte.md` (cliché retro).
- Capturas de `docs/screenshots/` regeneradas con la demo v2.0.0 (390×844) y
  READMEs actualizados con la nota de versión.
- Mapa de haptics unificado: destructivo confirmado = `heavy`; `warning` solo para
  advertencias o límites; soltar arrastrando = `medium`.
- Tokens: `inkTertiary` reservado a disabled/decorativo (≥3:1) y placeholder con
  `inkSecondary`; nombres táctiles alineados con `assets/tokens.ts`, que ahora
  incluye elevación, pesos, line-height y `stagger`.
- `ejemplo-pantalla-minima.md` coincide con `assets/ejemplo-pantalla.tsx`
  (`fieldBorder`, `onAddTask`, `Text` de React Native).
- `TactilePressable` cubre disabled (`opacity 0.4`), focus, loading y selected;
  el estado error se delega al componente de producto y se documenta.
- `check-contrast.mjs` mide 57 pares (incluye `inkTertiary`, `focus` y estados
  sobre fondo) y falla si `assets/tokens.ts` o `example/styles.css` divergen de
  los presets.
- `validate-skill.mjs` rechaza campos de frontmatter no estándar, valida
  `metadata.version` frente a `marketplace.json` y exige que assets y scripts se
  mencionen en `SKILL.md`; los disparadores de `when_to_use` pasan a `description`.
- CI: comprueba sintaxis de scripts y demo, y que `contraste-medido.md` esté
  actualizado.
- Demo: confirmación + Deshacer en el borrado destructivo, error de formulario
  visible y anunciado, focus trap/`inert` en sheet y dialog, reduced motion del
  sistema, slides inactivos ocultos, foco/anuncio al cambiar de tab, sheet
  arrastrable y umbral de swipe por ancho/velocidad.
- `README.en.md` recupera paridad con el README español (quick start, presets,
  modos) y ambos avisan de que la demo es un prototipo web.

## [1.0.1] — 2026-12-23

### Corregido

- CI: `actions/checkout` actualizado a `v7` (soporte de repositorios SHA-256, añadido en v6.0.3).

## [1.0.0] — 2026-12-22

Primera versión completa de Tapistry.

### Añadido

- Estructura de plugin (`.claude-plugin/marketplace.json`, `skills/tapistry/`) con
  `SKILL.md`, `references/`, `presets/`, `assets/` y `scripts/`.
- Contrato de tacto: press feedback, mapa de haptics, spring tokens, estados y
  movimiento reducido (`references/tacto.md`).
- Fundamentos visuales: Whitespace, Hierarchy, 12-column grid, Contrast y
  Consistency (`references/fundamentos-visuales.md`).
- Dirección de arte no genérica: tesis visual, método de referencia, pruebas de
  identidad y catálogo de clichés a evitar (`references/direccion-de-arte.md`).
- Patrones de interacción: Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel
  y Floating Action Button (`references/patrones-interaccion.md`).
- Cobertura móvil: tokens, movimiento y gestos, componentes, patrones de pantalla,
  navegación, accesibilidad, rendimiento, datos y estado, i18n/RTL, plataforma,
  notificaciones y permisos, seguridad y privacidad, testing, copy y fuentes.
- Plantillas de código reales en `assets/`: `tokens.ts`, `haptics.ts`,
  `tactile-pressable.tsx` y `ejemplo-pantalla.tsx`.
- Scripts de validación: `validate-skill.mjs`, `check-links.mjs` y
  `check-contrast.mjs` (con reporte generado en `references/contraste-medido.md`).
- Cheatsheets: `ui-cheatsheet.md` y `performance-cheatsheet.md`.
- Presets visuales: `tinta-minimal`, `papel-calido` y `nocturno-suave`.
- Demo visual autocontenida en `example/` (HTML/CSS/JS sin dependencias), con
  `smoke-test.js` de Playwright y capturas en `docs/screenshots/` para los tres
  presets.
- CI de GitHub Actions para validar skill, enlaces, contraste y sintaxis de la demo.
- README en español e inglés (`README.en.md`), con demo, capturas y quick start.

### Corregido

- Token `fieldBorder` (≥3:1) separado de `border` decorativo en tokens y presets.
- Contraste de los tres presets medido con script y documentado.
