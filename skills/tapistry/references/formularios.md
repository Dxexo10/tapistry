# Formularios móviles

Un formulario móvil se diseña para ser completado con un pulgar, sin teclado
externo, con interrupciones y con errores recuperables. Simple por defecto:
etiqueta visible, un campo por fila, teclado correcto y validación que no
castiga mientras escribes. El comportamiento del teclado está en
[`teclado-y-formularios.md`](teclado-y-formularios.md). Las reglas de decisión,
memoria y progreso están en [`leyes-ux.md`](leyes-ux.md).

## Estructura

- **Una columna**, label **siempre visible** encima del campo; placeholder
  solo como ejemplo, nunca como label.
- Altura mínima 44/48; padding interno 12–14; radio 8; `fieldBorder` ≥3:1.
- Ayuda debajo del campo en una frase; error debajo con texto + icono, reservando
  espacio para no mover el layout.
- Formularios largos: divide en secciones tituladas o pasos (stepper 2–4); no
  apiles 15 campos seguidos sin jerarquía.
- Campos relacionados pueden compartir fila solo si ambos caben con texto grande
  (p. ej. dos fechas cortas); si no, apila.
- Un solo botón primary por bloque visible; acciones secundarias ("Cancelar")
  separadas y con label explícito.
- Marca qué es obligatorio (`required` + indicador accesible) y no uses asteriscos
  sin explicación.

## Tipos de campo

| Campo | Reglas móviles |
| --- | --- |
| `Text` | `autoCapitalize` según dato; `maxLength` si el servidor lo limita; sin `onChange` que dispare red |
| `TextArea` | Multi-línea con contador si aplica; crece hasta un máximo y luego scroll |
| `Select` / `Picker` | Sheet con lista/buscador para >4 opciones; 2–4 opciones pueden ser segmented/chips |
| `Date` / `Time` | Picker nativo (iOS wheel/calendario, Android date/time) o sheet coherente; nunca un texto libre sin formato |
| `OTP` | `textContentType="oneTimeCode"` (iOS) / `autoComplete="one-time-code"` (Android); un solo slot visual con caret o campos que avanzan; pegar funciona |
| `Teléfono` | `inputMode="tel"`; teclado telefónico; formato local al perder foco; prefijo/país si aplica |
| `Número/Moneda` | `inputMode="decimal"`; separadores locales; rechaza letras sin borrar lo escrito; céntimos en entero |
| `Contraseña` | `secureTextEntry` con toggle accesible de mostrar/ocultar; autofill de gestor de contraseñas; no bloquees pegar |
| `Checkbox`/`Radio` | Área táctil completa de la fila; label junto al control; radio para opciones excluyentes |
| `Switch` | Solo para preferencias de efecto inmediato; si requiere guardar, usa checkbox/radio |
| `Fotos/Documentos` | Botón de adjuntar con sheet (cámara/galería/archivo), vista previa y quitar; ver `media-y-archivos.md` |

- Autofill: `textContentType` (iOS) + `autoComplete` (Android) por campo
  (`emailAddress`, `password`, `newPassword`, `username`, `name`, `tel`,
  `postalCode`, `streetAddress`, `oneTimeCode`). No lo omitas en login/alta.
- `OTP` y códigos: no mostrar teclado de texto, no aplicar corrección automática ni
  autocapitalize, y no guardar el código como texto plano en logs.

## Validación

- **Al salir del campo** y **al enviar**; no marques error en cada tecla mientras
  el usuario aún está escribiendo (salvo validación de formato en vivo que ayude).
- Valida en el cliente para dar feedback inmediato y en el servidor como fuente de
  verdad; mapea errores del servidor de vuelta a campos concretos.
- Errores: qué pasó + cómo corregir, junto al campo, con icono/tono y anuncio al
  lector. No solo borde rojo.
- **Resumen de errores** en formularios largos/multi-paso: lista de errores al
  enviar, con foco al primer error o al resumen; cada entrada enlaza al campo.
- Validación asíncrona (email/username): debounce, cancela peticiones anteriores,
  muestra estado "comprobando" sin bloquear el resto; un resultado obsoleto no debe
  pisar el actual.
- Cambios en el campo tras un error: limpia el error cuando el valor pasa a ser
  válido, sin esperar al siguiente submit.
- No ocultes el submit como única señal de error; el usuario debe ver qué falla
  incluso con teclado cerrado.

## Envío, estado y cambios sin guardar

- Estado de submit: `idle → submitting → success | error`; deshabilita el botón
  mientras envía (mantén el ancho), muestra spinner en el lugar del icono y evita
  doble submit por doble tap.
- Idempotencia o clave de idempotencia en acciones críticas; no confíes solo en el
  botón deshabilitado.
- **Cambios sin guardar:** lleva estado `dirty`/`pristine`; si vuelve atrás o se
  cierra un flujo, confirma con un dialog accesible ("Descartar cambios") y
  preserva lo escrito si el usuario se arrepiente.
- **Borradores:** si el flujo es largo, autoguarda borrador local (storage) y
  restáuralo al volver; indica "borrador guardado" sin interrumpir.
- Éxito: feedback breve (visual + haptic `Success`); si el cambio ya es evidente,
  no lo repitas con toast.
- Tras enviar, navega al destino esperado y elimina el estado del formulario o
  restáuralo con intención; evita que volver atrás reintroduzca datos duplicados.

## Formularios multi-paso

- Stepper visible con número de paso y progreso accesible ("Paso 2 de 4").
- Valida el paso actual antes de avanzar; no bloquees el paso por campos que el
  usuario aún no ha visto.
- Conserva lo escrito al volver atrás; un paso opcional se puede saltar con
  claridad.
- No pidas permisos en el primer paso ni al abrir el formulario; pídelos en el
  paso donde aportan valor.
- Guarda borrador entre pasos y permite salir y volver sin perder datos.

## Accesibilidad

- Labels visibles y asociados; errores anunciados; orden de foco lógico; foco al
  primer error tras submit fallido.
- No dependas del color; usa icono/texto y `accessibilityState` correcto
  (`checked`, `disabled`, `busy`).
- Texto grande: campos multilínea no tienen altura fija; labels no se recortan;
  mascaras/formatos no parten el texto.
- Prueba con teclado externo y lector: Tab/Enter y anuncio de errores.

## Qué evitar

- Placeholder como único label; labels flotantes que desaparecen al escribir.
- Validar todo en el submit y dejar el formulario en silencio si falla.
- Pedir contraseña en un campo `secureTextEntry` sin toggle ni autofill.
- `onChange` que lanza fetch por cada tecla sin debounce/cancelación.
- Limpiar el formulario antes de confirmar la creación o perder datos al volver.
- Ocultar el error de un campo cuando el usuario no lo ve (p. ej. arriba fuera de
  pantalla) sin hacer scroll/resumen.
- Reutilizar un `Dialog` para formularios medianos; usa sheet o pantalla.

## Elementos de la plantilla

- [`../assets/tactile-pressable.tsx`](../assets/tactile-pressable.tsx) para botones
  con press feedback y estados.
- `ejemplo-pantalla-minima.md` muestra lista/estado; el formulario puede seguir el
  mismo contrato de tokens y estados.
- Reglas de componentes: [`componentes.md`](componentes.md).

## Checklist

- [ ] Label visible por campo; ayuda y error reservan espacio.
- [ ] `inputMode`/`keyboardType`/autofill/returnKey correctos.
- [ ] Validación al salir y al enviar; error por campo y resumen si hace falta.
- [ ] Submit único, estado submitting, idempotencia y error recuperable.
- [ ] Dirty guard y borrador si el flujo es largo.
- [ ] Multi-paso con stepper accesible y datos conservados.
- [ ] Probado con una mano, texto grande, lector y teclado abierto.
