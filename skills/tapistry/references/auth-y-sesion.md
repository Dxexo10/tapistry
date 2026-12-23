# Autenticación y sesión móvil

La sesión móvil se usa con una mano, se interrumpe, se reautentica con biometría y
se comparte dispositivo. El objetivo es entrar rápido, saber siempre si hay sesión
y salir sin dejar rastro. La base de almacenamiento y biometría está en
[`seguridad-privacidad.md`](seguridad-privacidad.md).

## Estados de sesión

- Modelo explícito: `checking | signedOut | signedIn | refreshing | expired`.
  La UI decide según el estado, no según flags dispersos.
- Al arrancar, hidrata la sesión desde SecureStore antes de renderizar pantallas
  protegidas; splash/skeleton mientras `checking`.
- Expiración: si el refresh falla o el token caduca, pasa a `signedOut` y redirige
  a login con contexto (`returnTo`) sin perder datos del borrador.
- Un solo punto de verdad de sesión (provider/hook `useSession`); las pantallas no
  leen tokens ni llaman a SecureStore directo.

## Login y alta

- Email/teléfono + contraseña, OTP, passkeys o SSO según el producto; no añadas
  métodos que el backend no soporte.
- Campos con `autoComplete`/`textContentType` adecuados (`emailAddress`,
  `username`, `password`, `newPassword`), gestor de contraseñas y **passkeys**
  (iOS/Android Credential Manager) si el backend lo permite.
- **OTP:** `oneTimeCode`/`one-time-code`, autofill del SMS, reenvío con cooldown
  visible, expirar y explicar; permitir pegar. No muestres el código en logs.
- Biometría (`expo-local-authentication` o equivalente) como desbloqueo de una
  sesión ya existente o atajo de login, siempre con fallback a passcode/contraseña;
  nunca como única barrera de datos críticos.
- Errores de credenciales: mensaje claro y genérico (no revelar si el email existe),
  conservar el email, limpiar contraseña, foco en el campo. Bloqueo/rate limit con
  tiempo restante accesible (no captcha sorpresa sin explicación).
- MFA: paso claro, reenvío, "usar otro método"; no pierdas el contexto de la tarea.

## Ciclo de vida de la sesión

- **Refresh tokens** rotativos si la API lo permite; serializa el refresh (un solo
  vuelo) y reintenta una vez la petición que falló por 401. No reintentes en bucle.
- Guarda tokens en `expo-secure-store`/Keychain/Keystore; nunca en AsyncStorage,
  logs ni estado global persistido.
- Al cerrar sesión: limpia tokens, caché de queries, estado en memoria, portapapeles
  sensible y notificaciones si corresponde; vuelve a login y resetea el stack.
- Cierre por inactividad si el dominio lo exige: avisa antes con tiempo restante
  accesible y permite extender; no expulsar sin aviso en medio de un formulario.
- **Borrado de cuenta:** accesible en ajustes, con confirmación y explicación de
  qué se borra/qué se conserva; cumple el compromiso de privacidad.
- App switcher: si el producto lo exige, cubre/desenfoca contenido sensible y
  reautentica al reanudar (ver `seguridad-privacidad.md`).

## Login desde deep links, push y SSO

- Si un push/deep link requiere sesión, guarda el destino y redirige a login; tras
  autenticar, continúa al destino con back stack coherente.
- Enlaces mágicos/códigos de auth: un solo uso, caducidad, validación en servidor,
  no en la URL con secretos de larga duración.
- Passkeys/WebAuthn u OAuth nativo: usa el flujo del sistema (ASWebAuthenticationSession
  / Custom Tabs/AppAuth si aplica) y valida el `redirect_uri`; cierra sesión y
  elimina credenciales del proveedor cuando el usuario lo pida.

## UX y errores

- Progreso visible en login/registro; bloquea doble envío y mantiene el ancho del
  botón.
- No uses snackbar para errores de campo; el error va junto al campo y se anuncia.
- Si el servidor está caído, explica y permite reintentar; no borres credenciales
  por un error de red.
- Pantallas de auth con un solo foco, copy sobrio y salida clara ("Usar otra cuenta").
- Nunca pidas más datos de los necesarios en el alta; no bloquees la exploración
  si el producto permite invitados.

## Accesibilidad y pruebas

- Labels visibles, autofill, lector de pantalla, foco en el primer error, teclado
  correcto y texto grande.
- Prueba: login correcto/erróneo, sin red, refresh fallido, sesión expirada a mitad
  de una acción, logout, borrado de cuenta, deep link a ruta protegida y retorno.
- Prueba biometría concedida/denegada/bloqueada y fallback a passcode.
- Comprueba que cambiar de app/reabrir mantiene o restaura la sesión según el brief.

## Checklist

- [ ] Estado de sesión explícito y provider único; splash durante `checking`.
- [ ] Tokens en SecureStore y refresh serializado/rotativo; limpieza en logout.
- [ ] Login/alta con autofill, OTP/passkeys/biometría según producto y fallback.
- [ ] Errores de credenciales claros, con foco y sin filtrar información.
- [ ] Deep links/push a ruta protegida redirigen y retoman el destino.
- [ ] Cierre por inactividad avisado y borrado de cuenta disponible.
- [ ] Probado offline, con expiración, biometría y lector de pantalla.
