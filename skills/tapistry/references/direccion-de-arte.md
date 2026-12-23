# Dirección de arte: diseñar con carácter, no con plantilla

Objetivo: que la interfaz se sienta **de este producto**, no de un catálogo de
plantillas ni del promedio de lo que suelen generar las IA. El carácter viene de
decisiones estructurales (composición, jerarquía, tipografía, tacto), no de
decorar una pantalla genérica.

## Por qué una interfaz sale genérica

- Se elige el default de la categoría sin mirar el brief: grid de cards iguales,
  todo centrado, hero + features + CTA.
- Paleta "de IA": índigo/violeta en degradado, azul oscuro con neón cian, o crema
  con terracota sin razón de dominio.
- Tipografía por inercia (Inter/SF por defecto) sin decidir contraste ni escala.
- Adornos que no comunican: glass/blur, gradientes, sombras grandes, bordes
  animados, emojis como iconos.
- Demasiados patrones a la vez: pills, cards, tabs flotantes, badges, FAB, todo
  con el mismo peso.
- La misma receta de composición repetida en todas las pantallas.
- Copy promocional genérico ("Seamless", "Effortless", "Potencia tu...") y datos
  inventados.
- Copiar una referencia por su silueta, no por su principio.

## Método: deconstruir, decidir, construir

1. **Lee el brief y los materiales.** Producto, usuario, tarea, dominio, marca
   (si existe), referencias aportadas. Detecta el vocabulario real del usuario.
2. **Escribe la tesis visual en una frase.** Une carácter + forma de trabajar:
   "Una libreta de campo: jerarquía editorial, papel cálido, un solo acento bronce
   y respuesta al toque breve y seca." Si la frase podría aplicarse a cualquier
   app, aún no es una tesis.
3. **Elige 3 decisiones estructurales** ligadas al dominio: composición principal,
   estrategia de navegación y sistema tipográfico. El color no es una decisión
   estructural; es consecuencia.
4. **Define la firma.** Un detalle reconocible y funcional que solo este producto
   tiene: un tratamiento de cifras, una geometría, un gesto táctil, una forma de
   agrupar listas. Debe servir a la tarea, no decorar.
5. **Fija tokens y contratos** (color, tipo, espacio, radio, elevación, movimiento,
   haptics) desde `tokens.md` y `tacto.md`, no sobre la marcha.
6. **Construye y somete a las pruebas** de abajo antes de cerrar.

No conviertas esto en una fase de aprobación si el brief es claro: expón la tesis
en 3–5 líneas y continúa. Pregunta solo si falta un dato que cambie el resultado.

## Deconstruir referencias sin copiar

Cuando el usuario aporta una captura, una app o una marca:

- Nombra **qué principio** produce su carácter: alineación editorial, contraste
  extremo de escala, densidad controlada, color funcional, movimiento contenido,
  tipografía con jerarquía inusual, etc.
- Conserva el principio y adapta la forma al dominio actual; nunca dupliques
  layout, paleta, logos, iconos ni textos de la referencia.
- Escribe una línea: "Tomo de la referencia X el principio Y; lo aplico a este
  producto como Z".
- Si dos referencias se contradicen, elige una intención, no mezcles recursos de
  ambas.

## Pruebas de identidad

Antes de entregar, pasa estas cuatro pruebas (si falla una, ajusta una decisión
estructural):

1. **Prueba de transferencia:** ¿la misma navegación, composición y jerarquía
   serviría sin cambios para otro producto? Si sí, ancla al menos una decisión al
   dominio, al contenido o a la tarea.
2. **Prueba sin marca:** quita logo y color. ¿La organización de la información y
   los patrones de interacción siguen teniendo intención? Si no, es una plantilla
   con otra piel.
3. **Prueba de tarea:** ¿el foco visual ayuda a decidir, comprender o completar
   la acción principal? Si solo decora, descártalo.
4. **Prueba de uso:** ¿la firma visual sigue siendo legible, accesible y cómoda
   durante el uso real, con una mano, al sol y con texto grande? Si no, modérala.

## Firma táctil y de movimiento

El tacto es parte de la identidad, no un extra:

- Define una **física propia** coherente: escala de press (0.97), spring de salida
  y mapa de haptics consistente en toda la app (`tacto.md`).
- Un **momento autoral** por pantalla como máximo (p. ej. una entrada editorial
  breve); el resto del movimiento es funcional y silencioso.
- El haptic tiene firma: qué acciones vibran y con qué fuerza; nunca en scroll,
  disabled ni teclado.
- Reduced motion y lectores conservan el carácter por jerarquía y espacio, no por
  animación.

## Tipografía con decisión

- Usa la fuente del sistema para producto/utilidad salvo que la marca justifique
  una familia propia; si usas display, limita su uso a títulos y cifras.
- Una pareja como máximo (sans + serif o una sola familia con contraste de peso).
- Jerarquía por tamaño, peso y espacio; no por tres pesos y cuatro colores.
- Cifras con `tabular-nums`, alineadas en tablas/listas; define el tratamiento de
  números destacados y repítelo.
- Evita all-caps decorativo, tracking arbitrario y títulos de 3 líneas en el cuerpo.
- Prueba con Dynamic Type: la jerarquía debe sobrevivir sin cortar contenido.

## Color con razón

- Deriva el acento del dominio y del brief; si no hay marca, justifica la paleta
  en una línea. No uses índigo/violeta de IA por defecto.
- Neutros con temperatura decidida (cálido, frío, papel, grafito) y un solo acento
  (≤10 % de superficie).
- El color confirma jerarquía y estado; nunca la crea por sí solo.
- Mide contraste AA con `scripts/check-contrast.mjs`; no estimes.
- Un tema oscuro, si se pide, se deriva de los mismos tokens semánticos.

## Composición y ritmo

- Prefiere una decisión clara por pantalla (lista editorial, detalle con cabecera
  fuerte, resumen con cifra protagonista) en lugar de apilar cards uniformes.
- Usa el grid de 12 columnas y el espacio en blanco como estructura; alterna
  recetas entre pantallas consecutivas para dar ritmo.
- Listas con filetes y filas bien alineadas antes que tarjetas con sombra.
- Un ancla visual por pantalla; no compitas contigo mismo.
- El estado vacío/formulario/dashboard hereda la misma tesis; no es un anexo.

## Catálogo de clichés para evitar (y qué hacer en su lugar)

| Cliché | En su lugar |
| --- | --- |
| Degradado índigo/violeta "de IA" | Un acento derivado del dominio, medido, plano |
| Glassmorphism/blur decorativo | Superficies opacas con borde o elevación única |
| Grid de cards idénticas con sombra | Filas con filetes, secciones y espacio |
| Todo centrado, hero + 3 features | Composición editorial asimétrica o lista funcional |
| Emoji como icono | Iconos de una familia, trazo y tamaño consistentes |
| Gradiente de texto / bordes animados | Énfasis por tamaño, peso y color sólido |
| Sparkline o anillo decorativo sin datos | Gráfico con dato real, unidad y fuente, o nada |
| Tabs flotantes/pill nav por moda | Tab Bar nativa si hay 3–5 secciones reales |
| Exceso de pills y badges | Etiquetas cuando distinguen estado o categoría |
| Copy genérico y claims sin evidencia | Verbos concretos, datos verificables o silencio |
| Animación en todo | Un momento autoral; el resto responde al tacto |
| Neobrutalismo/gen "retro" por moda | La decisión que el dominio pide, sin disfraz |

## Checklist anti-genérico

- [ ] Existe una tesis visual escrita en una frase y sostiene la pantalla.
- [ ] Al menos una decisión estructural (composición, navegación, tipo o tacto)
      nace del dominio y no del default.
- [ ] Pasa las pruebas de transferencia, sin marca, tarea y uso.
- [ ] Hay una firma funcional reconocible (y una sola).
- [ ] El color tiene razón de dominio y está medido; no hay paleta de IA.
- [ ] La tipografía tiene jerarquía decidida y sobrevive a Dynamic Type.
- [ ] No aparece ningún cliché de la tabla sin justificación; los adornos que no
      comunican se eliminaron.
- [ ] El tacto (press, spring, haptics) es coherente con la identidad.
- [ ] Ninguna pantalla consecutiva repite la misma receta de composición.
