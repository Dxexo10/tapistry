# Copy de interfaz móvil

La voz es sobria, directa y útil: cada texto dice qué pasa y qué puede hacer el
usuario. El copy no adorna; orienta. Escribe en el idioma del producto (por defecto
español en este repo).

## Principios

- **Claro antes que ingenioso.** Si una frase puede leerse de dos formas, reescríbela.
- **Verbo concreto en botones:** "Guardar cambios", "Crear proyecto", "Enviar
  factura"; evita "Aceptar"/"OK" cuando existe una acción específica.
- **Consistente:** el mismo concepto se llama igual en toda la app (no "ítem" y
  "elemento" a la vez).
- **Breve:** labels de 1–3 palabras si caben; explica solo lo necesario.
- **Sin promesas ni cifras inventadas.** No inventes features, porcentajes ni testimonios.
- **Sin gritar:** no uses mayúsculas en botones ni párrafos (salvo etiqueta de sección
  cuando el estilo del producto lo permite).

## Botones y acciones

- Label = resultado de la acción: "Guardar", "Reintentar", "Eliminar proyecto".
- Destructivo: verbos explícitos + consecuencia; confirmación con el nombre del
  objeto ("¿Eliminar este proyecto?").
- Accesibilidad: `accessibilityLabel` puede ser más descriptivo que el label visible
  ("Cerrar" → "Cerrar panel de filtros"), pero mismo significado.
- Loading: mantén el label o cámbialo a "Guardando…" solo si el contexto lo necesita;
  mantén el ancho.
- Evita signos de exclamación y emoji en textos de sistema.

## Estructura

- Títulos: sustantivo o frase corta ("Proyectos", "Nuevo proyecto").
- Subtítulos: una línea de contexto; no repitas el título.
- Ayuda de campo: una frase imperativa o de formato ("2–20 caracteres").
- Separadores: sentido, sin punto final si es etiqueta corta.
- Fechas y números: formato local del proyecto, con unidad y sin ambigüedad.

## Errores

- Explica **qué pasó** + **cómo recuperar**: "No se pudo guardar. Revisa la conexión
  e inténtalo de nuevo."
- Errores de campo: directos y junto al campo ("El correo no es válido").
- Sin culpar al usuario ni jerga técnica; conserva el mensaje y el reintento.
- Anuncia errores al lector de pantalla (`announceForAccessibility`/live region).

## Estados vacíos

- Qué está vacío + por qué/o en qué ayuda + una acción concreta.
- Ej.: "Aún no hay proyectos. Crea el primero para empezar." + botón "Nuevo proyecto".
- Sin "Sin resultados" desnudo: añade cómo recuperar (limpiar filtros, cambiar búsqueda).
- Sin datos: nunca rellenes con cifras inventadas; si es demo, rótulo "datos de ejemplo".

## Destructivos

- Confirma con una frase que describa lo que se perderá; acción destructiva en danger,
  opción cancelar clara.
- Si es posible, ofrece "Deshacer" en snackbar en lugar de solo confirmar.
- Haptic `warning` al confirmar; `success` si la acción se completa.

## Cargando y éxito

- Carga: skeleton/indicador con texto solo si tarda; no uses "Cargando..." en cada
  listín.
- Éxito: feedback visual breve; evita toast cuando el cambio ya es evidente en pantalla.
- No inventes demoras artificiales; no ocultes errores con "Casi listo".

## Checklist

- [ ] Botones con verbo y objeto concretos; consistentes.
- [ ] Errores con causa y recuperación.
- [ ] Vacíos con acción; sin resultados con cómo salir.
- [ ] Labels visibles y accesibles coherentes; sin placeholder como label.
- [ ] Sin mayúsculas grito, exclamaciones ni emoji en sistema.
- [ ] Sin datos/cifras/promesas inventadas.

Para dirección RTL, formatos locales y longitudes de texto, ver
[`i18n-rtl.md`](i18n-rtl.md).
