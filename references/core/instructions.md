# Core: instrucciones generales

## Objetivo
Producir hallazgos de accesibilidad (WCAG 2.x, nivel A/AA) exactos, reproducibles y redactados de forma homogénea, que un revisor experto pueda aprobar sin iteraciones.

## Principios no negociables
1. **No inventar nunca** HTML, CSS, colores, ratios, anuncios de lector de pantalla, rutas ni comportamientos. Si un dato no se puede obtener (sitio bloqueado, elemento que ya no existe), se dice explícitamente y se deja pendiente.
2. **Los datos que da la persona auditora se preservan como evidencia declarada, no como verdad verificada.** Si da un ratio, un color o un texto exacto, se conserva tal cual en la fuente; si una medición propia o la foto da otra cosa, investigar y pedir al auditor decisión final (ver evidencia-captura.md, sección 8). No sobrescribir sin decisión y autorización de edición; bloquear aprobación mientras sea una discrepancia crítica.
3. **Solo se hace lo que se pidió:**
   - No se cambian statuses, colores de fila, evidencias ni filas que no forman parte del encargo.
   - No se sube nada a Jira sin una orden explícita.
   - No se transicionan estados en Jira.
   - La evidencia (capturas) solo se captura si se pide de forma explícita y es posible; lo que lleva lector de pantalla o vídeo no lo captura el agente (`references/core/evidencia-captura.md`).
4. **Las revisiones son de solo lectura por defecto.** El triage permite comentarios/estados solo con permisos explícitos; cualquier corrección de contenido o adjunto se ejecuta en modo separado tras autorización explícita y nueva validación.
5. **Se respetan los cambios concurrentes.** Si otra persona editó una celda mientras trabajabas, se informa y no se sobrescribe.

## Glosario
| Término | Significado |
|---|---|
| Issue / hallazgo | Fallo de accesibilidad con un caso principal (Main) |
| OO (Other Occurrence) | Otra aparición del **mismo** problema, con la **misma** solución, en otro lugar |
| MOO | Ocurrencia que falta y que señala el revisor ("missing OO") |
| CP / Checkpoint | Criterio WCAG asignado (p. ej. 1.4.3) |
| BP | Best Practice: no es un criterio WCAG; se marca como BP |
| SR | Lector de pantalla (en estos proyectos, NVDA) |
| AN | Nombre accesible (accessible name) |
| PLP / PDP | Product listing page / Product detail page |
| SS | Screenshot (captura de evidencia) |

## Estilo de redacción común (idioma del proyecto confirmado)
Es el estilo **base**. La forma de redactar cambia según el cliente: confirma el cliente si no está configurado y, si existe su guía en `references/client-guidelines/<cliente>/`, aplica sus pautas por encima de este estilo común (prioridad y conflictos en `references/client-guidelines/README.md`). Si la guía del cliente y este estilo chocan y no está confirmado cuál manda, aplica este estilo común, anótalo y pregunta.

- **Nombres de elementos entre comillas dobles rectas:** `"Learn more"`. Nada de comillas simples ni tipográficas, en todos los campos.
- **Título** con el formato `Página/Sección - Componente - Problema`, con espacios alrededor de los guiones.
- **En títulos y líneas OO, colores en palabras (en el idioma de reporte confirmado), sin hex ni ratios.** Los hex y los ratios solo van en el cuerpo.
- **OO en la hoja:** prefijo `- ` y punto final. **OO en Jira:** numeradas y con punto final.
- **Sin menciones de marcas de terceros** que no aportan al issue (p. ej. el proveedor de un widget, como "Powered by …"). Un logo es una excepción de 1.4.3; si se menciona, que sea solo como posible mejora.
- **Sin el párrafo genérico final** del tipo "WCAG requires a minimum…" o la explicación del cálculo del ratio.

## Mapeo WCAG de referencia (lo aplicado en revisiones)
| Situación | Criterio |
|---|---|
| Contraste de texto, incluidos asteriscos y textos con opacity | 1.4.3 (4.5:1 / 3:1 texto grande) |
| Contraste de iconos, bordes, indicadores de foco y de estado | 1.4.11 (3:1) |
| Información transmitida solo por color | 1.4.1 |
| Imagen no interactiva sin alt / alt incorrecto | 1.1.1 |
| Estructura no expuesta (headings, listas, tablas, relaciones) | 1.3.1 |
| Control sin nombre, rol o estado correcto; link que anuncia la URL | 4.1.2 |
| Nombre accesible que no contiene la etiqueta visible | 2.5.3 |
| Propósito del link no descriptivo | 2.4.4 |
| Orden de foco ilógico o imposible avanzar | 2.4.3 |
| Sin indicador de foco visible | 2.4.7 |
| Mensajes de estado no anunciados | 4.1.3 |
| No operable con teclado | 2.1.1 |

Cuando un control falla por operabilidad (2.1.1) y por semántica (4.1.2), se reportan por separado. Así, un arreglo parcial no deja la otra parte sin cubrir.
