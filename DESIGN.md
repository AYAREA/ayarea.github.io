---
name: AYAREA
description: Atlas de experiencias de autor; azul noche, marfil y oro vivo.
colors:
  gold: "#c4a060"
  gold-ink: "#76551f"
  gold-bronze: "#9b681f"
  gold-bright: "#e6b646"
  gold-champagne: "#fff0a4"
  night: "#10262b"
  night-deep: "#0d1b27"
  night-footer: "#0b1b22"
  forest: "#233632"
  paper: "#f5efe5"
  sand: "#e7ddcd"
  paper-ink: "#171819"
  ivory: "#f7f3ed"
  muted: "#c8c8c0"
typography:
  display:
    fontFamily: "Cormorant Upright, Georgia, serif"
    fontSize: "clamp(72px, 6.35vw, 106px)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Cormorant Upright, Georgia, serif"
    fontSize: "clamp(48px, 6vw, 88px)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Cormorant Upright, Georgia, serif"
    fontSize: "clamp(26px, 2.1vw, 36px)"
    fontWeight: 600
    lineHeight: 1
  body-lead:
    fontFamily: "Raleway, Arial, sans-serif"
    fontSize: "clamp(17px, 1.4vw, 21px)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Raleway, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Raleway, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.22em"
rounded:
  sm: "3px"
  md: "5px"
spacing:
  gutter-mobile: "20px"
  gap: "28px"
  section: "clamp(84px, 11vw, 168px)"
  section-mobile: "76px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
    typography: "{typography.title}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
  button-closing:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
    rounded: "{rounded.sm}"
    padding: "16px 27px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    rounded: "0"
    padding: "0 20px"
    height: "44px"
  text-link:
    textColor: "{colors.paper-ink}"
    padding: "0 0 8px"
  nav-link:
    textColor: "{colors.ivory}"
    padding: "10px 9px"
  nav-link-featured:
    textColor: "{colors.gold}"
---

# Design System: AYAREA

## Overview

**Creative North Star: "Atlas de medianoche"**

AYAREA se presenta como un atlas de viaje abierto de noche: el azul profundo enmarca, el marfil sostiene la información práctica y el oro aparece solo donde la persona actúa. La fotografía lleva el lugar; la tipografía serif editorial lleva la voz, y Raleway, la misma del logo vivo, lleva lo práctico. El ritmo es lento y la densidad baja, con mucho aire entre bloques.

El oro no es un color plano sino un metal: al pasar el ratón o con foco, botones, enlaces e iconos se convierten en metal en movimiento, del bronce al champán, con los mismos tonos del anillo orbital del logo. Es la firma del sistema y la única concesión al lujo visible. Todo lo demás se mantiene sereno.

**Key Characteristics:**
- Azul noche y verde bosque para marcos y secciones inmersivas; papel marfil y arena para leer.
- Cormorant Upright para titulares; Raleway para cuerpo, etiquetas y logo.
- Oro reservado a acciones, enlaces, acentos finos e iconos.
- Brillo dorado dinámico en hover y foco, lento, y estático con movimiento reducido.
- Superficies planas, divisores finos, casi sin sombras.

## Colors

Una paleta nocturna y cálida: dos fondos oscuros, dos claros y un oro que funciona como metal.

### Primary
- **Oro antiguo** (gold): color de acción. Fondo de los botones principales, acentos de 3–4 px bajo titulares, iconos de línea, enlaces sobre fondo oscuro, anillo de foco.
- **Oro tinta** (gold-ink): versión oscura del oro para etiquetas y signos sobre papel, donde el oro antiguo no tiene contraste suficiente.
- **Metal del anillo** (gold-bronze, gold-bright, gold-champagne): paradas del degradado metálico compartido con el logo. Solo se usan en el brillo dinámico, nunca como relleno plano.

### Neutral
- **Noche** (night): fondo base de la página, cabecera y leyenda de Avalon.
- **Noche profunda** (night-deep): banner de cookies y texto sobre botones de oro.
- **Noche pie** (night-footer): pie de página.
- **Bosque** (forest): secciones de grupos y destinos futuros.
- **Papel marfil** (paper): secciones de lectura (relato, preguntas) y panel del viaje.
- **Arena** (sand): sección "La experiencia", alterna con el papel.
- **Tinta** (paper-ink): texto sobre papel y arena.
- **Marfil** (ivory): texto sobre noche y bosque.
- **Niebla** (muted): texto secundario sobre oscuro.

### Named Rules
**The Gold Means Act Rule.** El oro marca lo que se puede pulsar o un acento fino; nunca rellena superficies grandes ni decora texto corrido.

**The Metal Not Paint Rule.** En hover y foco el oro se convierte en metal en movimiento con las paradas del anillo; no se sustituye por otro tono plano.

## Typography

**Display Font:** Cormorant Upright (con Georgia)
**Body Font:** Raleway variable (con Arial)

**Character:** Una serif vertical y literaria para la voz del viaje, junto a una sans geométrica y luminosa que comparte con el logo.

### Hierarchy
- **Display** (400, clamp(72px, 6.35vw, 106px), 0.94): título "Glastonbury" del primer viewport.
- **Headline** (400, clamp(48px, 6vw, 88px), 0.96): titulares de sección; el cierre sube hasta 120 px.
- **Title** (600, clamp(26px, 2.1vw, 36px), 1): subtítulos de bloque, preguntas frecuentes y botones de acción.
- **Body lead** (400, clamp(17px, 1.4vw, 21px), 1.65): relato, leyenda y grupos, con un máximo de 640 px.
- **Body** (400, 16px, 1.55): textos de detalle y respuestas.
- **Label** (800, 12px, 0.22em, mayúsculas): rótulos de sección ("kicker"), en oro tinta sobre claro y oro sobre oscuro.

### Named Rules
**The Two Voices Rule.** La serif habla (titulares, acciones, notas en cursiva); Raleway informa (cuerpo, etiquetas, navegación). No se mezclan dentro de un mismo bloque de texto.

## Layout

En escritorio, el primer viewport reproduce la composición aprobada de 1672 × 941: cabecera estrecha, panorámica a todo el ancho y tres columnas editoriales sobre papel, separadas por líneas verticales de oro al 55 %. Las posiciones están en `assets/comp-layout.css` como porcentajes del marco.

Debajo, las secciones usan un contenedor de 1280 px (márgenes de 64 px), padding vertical de clamp(84px, 11vw, 168px) y una rejilla asimétrica de dos columnas (aprox. 0.8fr / 1.2fr): titular a la izquierda y texto a la derecha. Los fondos alternan noche, papel, arena y bosque.

Por debajo de 1300 px, el primer viewport pasa a una sola columna apilada. Por debajo de 560 px, todas las rejillas pasan a una columna, el contenedor deja 20 px de margen y las secciones bajan a 76 px de padding. Los objetivos táctiles miden al menos 44 px.

## Elevation & Depth

El sistema es plano. La profundidad viene de alternar fondos y de los degradados oscuros sobre fotografía para que el texto sea legible. Las sombras son mínimas: una sombra ambiental amplia bajo el primer viewport, una sombra del banner de cookies y un halo dorado suave en los botones de oro solo en hover.

### Shadow Vocabulary
- **Marco del atlas** (`box-shadow: 0 28px 90px rgba(0, 0, 0, .17)`): primer viewport.
- **Panel flotante** (`box-shadow: 0 18px 50px rgba(0, 0, 0, .35)`): banner de cookies.
- **Halo de oro** (`box-shadow: inset 0 1px rgba(255, 255, 255, .35), 0 6px 22px rgba(230, 182, 70, .28)`): botones de oro en hover y foco.

### Named Rules
**The Flat-By-Default Rule.** Las superficies son planas en reposo; el halo y el brillo solo aparecen como respuesta a hover o foco.

## Shapes

Formas rectas y casi sin redondeo: botones con esquinas de 3–5 px, el banner y los botones de cookies rectos. Las líneas son finas (1 px) y se usan para separar bloques, preguntas y columnas. Los acentos de oro son barras cortas (48 × 4 px bajo titulares, 28 × 3 px antes de títulos de destino). Los iconos son de línea, de trazo 1.8, en oro.

## Components

### Buttons
- **Shape:** esquinas apenas suavizadas (5 px en la acción principal, 3 px en el cierre).
- **Primary:** fondo oro antiguo, texto noche, Cormorant Upright 700 a tamaño grande (22–38 px), flecha en Raleway.
- **Hover / Focus:** el fondo se vuelve metal del anillo, con un degradado de 300 % que se desplaza en 4.8 s lineal, y un reflejo diagonal que cruza el botón cada 3.2 s. Se suma el halo de oro. La acción principal sube 2 px. Con movimiento reducido, el metal queda quieto y no hay reflejo.
- **Ghost (cookies):** borde marfil al 55 %, texto marfil, 44 px de alto; en hover el borde pasa a oro. El botón de aceptar es de oro y brilla como los principales.

### Links
- **Text link:** Raleway 700, subrayado de 1 px con 8 px de separación, flecha opcional.
- **Hover / Focus:** texto y subrayado pasan a metal dorado en movimiento (4.8 s). Sobre papel se usa una variante de bronce más oscuro para mantener el contraste.
- **Enlaces con marco:** "Recibir novedades del viaje" y "Conversar sobre una experiencia para grupos" conservan el color de su texto; el metal corre solo en un marco de 2 px, con 4 px de radio, a su alrededor.

### Navigation
- Raleway 500, 14–18 px, marfil al 90 %. En hover pasa a metal dorado animado. El enlace destacado ("El viaje") va en oro con un subrayado de 2 px. El selector de idioma marca el activo en oro. En móvil la navegación pasa a una fila bajo el logo.

### Facts list ("En un vistazo")
- Icono de línea en oro y texto en una sola línea. Al pasar por la línea, el icono destella (2.8 s): cambia entre bronce y oro brillante, crece un 10 % y gana un halo. Con movimiento reducido queda en oro brillante con halo fijo.

### FAQ
- Acordeón nativo `details`, entre líneas de 1 px; la pregunta en serif 600 (22–30 px) y el signo +/− en oro tinta.

### Living Logo
- Canvas con "AYAREA" en Raleway 400 y un anillo orbital inclinado 15°, con las mismas paradas de metal del oro. Incluye un control accesible para pausar el movimiento.

## Do's and Don'ts

### Do:
- **Do** reservar el oro antiguo (#c4a060) para acciones, enlaces, acentos finos e iconos.
- **Do** usar el degradado metálico del anillo (bronce #9b681f, oro #e6b646, champán #fff0a4) en todo brillo dinámico, a 4.8 s por ciclo o más lento.
- **Do** desactivar el movimiento del brillo con `prefers-reduced-motion` y dejar un estado estático visible.
- **Do** usar oro tinta (#76551f) o el bronce oscuro para texto dorado sobre papel.
- **Do** alternar noche, papel, arena y bosque para separar secciones, en vez de usar tarjetas o sombras.

### Don't:
- **Don't** usar el oro como fondo de secciones o de bloques de texto.
- **Don't** acelerar las animaciones de oro; se ralentizaron a la mitad a propósito.
- **Don't** cambiar el texto de los enlaces con marco a dorado; en ellos el metal va solo en el marco.
- **Don't** añadir esquinas muy redondeadas ni sombras de tarjeta.
- **Don't** sustituir Raleway en el logo ni alterar el anillo orbital.
