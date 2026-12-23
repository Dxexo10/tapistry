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

## Contenido en pantalla y portapapeles

- Para datos sensibles evita capturas si el proyecto lo permite (FLAG_SECURE en
  Android; overlay/detección en iOS); avísalo si cambia la experiencia.
- No copies al portapapeles de forma automática datos sensibles; si ofreces
  "Copiar", que sea una acción explícita y con feedback.
- Cuidado con notificaciones/snackbars que revelen datos en pantalla bloqueada.
- Formularios: autofill es útil, pero no guardes códigos únicos en campos
  inesperados.

## Red y contenido remoto

- HTTPS obligatorio; sin cleartext HTTP. Rechaza certificados inválidos y muestra
  error con reintento.
- No incrustes secretos/API keys en el bundle; las claves públicas de terceros se
  restringen por plataforma y dominio.
- Valida y tipa respuestas del servidor en el borde; trata HTML/textos remotos como
  datos, no como código.
- Sanitiza enlaces externos antes de `Linking.openURL`; confirma cuando el destino
  sale de dominios conocidos.
- En WebViews (si existen): sin JS arbitrario, origen permitido, sin handlers
  puente innecesarios.

## Privacidad y permisos de datos

- Recoge solo lo mínimo necesario; si no lo usas, no lo pides.
- iOS Tracking Transparency (ATT): pide tras explicar valor; sin tracking si el
  usuario rechaza.
- Permisos de ubicación con granularidad (mientras se usa / siempre) y explicación;
  usa ubicación aproximada si basta.
- Analytics y crash: anonimiza, respeta opt-out y no envíes identificadores
  estables con fines innecesarios.
- Documenta en el README/privacy del proyecto qué datos salen del dispositivo.

## Checklist

- [ ] Secretos en SecureStore; nada sensible en logs/analytics.
- [ ] Deep links validados contra whitelist y auth.
- [ ] Biometría opcional con fallback; bloqueo de app switcher si aplica.
- [ ] HTTPS y error handling de red; URLs externas validadas.
- [ ] Permisos mínimos y contextualizados; ATT respetado.
- [ ] Capturas/portapapeles protegidos donde el dominio lo exige.

## Nota de privacidad

Evita patrones oscuros (suscripciones enredadas, permisos engañosos, checkboxes
premarcados). La confianza es parte del diseño: el usuario debe poder borrar su
cuenta/datos y exportar lo que produjo cuando el producto lo permita.
