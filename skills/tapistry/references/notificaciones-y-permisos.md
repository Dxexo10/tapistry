# Notificaciones y permisos

Pedir permisos es una decisión de diseño: si llega en el momento equivocado, el
usuario deniega y pierde confianza. Las notificaciones, si existen, deben ser
pocas, útiles y respetar el sistema.

## Permisos del sistema

- **En contexto:** solicita cámara al escanear, ubicación al abrir el mapa,
  notificaciones cuando el usuario activa un recordatorio, contactos al invitar.
  Nunca al abrir la app sin explicar antes.
- **Pre-permiso:** una hoja/pantalla breve explica el beneficio y la acción; el
  diálogo del sistema se pide tras la confirmación del usuario.
- **Estados:** `notDetermined`, `granted`, `denied`, `blocked` (no preguntar de
  nuevo). En denegado/bloqueado: explica qué falta, ofrece un fallback y un enlace
  a Ajustes (`Linking.openSettings()`), con botón claro.
- **Fallback funcional:** la tarea no debe morir por un permiso opcional (p. ej.
  elegir foto de galería si la cámara está denegada).
- No bloquees el onboarding exigiendo permisos; pídelos cuando aporten valor real.
- A11y y copy: título corto, causa, acción; targets 44/48; no uses el diálogo del
  sistema como única explicación.

## Notificaciones locales y push

- **Locales:** recordatorios, eventos, temporizadores programados con la API del
  proyecto (expo-notifications o equivalente); cancela los obsoletos y no dupliques.
- **Push:** registra el token de forma perezosa (tras explicar el valor), maneja
  foreground, background y cold start; si la app está abierta, muestra in-app o
  banner discreto sin sonido doble.
- **Al tocar:** valida el payload, navega con deep link seguro a la ruta correcta
  y construye un back stack coherente; no abras pantallas sin sesión o permiso.
- **Contenido:** título corto, cuerpo específico, datos reales y vigentes; agrupa
  notificaciones relacionadas; nunca envíes secretos, tokens ni PII en el payload.
- **Badges:** reflejan el estado real; no se inflan de forma artificial.
- **Preferencias:** permite granularidad (por categoría) y respeta el ajuste del
  sistema; no re-preguntes tras un rechazo. Un centro de notificaciones in-app es
  el fallback cuando el permiso está denegado.
- **Frecuencia:** cada notificación debe ser accionable o informativa; evita
  recordatorios genéricos que entrenen al usuario a ignorar.

## Recomendaciones y qué evitar

- No pidas notificaciones en el arranque ni tras el primer tap.
- No dispares push de marketing por defecto sin opt-in explícito.
- No uses la notificación como único canal para un error crítico o un dato
  financiero; debe existir en la app.
- No llames a `requestPermissionsAsync` en bucle; resuelve el estado con una
  pantalla de ajustes cuando esté bloqueado.

## Testing

- Simulador/emulador: prueba permisos concedidos, denegados y bloqueados; reinicia
  la app entre estados.
- Push en dispositivo real con las herramientas del proveedor (APNs/FCM) o el
  servicio de pruebas de Expo.
- Verifica cold start, foreground y tap con deep link.
- A11y: notificaciones con VoiceOver/TalkBack; doesn't rely on color/sound alone.

## Checklist

- [ ] Permisos pedidos en contexto, con pre-explicación y fallback.
- [ ] Estados denegado/bloqueado con explicación y acceso a Ajustes.
- [ ] Push perezoso, token seguro y contenido sin PII.
- [ ] Tap con deep link validado y back stack coherente.
- [ ] Preferencias por categoría; sin spam; badge fiel.
- [ ] Probado en frío, background y foreground; lectores y texto grande.
