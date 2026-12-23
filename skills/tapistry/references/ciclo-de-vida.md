# Ciclo de vida de la app

Una app móvil no vive en un único estado: entra y sale de primer plano, se
interrumpe, rota, recibe enlaces y a veces el sistema la mata en silencio. Diseña
para reanudar sin perder trabajo y sin consumir más de lo necesario.

## Estados de primer plano

- `AppState` (`active` / `background` / `inactive` en iOS) y
  `Appearance`/`useColorScheme`, `Dimensions`/`useWindowDimensions`, orientación y
  low power mode si aplica.
- **Al volver a `active`:** refresca solo lo que caduca (query stale), reconecta
  sockets/cola, reanuda timers y revalida sesión si corresponde; no rehagáis la
  pantalla desde cero ni recargues todo por defecto.
- **Al ir a `background`/`inactive`:** pausa timers/animaciones/audio, guarda
  borradores, marca el momento de salida y cubre contenido sensible si el producto
  lo exige (app switcher).
- Evita suscripciones duplicadas al volver de background: un listener por ciclo de
  vida, no uno por re-render.
- No dejes polling activo en background ni peticiones que no tengan sentido sin
  pantalla visible; si el dominio requiere background, usa las APIs permitidas y
  documenta la política del sistema.

## Arranque (cold vs warm)

- **Cold start:** splash → hidratación mínima (sesión, tokens, storage) → primer
  frame útil; sin SDKs pesados ni esperas artificiales en el camino crítico.
- **Warm start:** si el sistema recupera el estado, hidrátalo sin duplicar stacks
  ni disparar dos veces la misma query.
- Deep link o push pendiente al arrancar: guárdalo, hidrata sesión y **después**
  navega; no pierdas el destino si aún se está comprobando auth.
- Si el sistema mata la app en background, no asumas que había estado en memoria;
  persiste lo que el usuario no debe perder y ofrece recuperación.
- Splash coherente con el tema (ver `tema-y-sistema.md`) y `preventAutoHideAsync`
  hasta el primer frame útil.

## Interrupciones y cambios del sistema

- Llamadas, notificaciones, Control Center, cambios de audio o permisos pueden
  dejar `inactive`/background en iOS; reanuda sin asumir que hubo un `unmount`.
- Rotación/plegado/multiwindow (`useWindowDimensions`): recalcula layout sin perder
  estado ni campos a medio escribir.
- Teclado abierto al volver de background: no fuerces foco si el usuario no lo pide;
  conserva el contenido del formulario.
- Cambio de tema/reduced motion/texto grande en caliente: re-render con tokens y
  medidas actualizadas sin remontar la pantalla.
- Batería baja / ahorro de energía: evita animaciones pesadas o polling agresivo si
  el sistema lo limita.

## Errores y observabilidad

- `ErrorBoundary` por grupo de ruta/pantalla con UI de recuperación (reintentar,
  volver al inicio) y no pantalla en blanco.
- Crash reporting/analítica configurado con contexto (pantalla, acción) y sin PII
  ni tokens; respeta opt-out/consentimiento.
- Loguea interrupciones relevantes sin ruido (no cada `AppState` en debug de prod).
- Un fallo de red no debe parecer un crash; un crash no debe perderse en silencio.
- Limpia listeners/timers/suscripciones en `unmount`/`beforeRemove` para no dejar
  fugas en transiciones rápidas.

## Pruebas

- Alterna app → background → active en medio de: formulario, lista, swipe, sheet,
  video/audio, teclado abierto y navegación en detalle.
- Mata la app desde el selector y reabre: comprueba restauración de sesión/borrador.
- Prueba deep link/push con app cerrada, en background y en foreground.
- Rota/pliega y cambia tema/texto grande durante la tarea.
- Observa memoria y listeners tras 10–20 ciclos de entrada/salida.

## Checklist

- [ ] Refresco al volver a primer plano solo de lo que caduca; sin recargar todo.
- [ ] Pausa de timers/audio/animaciones y guardado de borrador al salir.
- [ ] Cold start con splash/tema/hidratación y sin SDKs pesados.
- [ ] Deep link/push pendiente se navega **después** de hidratar sesión.
- [ ] Interrupciones, rotación/plegado y cambios de tema/texto no rompen la tarea.
- [ ] `ErrorBoundary` y crash reporting sin PII; listeners limpiados.
- [ ] Probado matando/relanzando la app y con deep links en los tres estados.
