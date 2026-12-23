# Seguridad y privacidad móvil

El dispositivo se pierde, se comparte y se inspecciona. La seguridad es parte de la
experiencia: sesiones que se comportan bien, datos sensibles protegidos y permisos
con sentido. Diseña con minimización de datos por defecto.

## Almacenamiento

- Tokens, contraseñas, claves y secretos en `expo-secure-store` / Keychain /
  Keystore; nunca en AsyncStorage, logs, estado global persistido ni analytics.
- Preferencias y caché no sensible en MMKV/AsyncStorage; si guardas datos
  sensibles en caché, cifra o evita cachearlos.
- Tokens de acceso cortos, refresh rotativo si la API lo permite; limpia todo al
  cerrar sesión.
- No escribas PII ni tokens en `console.log`, crash reports ni grabaciones.

## Deep links y enlaces universales

- Valida la ruta contra una lista permitida; nunca navegues a URLs arbitrarias.
- Verifica auth/permiso antes de abrir una pantalla profunda; si falta, redirige
  con contexto (login → destino) sin abrir contenido.
- Valida parámetros (id, formato) antes de usarlos; nunca los pases a consultas sin
  sanitizar.
- Los enlaces universales/App Links requieren verificación de dominio; documenta
  el esquema y no aceptes dominios ajenos.
- Trata todo deep link como entrada no confiable, incluso si llega por notificación.

## Autenticación y biometría

- Biometría opcional con fallback a passcode (`expo-local-authentication` o
  equivalente); no la uses como única barrera de datos críticos.
- Bloquea la app o cubre contenido sensible al pasar a segundo plano (app switcher)
  si el producto lo requiere; vuelve a pedir biometría al reanudar.
- Re-autentica antes de acciones destructivas o de exportar datos sensibles.
- Cierra sesión por inactividad si el dominio lo exige; muestra el tiempo restante
  de forma accesible.

## Almacenamiento seguro en profundidad

- **Keychain iOS:** usa clase de accesibilidad `kSecAttrAccessibleWhenUnlockedThisDeviceOnly`
  (o equivalente de `expo-secure-store`) para tokens; evita `Always` y sincronización
  con iCloud si no es necesaria. Decida si el dato debe invalidarse al cambiar
  biometría/rotar claves.
- **Keystore Android:** usa Android Keystore (EncryptedSharedPreferences/Keystore vía
  SecureStore); evita backups automáticos del contenedor (`android:allowBackup` y
  reglas de exclusión) y verifica `fullBackupContent`/`dataExtractionRules`.
- Excluye archivos sensibles de backups de iOS (`NSURLIsExcludedFromBackupKey` o
  almacenar en `Library/Caches`/Keychain sin backup) y de Google Backup.
- Cifra cachés con datos sensibles (SQLCipher/MMKV cifrado/archivos cifrados) o no
  las persistas; las preferencias cosméticas pueden quedar en claro.
- Refresh tokens: rotación, detección de reuso, revocación en logout/borrado de
  cuenta; nunca en AsyncStorage ni en logs. Ver `auth-y-sesion.md`.
- Claves de API de terceros en el cliente son públicas por naturaleza; restringes
  por plataforma/dominio (API key restrictions) y no las uses como secreto.
- Limpia almacenamiento al cerrar sesión y al borrar cuenta; verifica que el
  usuario puede eliminar sus datos.

## Red y transporte

- HTTPS obligatorio; en iOS configura ATS (sin excepciones arbitrarias) y en
  Android `networkSecurityConfig` sin `cleartextTrafficPermitted=true` para
  dominios de producción.
- **Certificate pinning:** aplícalo solo si tienes disciplina de rotación (pins de
  respaldo y plan de actualización); un pin caducado deja la app sin servidor. Si
  no puedes mantenerlo, usa TLS estándar y valida respuestas; no "arregles"
  errores de TLS con excepciones globales.
- Valida el host y el esquema antes de abrir URLs/WebViews; no sigas redirects a
  dominios ajenos sin confirmación.
- Rechaza respuestas de certificado inválido y muestra error con reintento; no
  ocultes el fallo con datos falsos.
- No envíes PII/tokens en query strings (logs/proxies); usa headers/cuerpo y
  limpia logs de red.
- Considera App Attest/Play Integrity (o equivalente) solo como señal adicional;
  no como única barrera ni para bloquear usuarios legítimos sin investigación.

## Integridad y entornos

- Root/jailbreak detection es opcional y fácil de falsear; si la usas, que sea un
  riesgo informado o una feature que degrade con gracia, nunca una barrera de
  seguridad principal ni un crash.
- Separa builds dev/staging/prod: flags de debug, logs verbosos, pantallas de
  prueba y certificados de prueba no deben existir en producción.
- Revisa dependencias/SDKs de terceros: qué datos envían, consentimiento y
  actualizaciones; un SDK de analytics/crash no puede saltarse la política.
- Firma de builds con credenciales seguras (ver `build-y-release.md`); no uses
  keystores de desarrollo para tiendas.

## Contenido en pantalla y portapapeles

- Para datos sensibles evita capturas si el proyecto lo permite (`FLAG_SECURE` en
  Android; detección/overlay en iOS); avísalo si cambia la experiencia.
  Ejemplo Android (en tu activity nativa/config plugin):
  `window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)`.
- **App switcher:** cubre/desenfoca contenido sensible al ir a background
  (`AppState` → overlay/blur o `blurView`). No dejes una captura en miniatura de
  datos privados.
- No copies al portapapeles de forma automática datos sensibles; si ofreces
  "Copiar", que sea una acción explícita y con feedback. En iOS/Android modernos,
  el portapapeles puede avisar al usuario/otras apps; evita escrituras silenciosas.
- Desactiva autocorrección/putboard prediction en campos de secretos/códigos
  (`autoCorrect={false}`, `autoComplete` adecuado, `textContentType` no erróneo) y
  evita teclados de terceros para contraseñas si el producto lo exige.
- Capturas de video/audio/notificaciones: considera si revelarán datos en pantalla
  bloqueada; muestra contenido neutro por defecto.

## WebViews y contenido embebido

- Si el proyecto usa WebView: permite solo orígenes allowlisted, sin JavaScript
  arbitrario remoto, sin `file://`/acceso a archivos locales, sin bridges JS-nativo
  innecesarios; valida/limitá los mensajes del bridge con tipos y lista blanca.
- No inyectes HTML/scripts remotos sin sanitizar; trata TextView/HTML remoto como
  texto, no como código.
- La WebView debe respetar autenticación y no compartir cookies/sesiones con
  dominios ajenos; limpia caché/cookies al cerrar sesión si corresponde.
- Prueba que un enlace malicioso/redirección no escape del dominio permitido.

## Privacidad, tiendas y consentimiento

- **Privacy Manifest iOS (`PrivacyInfo.xcprivacy`):** declara colección de datos, APIs
  de motivo y SDKs de terceros; mantenlo al día (ver `build-y-release.md`).
- **Data Safety Android:** declara datos recogidos/compartidos, cifrado y política
  de eliminación; debe coincidir con la app y los SDKs reales.
- **ATT:** pide tracking transparency solo tras explicar valor; sin tracking si el
  usuario rechaza; no uses identificadores publicitarios para otra cosa.
- Consentimiento GDPR/regiones: SDKs no esenciales esperan consentimiento; guarda
  y respeta cambios; la app funciona sin ellos.
- **Derecho de borrado/exportación:** soporta borrado de cuenta/datos y exportación
  cuando el producto lo permita; explica qué se conserva por obligación legal.
- Scrub de logs/crash: sin tokens, PII ni bodies; revisa breadcrumbs de analytics y
  mensajes de error enviados.
- Documenta el inventario de datos que salen del dispositivo y revisa SDKs de
  terceros al actualizarlos; auditá los cambios de política de tus proveedores.

## Consentimiento y datos

- Recoge solo lo mínimo necesario; si no lo usas, no lo pides.
- Permisos de ubicación con granularidad (mientras se usa / siempre) y explicación;
  usa ubicación aproximada si basta.
- Analytics y crash: anonimiza, respeta opt-out y no envíes identificadores
  estables con fines innecesarios (ver `analytics-y-observabilidad.md`).
- Documenta en el README/privacy del proyecto qué datos salen del dispositivo.

## Checklist

- [ ] Secretos en Keychain/Keystore con accesibilidad adecuada y sin backup; nada
      sensible en logs/analytics.
- [ ] Deep links validados contra whitelist y auth; URLs externas validadas.
- [ ] Biometría opcional con fallback; bloqueo de app switcher si aplica.
- [ ] HTTPS/ATS/network config; certificate pinning solo con rotación planificada.
- [ ] Cachés sensibles cifradas o no persistidas; refresco de tokens rotativo.
- [ ] Capturas/portapapeles/teclado protegidos donde el dominio lo exige.
- [ ] WebViews con orígenes allowlisted, sin shell/bridge innecesario.
- [ ] Privacy Manifest / Data Safety / ATT / consentimiento al día y coherentes.
- [ ] Permisos mínimos y contextualizados; borrado de cuenta y exportación operables.
- [ ] Root/jailbreak/App Attest solo como señal adicional, no barrera única.

## Nota de privacidad

Evita patrones oscuros (suscripciones enredadas, permisos engañosos, checkboxes
premarcados). La confianza es parte del diseño: el usuario debe poder borrar su
cuenta/datos y exportar lo que produjo cuando el producto lo permita.
