# Build, release y tiendas

Construir la pantalla es la mitad; publicar sin romper la app es la otra. Define
entornos, versionado, credenciales y políticas de actualización antes del primer
release, y automatiza lo repetible. La base de rendimiento está en
`rendimiento.md`; permisos en `permisos-y-capacidades.md`.

## Configuración y entornos

- Usa `app.config.ts` (no solo `app.json`) y define un entorno por perfil
  (`development`, `preview`, `production`): bundle id/applicationId, nombre, scheme,
  URLs de API, deep links y flags.
- Claves y secretos de API que no pueden ir en el cliente viven en el backend;
  las variables públicas de Expo se inyectan en build y **no** son secretos.
  Guarda secretos de build en EAS Secrets/CI vault, no en el repo.
- Versionado: `version` visible (semver) + `ios.buildNumber`/`android.versionCode`
  incrementados por build; configura `runtimeVersion`/política de compatibilidad
  si usas actualizaciones OTA.
- Fija la versión de Expo SDK/RN y revisa `expo doctor`/`npx expo install --check`;
  no actualices SDK y publices en el mismo cambio sin probar.
- Credenciales: EAS maneja certificados/provisioning y keystore; si son manuales,
  documenta dónde viven y rota cuando toque. Nunca subas `.p12`/`.jks` al repo.

## EAS Build y Submit

- Perfiles EAS típicos: `development` (development client), `preview` (distribución
  interna/TestFlight/Internal track), `production` (tiendas). Un perfil, un canal
  EAS Update.
- `eas build` en local/CI reproducible; limpia caché si un build falla por deps y
  registra logs de fallo.
- `eas submit` a App Store Connect/Play Console; usa internal testing/staged rollout
  antes de 100 %; prueba el binario exacto que subes (no solo dev/preview).
- Firma y credenciales: verifica expiración y perfiles; deja instrucciones para
  rotar y recuperar.
- Conecta el build a CI (tag/rama) y guarda el artefacto/enlace; evita builds
  manuales sin trazabilidad.

## EAS Update / OTA

- Solo actualiza JS y assets compatibles con el binario nativo; si cambias módulos
  nativos/dependencias nativas, necesitas build nuevo.
- Versiónalo por canal (`production`, `staging`), prueba en staging con el mismo
  `runtimeVersion` y promueve; documenta cómo **revertir** una actualización.
- No envíes OTA que cambien lógica de negocio sin tests; verifica que la app
  arranca y que el splash/ErrorBoundary cubre fallos.
- Comprueba que el usuario ve la versión que espera; evita forzar update sin
  explicar si es crítica ("Esta versión necesita actualizarse").

## Iconos, splash y assets

- Iconos en todos los tamaños del sistema; Android adaptive icon con
  foreground/background/monochrome; iOS sin transparencia y sin alfa donde no se
  permite.
- Splash/logo por tema si el brief lo pide; coincide con `expo-splash-screen` y el
  fondo inicial (ver `tema-y-sistema.md`).
- Assets fuente (SVG/PNG grandes) fuera del bundle si no se usan; imágenes de
  tienda comprimidas y correctas.

## Tiendas, privacidad y cumplimiento

- **App Store:** capturas por tamaño obligatorio, descripción, keywords, política
  de privacidad pública, datos de contacto; `PrivacyInfo.xcprivacy` (privacy
  manifest) con dominios/reasons de APIs; Tracking Transparency si hay tracking y
  ATT declarado.
- **Play Store:** Data Safety, declaración de permisos sensibles (ubicación,
  notificaciones, cámara, etc.) coherente con la matriz de permisos; target SDK
  exigido por la tienda; famílias si aplica; Play Integrity si corresponde.
- Revisa guidelines de revisión (metadata engañosa, permisos sin justificar, login
  obligatorio sin demo account si aplica). Prepara cuenta demo/reviewer notes.
- Copy y capturas representan la app real: sin promesas ni cifras inventadas.
- Revisa strings de permisos localizados (ver `i18n-rtl.md`) y justificación de
  cada permiso.
- Documenta en privacy policy qué sale del dispositivo y cómo se borra la cuenta.

## Verificación antes de publicar

- [ ] Build de **release** probado en dispositivo físico iOS/Android, no solo dev.
- [ ] Iconos/splash/status bar/edge-to-edge correctos en ambos temas.
- [ ] Deep links/universal links/App Links verificados en el dominio de producción
      (AASA/assetlinks desplegados); probados cold start/foreground.
- [ ] Push real con credenciales APNs/FCM de producción; canales Android/categorías
      iOS (ver `notificaciones-y-permisos.md`).
- [ ] Crash reporting con símbolos/source maps; un crash de prueba aparece legible.
- [ ] Permisos y strings justificados en tiendas; privacy manifest/Data Safety al día.
- [ ] Actualización OTA probada y rollback documentado.
- [ ] `app.json`/`app.config.ts` sin secretos; repo sin certificados/keystores.
- [ ] `expo doctor`/chequeos de versiones limpios; tamaño del bundle dentro del
      presupuesto (`rendimiento.md`).
- [ ] Checklist manual de tacto/accesibilidad de `testing.md` superado.
- [ ] Plan de staged rollout, monitoreo de crashes y criterio de pausa/rollback.

## Qué evitar

- Subir a tiendas un build no probado en dispositivo físico o con credenciales de
  desarrollo.
- Guardar secretos/certificados en el repo o en variables `EXPO_PUBLIC_*`.
- Mezclar OTA con cambios nativos sin subir versión de runtime.
- Declarar permisos/datos que la app no usa o incompletos en Data Safety/ATT.
- Capturas de otra versión o pantallas ficticias.
- Publicar 100 % a todos sin staging ni canal interno.
