# Tapistry

*by Dxexo10 · v1.0.0*

Skill para agentes de IA que guía el diseño y la construcción de interfaces
móviles **serias, minimalistas y satisfactorias al tacto**: feedback inmediato
al presionar, haptics con criterio, gestos, movimiento contenido, dirección de
arte no genérica, navegación, accesibilidad, rendimiento y testing.

> English version: [README.en.md](README.en.md) · Cambios: [CHANGELOG.md](CHANGELOG.md)

## Qué incluye

| Carpeta | Contenido |
| --- | --- |
| `skills/tapistry/SKILL.md` | Protocolo de trabajo, blueprint de pantalla y Definition of Done |
| `skills/tapistry/references/` | Dirección de arte, fundamentos visuales, tokens, tacto, movimiento, componentes, patrones de pantalla, patrones de interacción (Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel, FAB), navegación, accesibilidad, rendimiento, datos, i18n/RTL, plataforma, notificaciones y permisos, seguridad y privacidad, testing, copy, fuentes, glosario, contraste medido y un ejemplo mínimo |
| `skills/tapistry/presets/` | Presets visuales opcionales (`tinta-minimal`, `papel-calido`, `nocturno-suave`) |
| `skills/tapistry/assets/` | Plantillas TypeScript copiables: `tokens.ts`, `haptics.ts`, `tactile-pressable.tsx` y `ejemplo-pantalla.tsx` |
| `skills/tapistry/scripts/` | Validación de skill, enlaces y contraste WCAG |
| `ui-cheatsheet.md` | Cheatsheet de UI, tacto, haptics, fundamentos y patrones |
| `performance-cheatsheet.md` | Cheatsheet de rendimiento móvil |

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

**Manual:** copia `skills/tapistry/` a la carpeta de skills de tu agente
(por ejemplo `~/.claude/skills/` o `~/.commandcode/skills/`).

**Command Code:**

```bash
cmd skills add Dxexo10/tapistry --global
```

## Stack

Optimizada para **React Native + Expo + TypeScript** (Reanimated, Gesture
Handler, FlashList, expo-haptics, RNTL, Maestro/Detox). Los conceptos de tacto,
tokens, accesibilidad y patrones aplican a cualquier plataforma móvil; ver
"Alcance y stack" en `SKILL.md`.

## Validación local

```bash
node skills/tapistry/scripts/validate-skill.mjs
node skills/tapistry/scripts/check-links.mjs
node skills/tapistry/scripts/check-contrast.mjs
node skills/tapistry/scripts/check-contrast.mjs --write   # regenera el reporte medido
```

Los scripts no necesitan dependencias: solo Node 20+. El CI los ejecuta en cada
push y pull request.

## Presets visuales

`tinta-minimal` (recomendado por defecto), `papel-calido` y `nocturno-suave`.
Ninguno es obligatorio: el brief y los tokens del proyecto ganan. El contraste de
cada preset está medido en `skills/tapistry/references/contraste-medido.md`.

## Modos

- **Completo** (default): productos reales.
- **Ligero**: pantalla única, sin persistencia ni backend.

## Licencia

MIT
