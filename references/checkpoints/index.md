# Checkpoints web — índice

Fuente: documentos de checkpoints del training («SC Keyboard Navigation Basics», «SC Screen Readers Basics», «SC color Contrast», «Zoom», «SC other»), destilados en inglés. Cada entrada incluye el SC y su nivel, qué cubre, cómo probarlo, la lista canónica de issues `(id, "issue"|"best-practice", severidad)` y lo que no es issue o sus excepciones. Las entradas *best-practice* no son fallos WCAG.

Precedencia: ver `../training/pautas-training.md`. La Wiki viva `Approved` del cliente prevalece. Este índice solo sirve para localizar cada checkpoint: antes de probar hay que leer la entrada completa y seguir sus pasos (`../workflows/testing.md`, paso 1b). En `keyboard-contrast-zoom.md`, los pasos de 1.4.3.a se redactaron para esta skill a partir de su lista de issues porque la fuente no los trae, y las notas de PASS de 2.4.11 y los niveles A/AA salen de WCAG, no del documento de training. Hay que confirmarlos con el experto.

| CP / checkpoint | Archivo | Tipo de issue habitual |
|---|---|---|
| 2.1.1.a Keyboard · 2.1.2.a Keyboard Trap · 2.4.3.a Focus Order · 2.4.7.a Focus Visible · 2.4.11 Focus Not Obscured | `keyboard-contrast-zoom.md` | Keyboard Navigation |
| 1.4.3.a/b Contrast · 1.4.11.a/b/c Non-text Contrast | `keyboard-contrast-zoom.md` | Color Contrast |
| 1.4.4.a Resize · 1.4.10.a Reflow · 1.4.12.a Text Spacing | `keyboard-contrast-zoom.md` | Zoom |
| 4.1.2.a Name, Role, Value · 4.1.2.b Custom Controls · 4.1.2.c Compatibility (y cómo elegir entre a, b y c) | `screen-reader.md` | Screen Readers |
| 1.3.1.a Semantics · .b Data Tables · .d Group form elements · .e Headings · .f Lists · 1.3.2.a Reading Order | `screen-reader.md` | Screen Readers |
| 1.1.1.a–h Alternative Text (active, informative, complex, decorative, captcha, audio/video) | `screen-reader.md` | Screen Readers |
| 2.4.4.a Link Purpose · 2.4.6.a/b Headings and Labels · 2.5.3.a Label in Name · 4.1.3.a Status Messages · 2.4.2.a Page Titled | `screen-reader.md` | Screen Readers / Other A11y |
| 1.4.1.a/b Use of Color · 2.4.1.a Bypass Blocks · 1.4.13.a Hover/Focus · 1.4.5.a Images of Text | `other.md` | Other A11y / Color |
| 3.3.1.b · 3.3.2.a/b/c · 3.3.3.a · 3.3.4.a · 3.3.7.a · 3.3.8.a (forms, errors, authentication) | `other.md` | Other A11y |
| 3.2.1.a · 3.2.2.a · 3.2.3.a · 3.2.4.a · 3.2.6.a · 2.4.5.a (predictability, consistency) | `other.md` | Other A11y |
| 3.1.1.a · 3.1.2.a Language | `other.md` | Other A11y |
| 2.2.1.a · 2.2.2.a/b · 2.3.1.a (time, motion, flashes) | `other.md` | Other A11y |
| 1.3.3.a/b · 1.3.4.a · 1.3.5.a (with the 53 autocomplete tokens) | `other.md` | Other A11y |
| 2.1.4.a · 2.5.1.a · 2.5.2.a · 2.5.4.a · 2.5.8 Target Size | `other.md` | Other A11y |
| 1.2.1.a–1.2.5.a Media · 1.4.2.a Audio Control | `other.md` | Other A11y |

## Qué cubre `scripts/scan.js` y qué no

| Área | Automático (candidato) | Requiere exploración, juicio o NVDA |
|---|---|---|
| 1.1.1 | alt ausente o vacío, enlaces con imagen sin nombre | si el alt es adecuado, decorativa o informativa, lo que anuncia NVDA |
| 1.3.1 / 2.4.6 | árbol de encabezados, landmarks, listas y tablas (axe) | relaciones visuales no expuestas, grupos, si los textos son descriptivos |
| 1.4.3 / 1.4.11 | contraste de texto (axe, con hex y ratio) | texto sobre imagen, estados hover/focus, contraste no textual, transparencias |
| 1.4.4 / 1.4.10 / 1.4.12 | scroll horizontal, recortes, capturas de trabajo | pérdida real de contenido o funcionalidad |
| 2.1.1 / 2.1.2 / 2.4.3 / 2.4.7 / 2.4.11 | recorrido con Tab, indicador de foco detectado, foco tapado, posible trampa, clicables no enfocables | operar widgets, modales, si el orden tiene sentido, vídeo |
| 2.4.2 / 3.1.1 / 3.1.2 | título, `lang` | si el título es descriptivo, partes en otro idioma |
| 4.1.2 / 2.5.3 / 2.4.4 | nombre y rol expuestos, estados aria, nombre frente a texto visible | si los estados cambian al interactuar, anuncio real (NVDA) |
| 4.1.3 / 3.3.x | live regions presentes | disparar los mensajes y comprobar el anuncio (NVDA) |
| 1.2.x / 1.4.2 / 2.2.x / 2.3.1 | medios, autoplay, animaciones infinitas | subtítulos, audiodescripción, controles de pausa |
