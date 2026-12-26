# Prompts de imágenes — rediseño Clean Corporate

> **Estado 2026-12-05: revisar antes de generar.** Estas cuatro imágenes se pensaron para secciones que la portada ya no usa: "Cómo trabajamos" ahora se dibuja en código (`StepScene`) y el caso principal es `EncapCase`. `FeaturedProjects`, que usaba `ImageSlot`, ya se eliminó.

Cómo usarlas: genera cada imagen, expórtala en **AVIF o WebP** y guárdala en
`src/lib/assets/images/site/` con el **nombre exacto** indicado. El componente
`ImageSlot.svelte` la detecta sola y reemplaza el marcador punteado; no hay que tocar código.

## Estilo común (pegar al inicio de cada prompt)

> Ilustración editorial en técnica de stippling / halftone: miles de puntos de tinta negra
> cálida (#17130F) sobre papel marfil liso (#F7F3EA), con muy pocos micro-puntos verde
> matcha apagado (#5E7A65) como único acento. Mucho papel vacío alrededor del motivo,
> composición calmada y centrada, luz suave, sensación de grabado impreso. Sin texto, sin
> letras, sin logotipos, sin interfaces legibles, sin degradados, sin brillos, sin 3D, sin
> robots, sin circuitos, sin pantallas con código, sin cerezos, torii ni estética anime.

## Imágenes

| #   | Archivo (`site/`)   | Dónde aparece                                 | Proporción   | Tamaño sugerido |
| --- | ------------------- | --------------------------------------------- | ------------ | --------------- |
| 1   | `home-metodo-manos` | Portada · "Cómo trabajamos" (columna derecha) | 4:5 vertical | 1200 × 1500     |
| 2   | `caso-encap`        | Portada · caso principal                      | 16:10        | 1600 × 1000     |
| 3   | `caso-junin360`     | Portada · caso secundario                     | 16:9         | 1600 × 900      |
| 4   | `caso-molaric`      | Portada · caso secundario                     | 16:9         | 1600 × 900      |

### 1 · `home-metodo-manos`

Estilo común + «Dos manos humanas, vistas desde arriba, ordenando con calma una fila de
fichas de dominó sobre una mesa. Las fichas avanzan en línea recta hacia el borde inferior,
como pasos de un proceso. Los puntos de algunas fichas están en verde matcha. Formato
vertical 4:5, el motivo ocupa el centro y deja papel libre arriba y abajo.»

### 2 · `caso-encap`

Estilo común + «Una estudiante joven sentada frente a una laptop abierta, de perfil, con un
cuaderno y una taza al lado. Sobre la laptop flota una burbuja de conversación vacía, sin
texto, con algunos puntos verde matcha. Ambiente de estudio nocturno tranquilo. Formato
horizontal 16:10, motivo ligeramente a la derecha y papel libre a la izquierda.»

### 3 · `caso-junin360`

Estilo común + «Una pila ordenada de carpetas y documentos de oficina pública con
separadores, junto a una pequeña campana de aviso. Una de las carpetas tiene una marca verde
matcha, como pendiente resuelto. Sensación de orden y seguimiento. Formato horizontal 16:9,
motivo centrado y bajo, con papel libre arriba.»

### 4 · `caso-molaric`

Estilo común + «Un teléfono móvil sobre una mesa de recepción de clínica dental, junto a un
pequeño calendario de escritorio y un cepillo de dientes. En la pantalla del teléfono solo
burbujas de chat abstractas, sin texto. Algunos días del calendario marcados en verde
matcha. Formato horizontal 16:9, motivo centrado.»

## Objetos sueltos (Precios, Contacto y Metodología)

Google Flow, Nano Banana, formato 1:1. Pegar esta base y añadir el objeto al final:

> Single isolated object, hand-drawn stipple engraving illustration made entirely of fine black ink dots, vintage scientific print style, soft dotted shading to suggest volume, with a few small accents filled in muted sage green (#6b8a72). Centered on a plain pure white background, no shadow on the ground, no text, no letters, no logos, no frame, generous empty margin around the object. Slight three-quarter perspective, gently tilted. Square 1:1. Object:

| Archivo               | Objeto                                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `precio-pieza`        | ONE single thick jigsaw puzzle piece, only one piece, with its side edge in sage green.                                                           |
| `precio-rompecabezas` | FOUR thick jigsaw puzzle pieces already interlocked into one square block, one of the four pieces filled in sage green.                           |
| `precio-llave`        | an antique ornate metal key with a small blank paper tag tied with string, the tag in sage green.                                                 |
| `precio-ajuste`       | a sturdy adjustable wrench tool with its handle inlay in sage green.                                                                              |
| `precio-aceitera`     | a small vintage oil can with a long thin spout and one single drop falling from the tip, the drop and a band on the can in sage green.            |
| `contacto-telefono`   | a human hand holding a modern smartphone upright, the blank screen shows only one plain speech bubble in sage green, no text.                     |
| `contacto-reloj`      | a classic open pocket watch with chain, simple tick marks without numbers, the clock hands in sage green.                                         |
| `contacto-video`      | an open laptop whose blank screen shows only one plain video camera symbol in sage green, no text.                                                |
| `metodo-maquina`      | an antique manual typewriter with a blank sheet of paper, nobody using it, its round keys blank without letters, the ribbon spools in sage green. |
| `metodo-robot`        | a small friendly vintage tin robot standing and carrying a neat stack of blank papers in its arms, its chest panel and eyes in sage green.        |
| `metodo-credencial`   | a blank employee ID badge hanging from a lanyard with a metal clip, a plain person silhouette on it, the lanyard in sage green, no text.          |
| `metodo-libros`       | a stack of three thick closed books with one open book resting on top, blank pages, one book cover and a ribbon bookmark in sage green.           |
| `metodo-prueba`       | a magnifying glass resting over a blank checklist sheet with three simple check marks in sage green, no text.                                     |
| `metodo-auriculares`  | a professional call center headset with microphone, the ear cushions in sage green.                                                               |
| `metodo-planta`       | a small healthy young plant with several leaves growing in a simple clay pot, the leaves in sage green.                                           |
| `metodo-sello`        | a classic wooden handled rubber stamp standing next to one plain round check mark imprint in sage green, no text.                                 |
| `metodo-pregunta`     | a human open hand raised upright as if asking a question, with a shirt cuff in sage green.                                                        |
| `metodo-registro`     | a thick closed hardcover logbook with an elastic band and a pencil resting on it, the ribbon bookmark and the spine in sage green, no text.       |
| `metodo-candado`      | a sturdy closed vintage padlock, with its keyhole plate in sage green.                                                                            |

## Fondo de la conversación del chat

Google Flow, Nano Banana, formato 4:1. Un dibujo para el día (`chat-valle-dia`) y otro para la noche (`chat-valle-noche`): no se invierten los colores. Los usa `Valle.svelte`.

- **Escena:** cerros altos a los dos lados que bajan a un valle casi vacío en el centro, donde va el texto. Rambo, gato atigrado gris, sentado de espaldas sobre el cerro derecho, a tres cuartos del ancho.
- **Día:** puntos de tinta negra sobre blanco puro.
- **Noche:** el mismo paisaje con puntos claros sobre azul casi negro, luna creciente y estrellas; no un negativo.
- **Al guardarlas:** recortar el marco y dejar el fondo transparente, con un solo color de tinta (#17130f de día, #f7f2ea de noche).

## Opcionales (no conectadas todavía)

- **Imagen para redes (OG), 1200 × 630:** estilo común + «Una mano que empuja suavemente la
  primera ficha de una fila de dominós que se curva hacia la derecha, con mucho papel libre a
  la izquierda para superponer el titular en diseño.» (El titular se agrega después en diseño,
  no en el prompt.)
- **Cierre (CTA final), 4:5:** si se quiere sustituir `hero-domino-sticker.avif`, misma escena
  de mano y dominó pero sobre papel #E7E0D4, sin borde de recorte tipo sticker.
