# Widgets, Live Activities y extensiones

Las extensiones del sistema sacan la app de su ventana: widgets de inicio,
actividades en vivo, atajos, menús y hojas de compartir. Son potentes porque
reducen pasos, y caras porque viven con presupuestos del sistema, permisos y
entitlements propios. Añádelas solo si la tarea gana de verdad.

## Cuándo añadir una extensión

- **Widget:** dato o acción que el usuario quiere ver sin abrir la app (próximo
  evento, saldo, progreso de hábito, "nuevo registro"). No para publicidad ni un
  widget que solo abre la app.
- **Live Activity / Dynamic Island (iOS):** procesos con inicio-fin visible
  (entrega, viaje, temporizador, partido). No para notificaciones persistentes sin
  evento real.
- **App Shortcuts / Quick Actions:** acciones repetidas que se lanzan desde el
  icono/assistant; 2–4 atajos, con deep link validado.
- **Share Extension:** recibir contenido desde otras apps (texto/url/pantalla);
  una acción clara y feedback antes de cerrar.
- **App Intents/Widgets Android:** integra con el sistema (Glance/App Widgets) si
  el producto lo pide y hay mantenimiento real.

## Arquitectura y datos

- Las extensiones no comparten memoria con la app: sincroniza por **App Groups**
  (iOS) / archivos o DataStore compartido (Android) o vía backend; define un
  esquema/versionado de datos compartidos.
- Guarda solo lo mínimo y sin secretos/PII innecesaria; la extensión lee de un
  snapshot, no hace scraping/peticiones largas.
- Separa la lógica de snapshot en código compartido (`domain`/`data`) y prueba
  fuera de la UI. El widget no es un mini-app con red arbitraria.
- El widget y la extensión escriben/leen al mismo store con locks o cola; cuida
  condiciones de carrera y datos obsoletos (muestra "actualizado hace…").
- Enlace profundo desde el widget/atajo a la pantalla exacta usando el validador de
  rutas (`enrutado-deep-links.md`); si falta sesión, redirige a login y retoma.
- Las extensiones pueden tener bundle id/entitlements/provisioning propios: documenta
  credenciales y añádelos a perfiles EAS (`build-y-release.md`).

## Presupuestos y sistema

- **Widgets iOS:** los refrescos son limitados (timeline); planifica actualizaciones
  con `TimelineReloadPolicy`/timeline entries y pide reload desde la app al cambiar
  los datos. No simules tiempo real en un widget.
- **Widgets Android:** respeta `updatePeriodMillis`/WorkManager y ahorro de
  batería; evita polling; widgets responsivos a tamaños; usa Glance si el proyecto
  está en Compose.
- **Live Activities:** duración y presupuesto limitados; actualiza solo con cambios
  reales; cierre/finaliza al terminar; no uses por notificaciones sin fin.
- **Atajos/menús:** 2–4 acciones, labels cortos, targets accesibles; no dupliques
  todo el menú de la app.
- **Share Extension:** UI mínima, no bloquees al sistema; maneja cancelar y errores;
  valida datos recibidos (trata como externos no confiables).
- Respeta tema (claro/oscuro), texto grande y reduced motion en la extensión;
  widgets no animan en bucle.

## Privacidad, permisos y seguridad

- Las extensiones no deben exponer datos sensibles en la pantalla de inicio/bloqueo
  sin control del usuario; permite ocultar detalles ("Privacidad en widget").
- No pidas permisos nuevos en la extensión sin contexto; si necesita ubicación/
  cámara, usa la app principal o explica y solicita en un flujo claro.
- Valida todo input del share sheet/intent; no ejecutes URLs ni comandos.
- No guardes tokens en el store compartido; si la extensión necesita auth, usa un
  token específico de alcance mínimo (o comparte solo datos derivados).
- Revisa que la extensión no filtre logs/PII a crash reports del proceso extensión.

## Pruebas y checklist

- [ ] Extensión justifica la tarea (no abre la app sin más); 2–4 atajos si son cortos.
- [ ] Snapshot/datos compartidos versionados por App Group/store; lógica probada.
- [ ] Deep link/shortcut valida ruta y sesión; back stack coherente al abrir.
- [ ] Presupuesto de refresco respetado (timeline iOS, WorkManager/period Android,
      Live Activity finalizada).
- [ ] Tema claro/oscuro, texto grande, reduced motion y RTL en el widget/extensión.
- [ ] Privacidad en pantalla de bloqueo; sin secretos/PII en el store compartido.
- [ ] Permisos/entitlements/provisioning documentados y en EAS.
- [ ] Probado en dispositivo real y builds de tienda; estados vacío/error/obsoleto.
- [ ] El share intent valida entrada externa; cancelar no rompe la app.
