# Tapistry

![validate](https://github.com/Dxexo10/tapistry/actions/workflows/validate.yml/badge.svg)

*by Dxexo10 · v2.1.0*

Skill para agentes de IA que guía el diseño y la construcción de interfaces
móviles **serias, minimalistas y satisfactorias al tacto**: feedback inmediato
al presionar, haptics con criterio, gestos, movimiento contenido, dirección de
arte no genérica, navegación, accesibilidad, rendimiento y testing.

> English version: [README.en.md](README.en.md) · Cambios: [CHANGELOG.md](CHANGELOG.md)

## Demo visual

Prototipo web autocontenido (sin dependencias) que aplica los tokens, el contrato
táctil y los patrones de Tapistry. Sirve para ver el sistema y como base de las
capturas del README.

> Nota: es un prototipo visual (HTML/CSS/JS), no una app React Native. Las
> plantillas RN están en `skills/tapistry/assets/` y no se compilan en este repo.
> Las capturas corresponden a la versión actual de la demo (v2.0.0).

```bash
node example/server.mjs
# http://127.0.0.1:4173/
```

<p align="center">
  <img src="docs/screenshots/home-tinta.png" alt="Pantalla Hoy con preset tinta-minimal" width="210" />
  <img src="docs/screenshots/onboarding.png" alt="Onboarding Carousel" width="210" />
  <img src="docs/screenshots/swipe-cards.png" alt="Swipe Cards" width="210" />
</p>
<p align="center">
  <img src="docs/screenshots/bottom-sheet.png" alt="Bottom sheet Nueva tarea" width="210" />
  <img src="docs/screenshots/ajustes.png" alt="Ajustes con presets y switches" width="210" />
  <img src="docs/screenshots/sistema-tinta.png" alt="Pestaña Sistema con InlineAlert, FeatureCard y Accordion" width="210" />
</p>
<p align="center">
  <img src="docs/screenshots/subpagina-tinta.png" alt="Subpágina con back, scrim y radios concéntricos" width="210" />
  <img src="docs/screenshots/home-papel.png" alt="Preset papel-calido" width="210" />
  <img src="docs/screenshots/home-nocturno.png" alt="Preset nocturno-suave" width="210" />
</p>

La pestaña **Sistema** muestra `InlineAlert`, `FeatureCard`, `Accordion`, header
sticky, fade inferior y una subpágina con scrim y back. Vistas directas:
`?view=home`, `review`, `system`, `detail`, `settings`, `onboarding` o `sheet`;
combínalas con un preset: `home-papel`, `system-tinta`, `detail-tinta`.

## Qué incluye

| Carpeta | Contenido |
| --- | --- |
| `skills/tapistry/SKILL.md` | Protocolo de trabajo, blueprint de pantalla y Definition of Done |
| `skills/tapistry/references/` | Dirección de arte, fundamentos visuales, leyes UX, sistema de diseño y handoff, tokens, tema y sistema, tacto, movimiento, componentes, patrones de pantalla, gráficos, formularios, teclado, listas y colecciones, overlays, patrones de interacción (Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel, FAB), navegación, enrutado y deep links, auth y sesión, ciclo de vida, accesibilidad, rendimiento, datos, analytics y observabilidad, i18n/RTL, plataforma, notificaciones y permisos, permisos y capacidades, media y archivos, mapas y ubicación, widgets y extensiones, seguridad y privacidad, QA y compatibilidad, build y release, testing, copy, fuentes, glosario, rúbrica de auditoría, contraste medido y un ejemplo mínimo |
| `skills/tapistry/presets/` | Presets visuales opcionales (`tinta-minimal`, `papel-calido`, `nocturno-suave`) |
| `skills/tapistry/assets/` | Plantillas TypeScript copiables: `tokens.ts`, `haptics.ts`, `tactile-pressable.tsx`, `theme-provider.tsx` y `ejemplo-pantalla.tsx` |
| `skills/tapistry/scripts/` | Validación de skill, enlaces, sintaxis de snippets y contraste WCAG |
| `example/` | Demo visual ejecutable + smoke test con Playwright CLI |
| `docs/screenshots/` | Capturas de la demo en los tres presets |
| `ui-cheatsheet.md` | Cheatsheet de UI, tacto, haptics, fundamentos y patrones |
| `performance-cheatsheet.md` | Cheatsheet de rendimiento móvil |

> Nota: el cuerpo de la skill está escrito en inglés, pero los nombres de archivo,
> carpetas y presets se mantienen en español (p. ej. `tacto.md`, `papel-calido`)
> como rutas estables entre versiones.

## Cuándo usarla

- Construir, refinar o auditar una pantalla o flujo móvil completo con datos,
  estados, gestos, haptics y tests.
- No es para cambios triviales de un solo componente.

## Instalación

**Claude Code (plugin):**

```bash
/plugin marketplace add Dxexo10/tapistry
/plugin install tapistry@tapistry
```

**Cursor:** copia `skills/tapistry/` a `~/.cursor/skills/` (global) o
`.cursor/skills/` (proyecto).

**Codex:** copia `skills/tapistry/` a `~/.codex/skills/` (global) o
`.codex/skills/` (proyecto).

**Manual:** copia `skills/tapistry/` a la carpeta de skills de tu agente
(por ejemplo `~/.claude/skills/`).

## Stack

Optimizada para **React Native + Expo + TypeScript** (Reanimated, Gesture
Handler, FlashList, expo-haptics, RNTL, Maestro/Detox). Los conceptos de tacto,
tokens, accesibilidad y patrones aplican a cualquier plataforma móvil; ver
"Scope and stack" en `SKILL.md`.

## Quick start

1. Lee `skills/tapistry/SKILL.md` y el `PRODUCT.md`/tokens del proyecto.
2. Copia `skills/tapistry/assets/` (o usa tus tokens en `tokens.ts`).
3. Elige un preset en `skills/tapistry/presets/` solo si el proyecto no tiene
   identidad propia.
4. Construye la pantalla siguiendo `references/patrones-de-pantalla.md` y el
   contrato de `references/tacto.md`.
5. Verifica con `scripts/` y el checklist de `SKILL.md`.

## Validación local

```bash
node skills/tapistry/scripts/validate-skill.mjs
node skills/tapistry/scripts/check-links.mjs
node skills/tapistry/scripts/check-contrast.mjs
node skills/tapistry/scripts/check-snippets.mjs
node skills/tapistry/scripts/check-contrast.mjs --write   # regenera el reporte medido
node --check example/app.js && node --check example/server.mjs
```

Typecheck de las plantillas y smoke test de la demo (requieren Node 20+ y `npm`):

```bash
npm install
npm run typecheck            # tsc --noEmit sobre skills/tapistry/assets/
npx playwright install chromium
npm run smoke                # demo headless + aserciones del smoke test
```

Smoke test manual con `playwright-cli` (opcional):

```bash
node example/server.mjs
# en otra terminal:
playwright-cli open --browser=msedge http://127.0.0.1:4173/
playwright-cli run-code --filename=example/smoke-test.js
```

Los scripts de validación de skill, enlaces y contraste no necesitan dependencias:
solo Node 20+. `check-snippets.mjs` usa `@babel/parser` (devDependency disponible
tras `npm install`). El CI los ejecuta en cada push y pull request, junto con el
typecheck y el smoke test.

## Presets visuales

`tinta-minimal` (recomendado por defecto), `papel-calido` y `nocturno-suave`.
Ninguno es obligatorio: el brief y los tokens del proyecto ganan. El contraste de
cada preset está medido en `skills/tapistry/references/contraste-medido.md`.

## Modos

- **Completo** (default): productos reales.
- **Ligero**: pantalla única, sin persistencia ni backend.

## Licencia

MIT
