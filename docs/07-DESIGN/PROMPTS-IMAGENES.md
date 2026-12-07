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

## Opcionales (no conectadas todavía)

- **Imagen para redes (OG), 1200 × 630:** estilo común + «Una mano que empuja suavemente la
  primera ficha de una fila de dominós que se curva hacia la derecha, con mucho papel libre a
  la izquierda para superponer el titular en diseño.» (El titular se agrega después en diseño,
  no en el prompt.)
- **Cierre (CTA final), 4:5:** si se quiere sustituir `hero-domino-sticker.avif`, misma escena
  de mano y dominó pero sobre papel #E7E0D4, sin borde de recorte tipo sticker.
