# Permisos y capacidades

Un permiso es una promesa de valor, no un trámite. Pide solo lo mínimo, en el
momento en que la tarea lo necesita y con un fallback usable si se deniega. La
doctrina conceptual está en [`notificaciones-y-permisos.md`](notificaciones-y-permisos.md);
esta referencia añade la matriz operativa y la configuración nativa.

## Matriz de capacidades

| Capacidad | iOS (`Info.plist`) | Android (manifest) | Cuándo pedir | Fallback útil |
| --- | --- | --- | --- | --- |
| Cámara | `NSCameraUsageDescription` | `CAMERA` | Al escanear/fotografiar, no al abrir | File picker/galería o entrada manual |
| Fotos/Galería | `NSPhotoLibraryUsageDescription` | `READ_MEDIA_IMAGES`/`READ_MEDIA_VIDEO` (usa Photo Picker si aplica) | Al elegir imagen | Cámara o arrastrar/adjuntar desde archivo |
| Ubicación al usar | `NSLocationWhenInUseUsageDescription` | `ACCESS_FINE_LOCATION`/`ACCESS_COARSE_LOCATION` | Al abrir el mapa/dirección | Pedir ciudad/C.P. manual o ubicación aproximada |
| Ubicación siempre | `NSLocationAlwaysAndWhenInUseUsageDescription` | `ACCESS_BACKGROUND_LOCATION` | Solo si la feature lo exige y se explica | Recordatorio/entrada manual |
| Notificaciones | (permiso del sistema, sin string) | `POST_NOTIFICATIONS` (API 33+) | Al activar un recordatorio/alerta | Centro de notificaciones in-app |
| Contactos | `NSContactsUsageDescription` | `READ_CONTACTS` | Al invitar/elegir contacto | Buscar por email/teléfono manual |
| Micrófono | `NSMicrophoneUsageDescription` | `RECORD_AUDIO` | Al grabar audio/nota de voz | Subir archivo o texto |
| Bluetooth | `NSBluetoothAlwaysUsageDescription` | `BLUETOOTH_CONNECT`/`BLUETOOTH_SCAN` | Al conectar dispositivo | Código manual/flujo alternativo |
| Tracking (ATT) | `NSUserTrackingUsageDescription` | (Play data safety) | Tras explicar valor, si aplica | Sin tracking si rechaza |
| Movimiento | `NSMotionUsageDescription` | `ACTIVITY_RECOGNITION` | Al contar pasos/detección | Entrada manual |
| Calendario/Recordatorios | `NSCalendarsUsageDescription` / `NSRemindersUsageDescription` | `READ_CALENDAR`/`WRITE_CALENDAR` | Al añadir evento | Compartir archivo/ICS o recordatorio in-app |

- Añade los strings en la plataforma que corresponda en `app.config.ts`/manifest;
  no olvides las descripciones: sin ellas iOS rechaza o cierra la app.
- Usa el **Photo Picker** nativo en Android/iOS cuando basta seleccionar una imagen
  (menos permisos y mejor privacidad) antes de pedir acceso completo a la galería.
- No declares permisos que no usas; cada permiso extra debe justificarse en la
  revisión de tienda.

## Flujo operativo

- **Pre-permiso:** un sheet/pantalla breve explica el beneficio con un botón
  concreto ("Permitir cámara para escanear"); al confirmar, llama a la API del
  sistema. Nunca pidas en el arranque ni en un loop.
- **Estados:** `notDetermined`, `granted`, `denied`, `blocked`. Tras una denegación,
  no vuelvas a lanzar el diálogo; explica qué falta y ofrece `Linking.openSettings()`.
- **Comprobar hardware:** antes de ofrecer cámara/biometría/Bluetooth, consulta si
  el dispositivo lo tiene y está disponible (`Camera.isAvailableAsync`,
  `LocalAuthentication.hasHardwareAsync`, etc.); deshabilita la opción si no.
- **Cambios en runtime:** permisos pueden cambiar desde Ajustes; revalida al volver
  a `active` y actualiza la UI sin reiniciar.
- **Fallback funcional:** una feature opcional no debe morir por un permiso; ofrece
  la alternativa de la tabla y no bloquees el flujo principal.
- **Una explicación por permiso:** no repitas el mismo pre-permiso en cada visita;
  guarda que ya se explicó o invita a Ajustes directamente.
- **Permisos sensibles:** ubicación en segundo plano, contactos, salud y tracking
  requieren explicación reforzada y minimización; revisa `seguridad-privacidad.md`.

## Casos especiales

- **Notificaciones:** en Android 13+ el permiso se pide explícitamente; el canal de
  notificación debe existir antes de pedir. Ver `notificaciones-y-permisos.md`.
- **Cámara en WebView/navegador embebido:** puede requerir permisos propios; evita
  depender de ello sin fallback.
- **Permisos de archivos/media:** prefer document picker/share sheet (no requiere
  permiso de almacenamiento amplio); ver `media-y-archivos.md`.
- **Restricciones parentales/MDM:** algunos dispositivos bloquean permisos; trata
  `blocked` como estado real con explicación y salida.

## Pruebas y checklist

- [ ] Cada permiso tiene string nativo y justificación; no hay permisos no usados.
- [ ] Petición en contexto con pre-explicación y copy concreto.
- [ ] Estados `denied`/`blocked` con explicación, fallback y enlace a Ajustes.
- [ ] Hardware comprobado antes de ofrecer la feature; runtime revalidado al volver.
- [ ] Fallback funcional probado (no dejar flujos sin salida).
- [ ] Notificaciones (canal Android) y Photo Picker revisados.
- [ ] Probado en dispositivo/simulador con permisos concedidos, denegados y
      bloqueados, y con lector de pantalla/texto grande.
