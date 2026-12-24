# Sistema de diseño, prototipado y handoff

Esta referencia cubre el tramo entre la idea y el código: cómo construir el sistema
visual en una herramienta de diseño, cómo prototipar estados e interacciones
antes de programar y cómo pasarlo a componentes reales sin perder los tokens,
estados ni accesibilidad. El sistema visual en código está en
[`tokens.md`](tokens.md), [`componentes.md`](componentes.md) y
[`fundamentos-visuales.md`](fundamentos-visuales.md).

## Archivo y organización

- Separa en la herramienta de diseño (Figma o equivalente) dos zonas: **sistema de
  diseño** (tokens, estilos, componentes, iconos, ejemplos) a un lado y **flujos**
  (pantallas y prototipos) al otro.
- Nombra capas, frames, componentes y variantes con el nombre semántico del
  producto; una capa llamada `Rectangle 24` no ayuda a nadie ni a ti en tres meses.
- Agrupa el sistema por categorías: básicos (botones, campos, acordeones, alertas),
  iconos (UI/navegación), etc.
- Añade una descripción corta a cada token, componente y variante: para qué sirve y
  cuándo usarlo. El archivo debe entenderse sin su autor.
- Documenta las decisiones no obvias en el proyecto (`DESIGN.md`/decisiones), no
  solo en la herramienta; el código y el diseño deben contar la misma historia.
- Un componente repetido se crea una vez y se instancia; no dupliques pantallas
  completas ni hagas "componentes" que son una pantalla entera.

## Estilos y tokens en diseño

- **Estilos de texto** para toda la escala (`display`, `title`, `headline`, `body`,
  `bodySm`, `label`, `caption`) con peso y line-height coherentes con `tokens.md`;
  nada de tamaños sueltos por pantalla.
- **Estilos de color** con nombre semántico (`background`, `surface`, `ink`,
  `inkSecondary`, `inkTertiary`, `border`, `fieldBorder`, `accent`, `accentInk`,
  `danger`, `success`, `warning`, `focus`) y una nota de uso; no uses el hex directo
  en los componentes.
- Tema claro y oscuro derivados de los mismos roles; no una inversión automática.
  Guarda las variantes de icono/fondo claro y oscuro en el sistema (ver
  `tema-y-sistema.md`).
- Espaciado, radios, bordes y sombras salen de la escala de 4 pt y de los tokens;
  el diseño no debe inventar valores que luego no existan en código.
- Contrasta en la herramienta con el mismo criterio que en código (4.5:1 texto,
  3:1 UI); el script de contraseña de la skill mide los roles, no el ojo.

## Componentes: variantes, propiedades e instancias

- Construye cada componente con **auto layout** (flex en código): dirección,
  padding, gap, `fill container`, `hug contents`, wrap y altura mínima; evita anchos
  y alturas fijos salvo iconos o elementos decorativos.
- Expón **propiedades de componente** para lo que cambia por uso: texto, icono
  izquierdo/derecho (intercambio y visibilidad), tipo, estado. No obligues a
  "destachar" la instancia para editar un hijo.
- Modela **estados como variantes**, no como copias: `default`/`pressed`,
  `collapsed`/`expanded`, `active`/`inactive`, `success`/`warning`/`error`/`info`,
  `light`/`dark`. Mantén un orden de propiedades estable (tipo, estado, tamaño).
- **Instancias anidadas**: un botón dentro de una tarjeta o de una barra de
  navegación; expón las propiedades del hijo que el padre necesita (texto del
  botón, icono, color) y documenta qué se hereda.
- En navegación, modela una única barra con variante de sección activa
  (`dashboard`/`lista`/`conectar`/`aprender` o las del producto) en lugar de una
  barra distinta por pantalla; en código, un componente con `activeTab` y un
  navegador real.
- Usa `wrap` para chips/filtros y `fill container` para bloques que deben crecer;
  prueba con textos largos y con anchos de 320/375/430 antes de darlo por cerrado.
- La altura mínima evita que un componente baile cuando el icono falta o cambia;
  si el icono es opcional, su ausencia no debe mover el layout.

## Prototipado de interacciones

- Prototipa **estados e interacciones reales**, no solo enlaces entre pantallas:
  pressed, focus, expandir/colapsar, selección, error y transición de navegación.
- Antes de prototipar, decide la jerarquía de navegación (tabs, stack, sheet,
  pantalla completa) con `navegacion.md`; no conviertas cada pantalla en un modal.
- Transiciones estándar: entrada de subpágina con dirección (push/slide) y scrim
  si la pantalla anterior queda detrás; sheet con arrastre; accordion que empuja el
  contenido; nada de animaciones decorativas en bucle.
- Si la herramienta empareja capas por nombre y anima cosas que no quieres, cambia
  el nombre de las capas ajenas al movimiento o desactiva esa animación en ese
  enlace; documenta el motivo. No cambies el comportamiento real de la app por una
  limitación de la herramienta.
- Comprueba el prototipo en **modo dispositivo** (con overlay de safe areas si
  está disponible) y, mejor, en un móvil real: targets, scroll, teclado, safe area
  y botón atrás.
- El prototipo no es la app: el chrome de estado/notch/indicador inferior solo sirve
  para presentar capturas; en código lo provee el sistema operativo. Por eso el
  marco de presentación nunca usa valores fijos como diseño real.
- Reduced motion y lectores: en prototipo, deja al menos un camino sin animación
  compleja y revisa que los estados no dependan solo del color.

## Handoff a código

- Antes de implementar, escribe la **matriz de estados** de cada componente
  (`default`, `pressed`, `focus`, `disabled`, `loading`, `error`, `selected`,
  `expanded`…) y qué variante visual le corresponde; lo que no esté en diseño, se
  decide antes de programar.
- Traduce el componente a una API de código explícita: props (`label`, `icon`,
  `loading`, `selected`, `disabled`, `onPress`, `accessibilityLabel`...) y tokens,
  no a valores mágicos copiados del archivo de diseño.
- Reutiliza el componente del design system del proyecto si ya existe; si el
  diseño propone una variante nueva, documéntala en el sistema antes de usarla.
- Asegura los estados que el diseño suele omitir: vacío, carga, error, sin permiso,
  offline, texto grande y reduced motion (ver `patrones-de-pantalla.md`).
- Comprueba la correspondencia en el código con tests (RNTL) y en dispositivo; un
  "se ve igual en Figma" no es una verificación de interacción.
- No copies una estética concreta de un tutorial o de una app conocida: copia
  principios, jerarquía y convenciones; la identidad sale del brief y de
  `direccion-de-arte.md`.

## Qué evitar

- Estilos sueltos y colores hex repetidos en componentes; componentes sin variantes
  de estado.
- Componentes de ancho fijo que se rompen en pantallas pequeñas o con texto grande.
- Instancias separadas (sin componente) que divergen con cada cambio.
- Prototipar solo el camino feliz y olvidar error, vacío, carga y teclado.
- Animar capas por inercia al cambiar de pantalla; transiciones largas o rebotes.
- Diseñar el chrome falso como si fuera UI real o copiar pantallas de terceros.

## Checklist

- [ ] Archivo ordenado: sistema de diseño separado de flujos; capas y variantes
      con nombres semánticos y descripción de uso.
- [ ] Estilos de texto/color y tokens sincronizados con `tokens.md`; claro/oscuro.
- [ ] Componentes con auto layout (`fill`, `hug`, `wrap`, altura mínima), propiedades
      expuestas y variantes de estado; instancias anidadas documentadas.
- [ ] Barra/navegación modelada una vez con variante de estado activo.
- [ ] Prototipo probado en dispositivo/mirror: pressed, focus, expandir, error,
      subpágina con scrim y back.
- [ ] Sin animaciones no deseadas por coincidencia de capas; transiciones y reduced
      motion definidos.
- [ ] Matriz de estados y API de props escritas antes de programar; tokens y
      componentes reutilizados.
- [ ] Estados vacío/carga/error/sin permiso/offline y texto grande incluidos en el
      diseño.
- [ ] Chrome de sistema (status bar/indicador) no convertido en UI fija inventada.
- [ ] Nada de copiar identidad o pantallas de terceros; solo principios y
      convenciones.
