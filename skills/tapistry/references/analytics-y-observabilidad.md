# Analytics, flags y observabilidad

Los datos de uso sirven para decidir, no para rellenar dashboards. Define una
taxonomía pequeña, consiente y anonimizada, mide lo que duele (errores, arranque,
pasos del flujo) y hazlo sin filtrar PII. La privacidad es parte del contrato
(`seguridad-privacidad.md`).

## Taxonomía de eventos

- Nombres estables `objeto_accion` en snake_case (`project_created`,
  `filters_applied`, `checkout_failed`); documenta cada evento, cuándo se dispara y
  sus props en un catálogo del proyecto.
- Props tipadas y acotadas: ids seudonimizados, enums cerrados, números/cantidades;
  nunca emails, tokens, contraseñas, contenido libre, nombres de archivo ni PII.
- Un evento por acción significativa; evita eventos por cada tecla/scroll y
  duplicados por re-render.
- Incluye contexto útil y estable: pantalla, origen de navegación, versión de app,
  plataforma; no incluyas identificadores publicitarios sin consentimiento.
- Los ids de usuario/anonimización deben ser consistentes pero reversibles solo si
  el usuario consiente; rota/elimina según política de retención.
- Trata todo dato de analytics como no confiable: valida/enums y descarta lo
  inválido en el borde.

## Consentimiento y privacidad

- Respeta **ATT** (iOS) y opt-out/consentimiento (GDPR/regiones): no inicialices
  SDK de tracking antes de consentir; si rechaza, deshabilita recolección no
  esencial y funcionalidad sin perder core.
- Registra el estado de consentimiento y respeta cambios en caliente; no uses
  patrones oscuros (botón "Aceptar" escondido o checkbox premarcado).
- Minimiza: si una métrica no alimenta una decisión, no la recojas.
- Documenta en la política de privacidad qué se recoge, para qué, cuánto se
  retiene y cómo borrarlo; la eliminación de cuenta debe limpiar analytics
  vinculables.
- La app debe funcionar sin analytics; nunca bloquees el uso por no consentir.

## Feature flags y experimentos

- Un servicio/archivo de flags con **kill switch** y valores por defecto seguros
  si la red falla o el flag no existe; la app no arranca rota por un flag.
- Rollout gradual por porcentaje/segmento/determinista (hash de id) para no romper
  cachés ni variar entre renders; evalúa una vez y propaga.
- Evita flicker de UI por flags remotos: decide antes del primer frame relevante o
  con estado de carga coherente.
- Experimentos: una hipótesis, una métrica primaria, tamaño de muestra y duración
  definidos; no cambies el experimento a mitad; gana la opción con mejor métrica
  (y no peor accesibilidad/rendimiento).
- Los flags antiguos se eliminan cuando termina el rollout; no acumules deuda de
  `if (flag)` por todas partes.

## Errores, crashes y logging

- `ErrorBoundary` + crash reporting con release/versión y símbolos/source maps
  subidos; breadcrumbs de navegación/acciones **sin PII**.
- Captura errores de red/API de forma agregada (status, endpoint, código) y
  errores de dominio; no inunden el dashboard con ruido esperado (401/offline).
- Logs estructurados (nivel, módulo, mensaje) y correlación por request; no
  loguees tokens, cuerpos sensibles ni respuestas completas.
- Monitoriza tasas de crash-free sessions, ANR/hangs y errores de inicio; alerta
  con umbrales claros, no por cada evento.
- Prueba el flujo de crash en staging (botón de debug en build internal) y verifica
  símbolos.

## Rendimiento y producto

- Métricas clave: tiempo a primer frame útil, time to interactive, éxito de
  acciones críticas, latencias de red p50/p95, uso de memoria en flujos largos.
- Pantallas/flows: funnel de onboarding, abandono en pasos, reintentos de mutación;
  diseña eventos para responder a una pregunta concreta.
- Dashboards: una vista por objetivo, con la definición de cada métrica; evita
  métricas vanidad sin acción asociada.
- A/B de rendimiento: mide en dispositivo medio/bajo, no solo flagship.
- Aplica Pareto (80/20): instrumenta y prioriza el 20 % de flujos/errores que
  genera el 80 % del valor o del abandono (ver [`leyes-ux.md`](leyes-ux.md)).
- Alertas accionables con owner y enlace a runbook; evita fatiga de alertas.

## Debug y pruebas

- Pantalla de debug solo en builds `development`/`internal` (no accesible en
  producción); nunca incluya datos reales/sensibles.
- Tests de analytics: asserts de nombre/props permitidos; un test falla si se
  filtran campos prohibidos.
- Prueba consentimiento rechazado/concedido, sin red (cola offline), cambio de
  flag en caliente, kill switch y experimento asignado de forma determinista.
- Verifica que el SDK no añade latencia de arranque (mide antes/después) y que
  sobrevive a background/cold start.

## Checklist

- [ ] Catálogo de eventos estable y acotado; sin PII ni secretos.
- [ ] Consentimiento ATT/GDPR antes de SDKs no esenciales; la app funciona sin ellos.
- [ ] Flags con default seguro, kill switch, rollout determinista y sin flicker.
- [ ] Crash reporting con símbolos/source maps; breadcrumbs sin PII; alertas útiles.
- [ ] Métricas de rendimiento/flujo con definición y dashboards accionables.
- [ ] Debug screen solo internal; tests impeden campos prohibidos.
- [ ] Probado sin red, consentimiento rechazado, cambio de flag y cold start.
