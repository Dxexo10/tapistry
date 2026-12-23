# Tapistry — demo visual

Prototipo web autocontenido que aplica los tokens, el contrato de tacto y los
patrones de Tapistry (Tab Bar, Bottom sheet, Swipe Cards, Onboarding Carousel,
FAB, Ajustes). Sirve como referencia visual y para capturas del README.

## Ejecutar

No necesita dependencias: solo Node 20+.

```bash
node example/server.mjs
# http://127.0.0.1:4173/
```

Parámetros de URL para abrir una vista directamente:

- `?view=home` · `review` · `settings` · `onboarding` · `sheet`
- Combínalo con un preset: `?view=home-papel`, `?view=review-nocturno`, `?view=sheet-tinta`

## Qué demuestra

- Tokens semánticos de los presets `tinta-minimal`, `papel-calido` y
  `nocturno-suave` (cambiables en Ajustes).
- Press feedback de `references/tacto.md`: press-in 90 ms (escala 0.97, opacidad
  0.92) y retorno con spring; los targets no mueven el layout.
- Haptics mapeados con `navigator.vibrate` cuando el dispositivo lo permite.
- Tab Bar de 3 tabs, Bottom sheet con handle/cierre alternativo, Swipe Cards con
  arrastre + botones y Deshacer, Onboarding Carousel de 3 pasos con Saltar, FAB
  único y Ajustes agrupados.
- Reduced motion y accesibilidad básica (roles, labels, foco visible, Escape).

## Nota

Es una maqueta visual en HTML/CSS/JS para ver y fotografiar el sistema de diseño.
La implementación móvil real de referencia (React Native + Reanimated +
expo-haptics) está en `skills/tapistry/assets/` y las recetas de los patrones en
`skills/tapistry/references/recetas-codigo.md`.
