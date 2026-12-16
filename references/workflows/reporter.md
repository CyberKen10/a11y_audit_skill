# Skill: Reportar con A11y Reporter

## Objetivo
Generar la redacción completa de cada issue listo (título, descripción, pasos, esperado/actual, solución, impacto) con la herramienta A11y Reporter y dejarla acumulada en la pestaña **Report** de la hoja, revisada y lista para subir.

## Guía de redacción del cliente
La forma de redactar cambia según el cliente. Con el cliente confirmado, carga `references/client-guidelines/<cliente>/` (hoy hay guía de Crownpeak: `references/client-guidelines/crownpeak/README.md`) y aplica sus pautas (título, descripción, Why it matters, solución, OO y campos de clasificación) al revisar y ajustar lo que genera A11y Reporter. Si el cliente no tiene guía, dilo y usa el estilo común de `references/core/instructions.md`. Si la guía y una regla común chocan y no está confirmado cuál manda, aplica la común, anótalo y pregunta (ver `references/client-guidelines/README.md`).

## Metodología
1. **Selecciona las filas** del listado con status `Ready for Report`. No incluyas `To verify`, `Hold`, `Discusión` ni las filas incompletas (p. ej. las que solo tienen título).
2. **Abre A11y Reporter y crea un reporte** desde Google Sheet con la configuración del proyecto: cliente, plataforma real, idioma, plantilla y pestaña de listado (ver notas por proyecto).
3. **Genera la redacción** de las filas seleccionadas. El detalle de pantallas y botones de la herramienta está *a confirmar*; documéntalo la primera vez que lo ejecutes.
4. **Exporta a Google Sheet.** La herramienta crea una pestaña nueva (`Report (2)`, `Report (3)`…) y puede cambiar el status del listado a `Reported by A11Y Reporter`.
5. **Copia las filas nuevas al final de la pestaña `Report`,** que es la acumulativa. Se trabaja y se sube siempre desde `Report`, no desde la pestaña temporal.
6. **Revisa cada fila redactada** contra la skill de redacción (ver "Reglas") y contra la hoja de listado:
   - Si la solución de la hoja es más completa que la de Reporter, se sustituye por la de la hoja.
   - El CP tiene que coincidir con el del listado.
7. **Pon esas filas en `Ready for review`** (o equivalente confirmado). Ejecuta el pre-triage obligatorio; solo un resultado PASS registrado permite `Ready for Upload`.
8. **Informa** de qué IDs quedaron listos, cuáles se excluyeron y por qué.

Una orden ambigua como "dale" no autoriza subir a Jira. Encadena pre-triage y, solo si hay autorización explícita de subida para el lote, Jira y post-triage.

## Reglas
- **Título:** colores en palabras y sin hex ni ratios. Si las OO no son idénticas al caso principal, el título es más genérico.
- **Description / Actual Result:**
  - Contraste: color en palabras y hex, tamaño y peso de fuente, fondo y ratio.
  - Foco: adónde va y adónde debería ir.
  - Sin el párrafo genérico final.
- **Steps to reproduce:**
  - Mínimos, reproducibles solo con teclado o SR, y coincidentes con la evidencia. (La evidencia con NVDA/Speech Viewer o en vídeo no la captura el agente; ver `references/core/evidencia-captura.md`.)
  - Tecla G para imágenes con NVDA y Tab para controles.
  - Si hace falta un clic o Shift+Tab, se declara.
- **Expected Result:**
  - Umbral exacto (4.5:1 / 3:1 / 3:1 no textual).
  - Nombre accesible esperado si aplica.
  - Solo cubre el issue.
- **Suggested solution:**
  - Color concreto con su ratio y coherente con los ya propuestos en el proyecto.
  - Cubre todos los estados.
  - Incluye el anuncio esperado del SR.
  - El enlace de referencia corresponde exactamente a lo propuesto (patrón APG, Understanding del SC o tutorial W3C).
- **User impact / Why it matters:** real, específico y general para las OO. Nunca vacío.
- No inventes nada que Reporter no tenga y que no esté en la hoja. Si Reporter generó algo que no se puede verificar (un anuncio, un ratio), corrígelo o márcalo.

## Reglas de decisión / excepciones

| Situación | Decisión |
|---|---|
| Reporter cambia el CP o la severidad respecto a la hoja | Se mantiene el de la hoja, salvo que la persona auditora decida otra cosa |
| La solución de la hoja es más completa | Se usa la de la hoja |
| Una fila no tiene datos suficientes | No se redacta: queda en `To verify` y se informa |
| La pestaña temporal ya se copió a `Report` | No se vuelve a copiar (comprueba los IDs para no duplicar) |
| Filas copiadas con fórmulas | Se copian con pegado de fórmulas o valores, nunca reescribiéndolas a mano |

## Formato de entrega
- Las filas consolidadas en `Report` con status `Ready for review`, antes del pre-triage.
- Un resumen en el chat: IDs redactados, excluidos (con el motivo) y correcciones hechas sobre la salida de Reporter.

## Ejemplos

**Expected Result**
- ✅ `The name of the quote's author should have a minimum contrast ratio of 4.5:1 against its background for normal-sized text, or 3:1 if it qualifies as large-scale text.`
- ❌ `The heading text should meet the applicable contrast minimum.` (no dice el umbral)

**Actual Result (contraste)**
- ✅ `The dark gray text "First" (foreground color: #585e6a, font size: 13px, font-weight: normal) fails color contrast against the gradient dark pink background, approx (#a42d7e) …`
- ❌ Lo mismo, más un párrafo final con "WCAG 2.1 requires a minimum contrast ratio of…".

**Solución**
- ✅ `Consider implementing "Connect" as an h3 heading, so it is announced as "Connect, heading level 3".` + https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
- ❌ `Use a text and background color combination that provides a contrast ratio of at least 4.5:1.` (demasiado general)

**Impacto**
- ✅ `Users with low vision or reduced contrast sensitivity may have difficulty reading the name of the quote's author.`
- ❌ `Repeated decorative image announcements add noise.` (no había anuncios repetidos)

## Control de calidad
- [ ] Solo se incluyeron filas `Ready for Report` completas.
- [ ] Las filas nuevas están copiadas al final de `Report`, sin duplicados.
- [ ] Cada campo cumple las reglas de redacción y el CP coincide con el listado.
- [ ] Las soluciones de la hoja reemplazan las de Reporter cuando son mejores.
- [ ] El status quedó en `Ready for review` hasta que pase el pre-triage.
- [ ] `references/core/quality-control.md` pasado.

## Notas por proyecto
- **Titan Mattress:**
  - URL de la herramienta: https://reporter.a11ysolutions.com/reporter/reports
  - Configuración: New report > Google Sheet, cliente Crownpeak, Web, English, plantilla Crownpeak, pestaña de listado Identified Issues.
- **eMerge Americas:**
  - Report con status `Ready for Upload` / `Ready for review` / `Update Required` / `On Hold` / `Discarded`.
  - Si el flujo pasa por Reporter, el detalle está *a confirmar*.
- **IberoJet:** no usa Reporter ni Jira.

Configurar el idioma de reporte confirmado y preservar las cadenas literales observadas en el locale de la web/app. Si el ratio de contraste contradice la evidencia, aplicar el procedimiento de evidencia-captura.md; no corregirlo automáticamente.
