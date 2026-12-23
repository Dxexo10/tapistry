# Media y archivos

Elegir, ver, grabar y subir media es donde más apps móviles fallan en UX: permisos
sin contexto, imágenes enormes en memoria, subidas sin feedback y reproductores que
siguen sonando al salir. Trata cada archivo como una tarea con estados, no como un
botón mágico.

## Seleccionar imágenes y cámara

- Usa el **picker nativo** (`expo-image-picker` o equivalente): galería, cámara o
  ambos en un sheet claro ("Tomar foto", "Elegir de galería").
- Pide permiso en contexto y con pre-explicación (ver `permisos-y-capacidades.md`);
  si el permiso está bloqueado, ofrece enlace a Ajustes y una alternativa (p. ej.
  elegir de galería si cámara está denegada).
- Permite **selección múltiple** solo si el dominio la necesita; muestra el límite
  y lo restante.
- Compresión y recorte: comprime/redimensiona antes de subir (p. ej. lado máximo
  1200–2000 px según uso, calidad 0.7–0.85, EXIF según política); recorte solo si
  el encuadre es parte de la tarea y con preview clara.
- Vista previa: miniatura con relación real, botón quitar accesible, estado "sin
  adjuntos" con acción; no ocultes el error de un archivo inválido.
- Formatos y límites: valida tipo/tamaño en cliente y servidor; explica el límite
  antes de aceptar, no tras un fallo silencioso.
- **Accesibilidad:** botón de adjuntar con label; cada miniatura con alt/descrípcion
  ("Foto de fachada", "Recibo de enero"); el alt no es el nombre del archivo.

## Subir archivos

- Estado por archivo: `queued → uploading → done | error`, visible con progreso y
  opción **cancelar**; nunca subas sin feedback.
- Conserva el archivo mientras reintenta; reintento manual en error y backoff; la
  cancelación no pierde el resto de la cola.
- Cola secuencial o limitada (2–3 concurrentes) para no saturar red/memoria; en
  offline, encola o deshabilita con mensaje claro (ver `datos-y-estado.md`).
- URL firmada/upload resumible si el backend lo permite; no reintentes desde cero
  un archivo grande sin necesidad.
- No dejes archivos temporales huérfanos; limpia caché temporal al terminar/cancelar.
- Prepara la UI para reintento parcial: muestra "subido", "reintentar", "quitar".

## Imágenes, video y audio

- **Imágenes:** `expo-image` con `cachePolicy`/`recyclingKey`, tamaño servido real,
  placeholder (blurhash/miniatura) y `contentFit` correcto; no uses el original en
  listas; ver `rendimiento.md`.
- **Video:** póster/primera frame, controles nativos si basta, sin autoplay con
  sonido; pausa al salir de pantalla y al ir a background; libera el player al
  desmontar; respeta reduced motion con pausa/control.
- **Audio/grabación:** muestra estado (grabando/parado), duración y botón cancelar;
  pide micrófono en contexto; no grabes en background sin necesidad y para al
  desmontar; indica si el audio se envía a servidor (privacidad).
- **Documentos:** `expo-document-picker` para archivos; comparte con share sheet
  nativo (`Share`/share intent) en vez de reinventar; valida tipo/tamaño y muestra
  nombre + icono.
- **Caché y memoria:** no cargues varias imágenes originales grandes a la vez;
  miniatura en lista, original solo en detalle; evita fugas de blob/URI tras
  desmontar.

## Privacidad y seguridad

- Minimiza el acceso: photo picker/document picker antes que permisos completos.
- No copies archivos sensibles a caché pública ni a logs; revisa metadatos EXIF si
  pueden revelar ubicación.
- Respeta la política de la app para capturas/portapapeles (ver
  `seguridad-privacidad.md`); pide confirmación antes de compartir documentos
  sensibles y no los envíes a dominios ajenos sin validar.
- Muestra claramente qué archivo se envía y cuándo; no subas en background sin
  indicación si el usuario espera control.

## Pruebas y checklist

- [ ] Picker nativo con sheet cámara/galería/archivo; permiso contextual y fallback.
- [ ] Compresión/redimensionado y límites validados en cliente y servidor.
- [ ] Progreso por archivo, cancelar, reintento, cola y offline claros.
- [ ] Miniatura con relación real, quitar accesible y alt/descripción.
- [ ] Video/audio pausan al salir y liberan recursos; reduced motion respetado.
- [ ] Document picker/share sheet nativos; sin caché pública de datos sensibles.
- [ ] Probado con archivo grande, sin red, permiso denegado, lector y texto grande.
