# Skill: Listing de issues de accesibilidad

## Objetivo
Dejar cada hallazgo registrado en la hoja de listado de forma completa, en el formato del proyecto y listo para que el experto lo revise y, después, para redactarlo con A11y Reporter o entregarlo.

## Guía de redacción del cliente
La forma de redactar cambia según el cliente. Con el cliente confirmado, carga `references/client-guidelines/<cliente>/` (hoy hay guía de Crownpeak: `references/client-guidelines/crownpeak/README.md`) y aplica sus pautas de títulos, descripciones y OO al registrar cada fila. Si el cliente no tiene guía, dilo y usa el estilo común de `references/core/instructions.md`. Si la guía y una regla común chocan y no está confirmado cuál manda, aplica la común, anótalo y pregunta (ver `references/client-guidelines/README.md`).

## Metodología
1. **Lee la estructura de la hoja antes de escribir:**
   - encabezados y la fila de ejemplo (si la hay);
   - la última fila usada y el último ID;
   - qué columnas son fórmulas;
   - qué color de fila separa los bloques.
2. **Recoge los datos de la persona auditora:** página o sección, componente, problema, comportamiento observado, CP, severidad y, si los da, color, ratio o anuncio. No completes lo que no te dio.
3. Consulta las reglas pertinentes de Grouping en la Wiki viva según `references/core/wiki-approaches.md`. **Decide si es un issue nuevo o una OO de uno existente.** Busca en el listado un issue con el **mismo problema y la misma solución** (ver "Reglas de decisión").
4. **Asigna el ID** siguiendo la secuencia del proyecto (p. ej. `t1, t2…`; sufijo `a` para un issue derivado, como `t26a`; prefijo propio para los casos en verificación, como `MI1`).
5. **Escribe la fila:**
   - Título en el formato `Section - Component - Problem`.
   - Descripción y solución.
   - Tipo, severidad, CP y ruta o Environment.
   - Status inicial (`Ready for Report` por defecto, o `To verify` / `Hold` si la persona auditora lo indica).
6. **Respeta la estructura:**
   - Fila nueva con el mismo formato (blanca), sin romper los separadores de bloque.
   - Copia las fórmulas de la fila anterior en vez de escribirlas a mano; así se evitan problemas de separador por idioma.
   - El CP va como texto plano.
   - Negrita solo en la parte del problema del título, no en la ruta, si el proyecto lo usa.
7. **Si es una OO,** añádela en la columna de ocurrencias del issue existente, con el prefijo `- ` y punto final. Si el issue ya está en Jira, la OO también va al ticket, solo con permiso explícito de actualización; después invalida el triage final y ejecuta de nuevo la revisión completa.
8. **Pasa el control de calidad** e informa de las filas añadidas o cambiadas.

## Reglas
- No inventes HTML, CSS, colores, ratios ni anuncios (ver `references/core/instructions.md`).
- Los nombres de elementos van entre comillas dobles rectas.
- Título y OO: colores en palabras, sin hex ni ratios.
- Verifica la ruta real del componente: Header/Footer/Navigation, PLP/PDP.
- No crees issues en Jira desde el listado salvo una orden explícita.
- No toques filas, statuses ni evidencias ajenas al encargo.
- En la evidencia se aplican las reglas de `references/workflows/jira-upload.md` (sección Evidencia): ventana real de Chrome en incógnito, con la URL visible y marcas en rojo. El agente solo captura evidencia si se le pide y es posible, y nunca la que lleva lector de pantalla (NVDA) ni vídeos: ver `references/core/evidencia-captura.md`.

## Reglas de decisión / excepciones

| Situación | Decisión |
|---|---|
| Mismo problema y misma solución en otro lugar | **OO** del issue existente, no un issue nuevo. Ejemplo: unas imágenes decorativas que se crearon como issue aparte y se pasaron a OO del primero |
| Mismo síntoma pero distinta solución, o distinto CP | Issue nuevo |
| El problema mezcla operabilidad (2.1.1) y semántica (4.1.2) | Dos issues, para que un arreglo parcial no deje uno sin cubrir |
| Componente en un iframe de terceros (p. ej. reproductor de vídeo) | Se ha separado del issue equivalente del sitio. Criterio de la auditora; *a confirmar* por cada revisor |
| Comportamiento inherente al elemento nativo (resize de `textarea`) | No se lista: no es violación |
| Solo se observa con SR activo y no afecta al usuario (p. ej. sin foco visible con NVDA activo) | No se lista: no es violación de 2.4.7 |
| El issue tiene muchas OO (≈20) | Se puede abrir un segundo issue gemelo para repartirlas, si el revisor lo pide |
| No se puede reproducir o falta información | Status `To verify` y no se completa con suposiciones |
| La auditora deja el zoom o el reflow para el final | Se lista al hacer la revisión de esa pantalla, no antes |

## Formato de entrega
- Las filas escritas en la hoja, más un resumen en el chat: IDs nuevos, OO añadidas (en qué issue) y pendientes.
- **Columnas típicas** (adaptar al proyecto):
  - ID y Title / Summary;
  - Description y Solution;
  - Type, Severity, Checkpoint;
  - Main / Environment (URL);
  - Other occurrences;
  - Why it matters / User impact;
  - Evidence;
  - Status.

## Ejemplos

**Título**
- ✅ `Header - "Mattresses" control - The "Shop all Mattresses" control lacks a visible focus indicator`
- ✅ `Chat widget - The gray "Powered by" text does not meet contrast requirements against a white background`
- ❌ `Chat widget - The #9F9F9F text has a 2.64:1 ratio` (hex y ratio en el título)
- ❌ `Navigation - The 'Our products' heading…` (comillas simples; además estaba en el Footer, no en Navigation)

**OO en la hoja**
- ✅ `- Product detail page - "Size" combo box - The "Size" combo box does not have an accessible name.`
- ❌ `Product listing page - Size combo box - does not have an accessible name` (sin prefijo, sin comillas, sin punto final y con la página equivocada)

## Control de calidad
- [ ] ¿Revisaste si ya existe un issue con la misma solución (OO en vez de un duplicado)?
- [ ] ID secuencial y correcto; fila con el formato y las fórmulas del bloque.
- [ ] Título `Section - Component - Problem`, con comillas dobles y colores en palabras.
- [ ] Ruta y página verificadas (PLP vs PDP).
- [ ] CP según el mapeo de `references/core/instructions.md`; BP marcado como BP.
- [ ] OO con `- ` y punto final, sin duplicados y del mismo problema.
- [ ] Status inicial correcto y nada subido a Jira.
- [ ] `references/core/quality-control.md` pasado.

## Notas por proyecto
- **Titan Mattress:**
  - Pestaña Identified Issues; IDs `t#` y `MI#`.
  - Summary en inglés. La Description y la Solution se dictaron en español en la hoja; la redacción final en inglés la genera Reporter.
  - Las columnas WCAG Level y Version son fórmulas de búsqueda en la pestaña Mapeo WCAG.
  - La columna de AI prompt es una fórmula que se copia de la fila anterior.
  - Issues nuevos: solo en la hoja. Las OO de issues ya subidos van a la hoja y al ticket.
- **IberoJet:**
  - Pestaña Listing. Se sigue el ejemplo de la fila 3 y los datos empiezan en la fila 4.
  - Título en inglés `Page name - …`; la descripción incluye la solución.
  - Checkpoint con el formato `9.x.x.x Nombre`; ocurrencias en columnas separadas.
  - **No se sube nada a Jira.**
- **eMerge Americas:**
  - Pestaña Listing: ID, Title, Description, Type, Severity, Checkpoint, Expert, V, R, Main, Other occurrences.
  - IDs numéricos e IDs `R#` para la sección Register.
