# Approaches aprobados (para el triage)

Fuente: hoja **"Wiki - Approaches"**, pestaña **Approaches** → https://docs.google.com/spreadsheets/d/1Fo30tYAGvp_Ad6oLskl7tNvXiysSayxKik1hw8d_IVc/edit?gid=1067115514
Extracción: 26 nov 2026; **releída en vivo el 14 dic 2026** (solo lectura, versión v9 de la biblioteca). Se incluyen **solo** las filas con `Status = Approved` (47 de 236 filas con ID, contando los 94 FWCAG). El texto del approach se copia literal (con sus erratas) del campo "Approach to be followed"; cuando ese campo está vacío, se copia el de "Bug Description / Topic" (se indica). Se omiten los enlaces de evidencia de Drive de la descripción.

## Cambios de la relectura del 14 dic 2026 (v9)
- **U36** (Focus indicator in elements, CP 2.4.7) **ya no está `Approved`**: la hoja lo tiene ahora en `Under Review`. Se quitó de este archivo y **no se usa como approach aprobado**. Su texto en la hoja también cambió (ahora añade que los elementos no interactivos que estén en el orden de tabulación también deben tener indicador de foco visible); como no está aprobado, no se copia aquí. Si el triage lo necesita, se consulta la fila 104 de la hoja y se pregunta a la persona auditora.
- **CP4.1** (fila 8, `Under Review`) es una fila **nueva**; no está aprobada y no se usa. Insertarla desplazó **+1 las filas** de todo lo que está por debajo (los números `(fila N)` de este archivo se actualizaron; CP1–CP… por encima de la fila 8 no cambian).
- Sin cambios en el texto, CP, tipo, plataforma ni en las cinco columnas de cliente de los otros 47 approaches aprobados, ni en la pestaña LEEME.
- La hoja tiene una nota en la fila 1 ("Nuevo approach agregado! … ID: i5 …") sobre i5 (Android Dialog role and accessible name); i5 ya estaba aprobado y su texto no cambió.

## Cómo usar este archivo en el triage
- Antes de revisar la parte técnica y de redacción de un issue, busca aquí el tipo de caso. Si hay un approach aprobado, el issue **debe** seguirlo.
- Aplica el **veredicto de la columna del cliente del proyecto** (ver "Veredicto por cliente" en `procesos/triage/SKILL.md`). Si no se sabe el cliente, pregúntalo antes de decidir el status.
- Si el issue se aparta de un approach aprobado (lo reporta como violación cuando el approach o el veredicto del cliente dicen que no lo es, usa otro CP, otra severidad o una solución distinta), deja un comentario que cite el ID del approach (p. ej. `CP24`) y su regla, y pon el status de corrección (o `Discarded` si no es fallo para ese cliente).
- Si no hay approach aprobado para el caso, se revisa con normalidad.
- Los approaches con otro status en la hoja (`Under Review`, `Under discussion`, `Discarded`: 17 filas) y las demás filas sin status (78, sin contar los FWCAG) **no** están aquí y no se usan como approach aprobado. Los 94 `FWCAG#` de la sección "WCAG Documented FAILURES" están en `core/fallos-wcag-documentados.md` y sí se usan en el triage, como fallos confirmados.
- El debate de cada approach está en `core/approaches-aprobados-debates.md` (léelo solo si hay duda sobre el alcance).

## Reglas del documento (pestaña LEEME, literal)
Sobre BP y cliente:
> Que un issue esté identificado como BP / UX no implica que sea sacado obligatoriamente; esto va con el cliente. Tener en cuenta que el cliente debe solicitar las BP de no ser reportadas el issue no aplicaria y no seria sacado.

Otras reglas de LEEME:
- "La referencia a los docuemntos con issues validados se encuentra en el Tab 'Sources'"
- "Los expertos haran updates en el tiempo por lo que debe ser responsabilidad de cada cual la actualización adecuada pues esto repercute en el equipo"
- "A la hora de agregar un nuevo row, este debe ser colocado al final de cada seccion, y mantener la numeracion de los identificadores (ie. CP2, U12, etc) pues hay referencias a algunas filas + IDs en los comments"
- "Dejar los comments usando el 'Comment' de Google Sheet y lo asignan a mi user, ya sea el personal (ernesto.cubanportrait@gmail.com) o el de la compañía (ernesto@a11ysolutions.com)"
- "Los comentarios que se dejen deben estar ya con una investigación previa, no es comentar por dejar saber su opinión sino que el experto haya revisado y documentado su punto de vista. (Quedan exentos de esto algunos comments que sean arrojados de ciclos de UTest por expertos con más experiencia)"
- "Los approaches nuevos a subir al doc: Deben estar igual respaldados ya sea por la experiencia del equipo o por alguna investigación. Igual me lo asignan a mí como responsable para su revisión. No deben ser aproaches repetidos o similares a los ya presentes en el documento."

**LEEME no define** el significado de `N/A`, `-` ni de una celda vacía en las columnas de cliente. Lo que sí está en la hoja es que esas columnas (Team, UTest, Crownspeak, Barcelo, Pros.) indican, por cliente, si el caso es un fallo o no (valores como `Valid Bug`, `Valid Bug (Medium)`, `Valid Bug (Low)`, `BP / UX`, `N/A`, `-`, `TBD`). En este archivo, una celda **vacía** se trata así: no hay decisión específica de ese cliente; se aplica el approach general.

## Cómo leer cada entrada
- **ID (fila)**: identificador y fila de la hoja. `CP#` = ejemplos "From Crownspeak"; `U#`/`UT#` = "From UTEST"; `i#` = "Not a Bug / Not a Failure: Web and Native Examples" (clasificación de secciones de la hoja).
- **CP / Tipo / Plataforma**: columnas de la hoja, tal cual (pueden estar vacías).
- **Por cliente**: las cinco columnas de cliente, **todas**, con el valor literal (incluidos `N/A`, `-`, `TBD` y las celdas vacías). No hay más columnas de cliente en la hoja (Yen, Yudi, etc. son revisores, no clientes).
- Las referencias son las de la columna "Reference link".


---

## Contraste y uso del color

### CP22 (fila 26) — Insufficient color contrast between the gray progress bar and the white background. In addition, the gray progress bar does not meet contrast requirements against the adjacent green color.
- CP: 1.4.11 · Tipo: CC · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When the information presented on a progress bar or graphic is available in text, the contrast between the colors is not required, as somehow the info is not missed.

### CP48 (fila 52) — The color contrast is insufficient between the grey chevron icon in the language button and the white background.
- CP: 1.4.11 · Tipo: CC · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Icons indicating further actions, such as chevrons ( > ), should not fail CC unless they are the only way to identify the control. This will only apply to expandable controls, such as ↓ icons on dropdowns or accordion buttons, because they visually convey the control's expandable state beyond the visible label.

### U28 (fila 96) — Hover indicator contrast
- CP: 1.4.11 · Tipo: CC · Plataforma: Web
- Por cliente: Team: `-` · UTest: `-` · Crownspeak: `-` · Barcelo: `-` · Pros.: `-`
- Approach (Approach to be followed):
> The hover indicator color contrast issue is valid only when there is no other visual indicator i.e. hand poniter. If there is a visual indicator on the mouse pointer, it is not required to flag the hover issue.
>
> El hover visual no necesita cumplir 3:1 pues es solo decorativo o suplementario, porque el puntero ya indica el hover. Pero el hover no puede reducir el contraste necesario del componente ni interferir con otros estados importantes como foco o selección.
- Referencias:
  - https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast#hover-states

### U43 (fila 111) — Uso del color para el diferenciar entre el estado por default y focused
- CP: 1.4.1 · Tipo: Other A11y · Plataforma: Any
- Por cliente: Team: `Valid Bug` · UTest: `Valid Bug` · Crownspeak: `Valid Bug` · Barcelo: `Valid Bug` · Pros.: `Valid Bug`
- Approach (Approach to be followed):
> Reportar como issue cuando el foco se indique solo mediante un cambio de color y el contraste entre el estado default y focused sea menor de 3:1, sin otro indicador visual claro. Ajustar severity a la relacion de contraste.
- Referencias:
  - https://github.com/w3c/wcag/discussions/3018


---

## Formularios, etiquetas y mensajes de error

### CP1 (fila 4) — The email field is required, but is not announced as such.
- CP: 4.1.2 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Only one field in the form does not need to be announced/identified as required.

### CP21 (fila 25) — The instruction "Use the same identity and code as when you log into your Demo Bank mobile bank" is visually displayed above the fields, but it is not referenced by the inputs or by a semantic grouping container. Screen readers do not announce this instruction when entering the fields.
- CP: 1.3.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> instructions above the fields do not need to be announced as they are navigated before reaching the fields

### CP49 (fila 53) — The radio group for selecting languages does not have an accessible name, making it difficult for screen reader users to understand its purpose.
- CP: 1.3.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `Valid Bug (Medium)` · UTest: `Valid Bug (Medium)` · Crownspeak: `Valid Bug (Medium)` · Barcelo: `Valid Bug (Medium)` · Pros.: `Valid Bug (Medium)`
- Approach (Approach to be followed):
> Group label for radio buttons is required programmatically, so the group label is required to be programmatically associated with the group of controls.
> The radio button group lacks a visual label, so the context will be based on the dialog title and the dialog's purpose. The radio buttons are self-explanatory about their purpose.

### U35 (fila 103) — Error messages association
- CP: 1.3.1 · Tipo: — · Plataforma: Mobile Web
- Por cliente: Team: `Valid Bug (Medium)` · UTest: `Valid Bug (Medium)` · Crownspeak: `Valid Bug (Medium)` · Barcelo: `Valid Bug (Medium)` · Pros.: `Valid Bug (Medium)`
- Approach (Approach to be followed):
> Error messages below the field must be associated with the field in error at least using aria-describedby

### U38 (fila 106) — Asterisk used for footnotes.
- CP: 1.3.1 · Tipo: — · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When double asterisks (**) are used to reference a footnote, any related observations in that context should not be reported as standalone issues.

### UT14 (fila 226) — An asterisk is used to show that a field is required, but the meaning of the asterisk is not provided
- CP: 3.3.2 · Tipo: — · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> This is not a failure as the label is provided (asterisk). See 4791

### U45 (fila 113) — Separating Visual vs Programmatic labels
- CP: 3.3.2, 4.1.2 · Tipo: — · Plataforma: —
- Por cliente: Team: `TBD` · UTest: `Valid Bug (Medium)` · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> 3.3.2 - no visible labels for the controls (design change)
> 4.1.2 - no accessible names for the controls (dev update)

### i11 (fila 242) — Accessible names using placeholders and title
- CP: 4.1.2 · Tipo: SR · Plataforma: Web Desktop /Mobile
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Providing an accessible name through the placeholder or title attribute is not, by itself, an accessibility violation. Even when the browser uses these attributes as a fallback, they can still provide a valid accessible name for the control.
- Referencias:
  - https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/#naming_rule_avoid_fallback

### i14 (fila 245) — Radio buttons group and focus pattern
- CP: 2.4.3 · Tipo: KB · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> For a group of related radio button controls, whether implemented using native HTML radio buttons or an ARIA-based radio group, do not report an issue solely because all radio button options are included in the Tab sequence or because arrow-key navigation is not supported. Report the issue only when the observed group semantic is affected, mostly addressed under 1.3.1.

### i12 (fila 243) — New screen loaded when typing code
- CP: 3.2.2 · Tipo: Other A11y · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Cuando un formulario utiliza varios campos para introducir los dígitos de un código y la introducción del último dígito provoca automáticamente el envío del formulario y la carga de una nueva página, existe un issue de accesibilidad si el usuario no recibe una advertencia previa sobre este cambio de contexto.
- Referencias:
  - https://www.loom.com/share/de6b9fcf3f844d39a2381b70e81b516a


---

## Diálogos y modales

### CP11 (fila 15) — The modal opens without a dialog role, so the screen reader only announces the dialog's name.
- CP: 4.1.2 · Tipo: Voiceover · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Native App - Only alert is announced by default when the native component is used.

### CP13 (fila 17) — The container of the 'Destinazioni' dialog is focused and announced when the button to change the destination is opened, which moves the focus to the entire dialog instead of the first interactive element.
- CP: 2.4.3 · Tipo: KB · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Placing focus on the dialog container or the first interactive element is acceptable, as long as the focus order is not disrupted when the dialog is displayed.
- Referencias:
  - https://scottaohara.github.io/accessible_modal_window/

### U40 (fila 108) — Missing dialog accessible name
- CP: 4.1.2 · Tipo: — · Plataforma: —
- Por cliente: Team: `Valid Bug (Low)` · UTest: `N/A` · Crownspeak: `Valid Bug (Low)` · Barcelo: `Valid Bug (Low)` · Pros.: `Valid Bug (Low)`
- Approach (Approach to be followed):
> Treat missing dialog names as best practice / recommendation, not a default WCAG failure, unless a client standard says otherwise.

### i5 (fila 236) — Android Dialog role and accessible name
- CP: 4.1.2 · Tipo: — · Plataforma: Android
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Debido a las limitaciones de la plataforma Android, no se considera obligatorio que los diálogos expongan programáticamente un rol y un nombre accesible. Aunque el título puede anunciarse mediante PaneTitle, esto no siempre es posible cuando se utilizan componentes que no admiten dicha propiedad. Por este motivo, la ausencia del rol o del nombre accesible del diálogo no se reporta como una incidencia normativa.


---

## Foco y teclado

### CP3 (fila 6) — The 'Clear' button in the 'Cerca offerte' combobox is not operable via keyboard.
- CP: 2.1.1 · Tipo: KB · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `BP / UX` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> The issue is not valid unless the functionality of a clear button is not available using the Backspace keyboard key
- Referencias:
  - https://support.auth0.com/center/s/article/Accessibility-clear-button-is-not-focusable

### CP9 (fila 13) — When the user activates the 'Advisement Name' link, and the new page opens, the focus is lost on the body of the page, instead of placed on the first interactive element.
- CP: 2.4.3 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When a new page is loaded, the focus is lost and placed on the body by default.

### CP24 (fila 28) — The container of the content in each tab receives focus.
- CP: 2.4.3 · Tipo: KB · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `N/A` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> No interactive elements placed on the navigation order are no violation
>
> Mientras el orden de tabulación sea lógico no es un fallo, sería una BP
- Referencias:
  - https://github.com/w3c/wcag/issues/4634
  - https://github.com/w3c/wcag/pull/1643
  - https://github.com/w3c/wcag/issues/4634#issuecomment-3323259008


### i10 (fila 241) — Keyboard trap when navigating backward or forward (both ways)
- CP: 2.1.2 · Tipo: KB · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Do not evaluate a keyboard trap based on Tab and Shift+Tab as two independent pass/fail directions. Evaluate whether the user has a standard keyboard method or an advised method available to move focus away from the component.
- Referencias:
  - https://www.w3.org/WAI/standards-guidelines/act/rules/a1b64e/proposed/#standard-keyboard-navigation
  - https://www.w3.org/WAI/standards-guidelines/act/rules/a1b64e/proposed/


---

## Estructura y semántica (headings, landmarks, listas, HTML, controles)

### CP8 (fila 12) — The visual accordion header in a button is not announced with a heading semantic.
- CP: 1.3.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `Valid Bug (Medium)` · UTest: `Valid Bug (Medium)` · Crownspeak: `Valid Bug (Medium)` · Barcelo: `Valid Bug (Medium)` · Pros.: `Valid Bug (Medium)`
- Approach (Approach to be followed):
> Expandable content such as accordlion like buttons should be announced as a heading + interactive role ( heading button) as it describes a section below i.e. FAQs
- Referencias:
  - https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details
  - https://www.oidaisdes.org/blog/lets-play-accordion/
  - https://govtnz.github.io/web-a11y-guidance/wct/disclosures-and-accordions/
  - https://www.scottohara.me/blog/2017/10/25/accordion-release.html

### i9 (fila 240) — Headings within buttons in elements such as cards
- CP: 1.3.1 · Tipo: SR · Plataforma: Web Desktop /Mobile
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> The headings are not announced as headings when they are nested inside a <button> element. In card components, this results in the heading semantics being lost, so screen readers do not expose or announce the heading role.
> When this pattern is identified, it should be reported as a Low severity issue. A possible solution is to change the card container from a <button> to a link (<a>)
- Referencias:
  - https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element
  - https://html.spec.whatwg.org/multipage/dom.html#phrasing-content-2
  - https://html.spec.whatwg.org/multipage/dom.html#heading-content

### CP17 (fila 21) — An empty <h4> element is defined in the dialog 'Country and language'.
- CP: 1.3.1 · Tipo: HTML · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> HTML validator issues are not flagged unless they are affecting any user experience. It should be flagged only if it is showable using, e.g., SR, KB, etc.

### CP19 (fila 23) — The controls of the header menu are not correctly identified as such, and they visually appear as a list but are not announced as a list
- CP: 4.1.2 · Tipo: SR · Plataforma: —
- Por cliente: Team: `BP / UX` · UTest: `BP / UX` · Crownspeak: `BP / UX` · Barcelo: `N/A` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> Navigation section containing links do not need to be implemented as a nav (Landmark) or listed as long as they are accessible

### CP4 (fila 7) — The 'Open the menu' button does not have the aria-haspopup attribute defined, which means users are unaware that a dialog will open.
- CP: 4.1.2 · Tipo: HTML · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Open the menu' will be enough for the behavior to be expected.

### i1 (fila 232) — Etiquetado programatico de regiones en la pagina
- CP: 1.3.1 · Tipo: SR · Plataforma: Web
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Las regiones no necesitan nombres accesibles individuales por defecto. Se deben agregar etiquetas programáticas solo cuando los usuarios de lectores de pantalla no puedan identificar el propósito de la región o cuando sea necesario diferenciar regiones similares. Si las regiones están dentro de otros landmarks como header, footer, etc., sería suficiente contexto para identificarlas como tales.
- Referencias:
  - https://github.com/w3c/wcag/issues/173#issuecomment-206627665pero

### i2 (fila 233) — Fallos comunes relacionados con landmarks
- CP: 1.3.1 · Tipo: — · Plataforma: Web
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Bug Description / Topic (el campo "Approach to be followed" está vacío en la hoja)):
> Fallos comunes relacionados con landmarks
>
> 1. Uso de una región semántica incorrecta
> Un área de la página se identifica con un landmark que no corresponde con su propósito; por ejemplo, usar un <footer> para el encabezado del sitio, un <header> para el contenido principal o role="navigation" en una sección que no contiene navegación. Los landmarks deben representar correctamente la función de cada región.
>
> 2. Anidación incorrecta de landmarks principales
> Algunos landmarks deben representar regiones de alto nivel y no deben anidarse dentro de otro landmark equivalente. Por ejemplo, un <main> no debería estar contenido dentro de otro <main>, ya que esto genera una estructura confusa y dificulta identificar cuál es el contenido principal.
>
> 3. Duplicación injustificada de landmarks de alto nivel
> Se deben evitar varios landmarks del tipo main, header, footer que representen simultáneamente el contenido principal, el encabezado global o el pie global de una misma página. Como regla general, la página debe tener una única región principal y un único encabezado y pie globales. Existen casos excepcionales, como documentos o aplicaciones anidadas, pero deben estar estructurados y etiquetados claramente.
>
> 4. Landmarks del mismo tipo que no pueden distinguirse
> Cuando existen varias regiones del mismo tipo con propósitos y/o contenidos diferentes —por ejemplo, navegación principal, navegación secundaria y navegación del pie—, deben tener nombres accesibles distintos y descriptivos. No sería adecuado que todas se anunciaran simplemente como “Navegación”.
>
> Nota importante: Los elementos <header> y <footer> pueden utilizarse dentro de elementos de contenido seccionado, como <article> o <section>. Por tanto, pueden aparecer varias veces en una misma página siempre que estén correctamente asociados con su elemento contenedor y la estructura de anidación sea válida.
- Referencias:
  - https://github.com/w3c/wcag/issues/173#issuecomment-206627665pero
  - https://github.com/w3c/wcag21/issues/310
  - https://github.com/w3c/wcag/issues/340

### i3 (fila 234) — La no existencia de landmarks en la página no implica una violación ni una incidencia desd
- CP: 1.3.1 · Tipo: — · Plataforma: Web
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Bug Description / Topic (el campo "Approach to be followed" está vacío en la hoja)):
> La no existencia de landmarks en la página no implica una violación ni una incidencia desde el punto de vista normativo.  Este caso debe ser logueado como best practice.
- Referencias:
  - https://github.com/w3c/wcag/issues/173#issuecomment-206627665pero
  - https://github.com/w3c/wcag21/issues/310
  - https://github.com/w3c/wcag/issues/340

### i13 (fila 244) — Uso de etiquetas BR para separar contenido
- CP: 1.3.2 · Tipo: SR · Plataforma: Web
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> El uso de etiquetas BR para separar contenido no seria un fallo de 1.3.2, mas bien una BP.

### i6 (fila 237) — Switches vs Checkboxes
- CP: 4.1.2 · Tipo: SR · Plataforma: Web Desktop /Mobile
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Los controles que se muestran como switches, pero se anuncian como checkboxes, no constituyen por sí solos una violación. Si el <input type="checkbox"> expone correctamente su nombre, estado y comportamiento, el uso de role="switch" debe considerarse una buena práctica, no un requisito normativo.
- Referencias:
  - https://www.scottohara.me/note/2019/04/03/switch-script.html
  - https://adrianroselli.com/2019/03/under-engineered-toggles.html#Recap

### i8 (fila 239) — Control label update after same control activation
- CP: 4.1.2 · Tipo: SR · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> If after activating a control, its label changes (i.e. 'Show' / 'Hide' or 'Show more'/'Show less', etc) but is not announced by the SR, there is no failure. For some other SR such as VO it is announced. As long as the code is ok, no issue.


---

## Mensajes de estado y feedback

### CP15 (fila 19) — The 'Offer activated successfully!' message appears when activating one or more offers but disappears after a few seconds and is in English.
- CP: 2.2.1 · Tipo: Other A11y · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When there is a visual equivalent to the toast message, then there is no failure to the 2.2.1.
> i.e. icons changed, listed items updated, etc.

### CP16 (fila 20) — The loading animation is not announced when the 'Carica altro' control is activated.
- CP: 4.1.3 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Items that are loaded and won't be navigated by the SR should not announce a loading status message.

### CP23 (fila 27) — There is no feedback when an interest or a brand is selected, leading to a lack of awareness for users regarding the action taken.
- CP: 4.1.3 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> The status message announced from the toast is enough for annoucement, and visually the change is seen based on the selection.


---

## Imágenes, nombres y anuncios del lector de pantalla

### U2 (fila 69) — Voice recognition announces the calculated alt text on images
- CP: 1.1.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `Valid Bug` · UTest: `Valid Bug` · Crownspeak: `Valid Bug` · Barcelo: `Valid Bug` · Pros.: `Valid Bug`
- Approach (Approach to be followed):
> Report issues where the alt text is announced by SR calculation.
> Before the annoucement of the calculated alt text:
> - Voiceover announced a 'Beep' 
> - Talkback announces 'Detected text'

### U37 (fila 105) — Functional images
- CP: 1.1.1 · Tipo: — · Plataforma: —
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Functional images are used to initiate actions rather than to convey information. The alternative text for the image should convey the action not the image description itself

### CP43 (fila 47) — The name of the months is not announced accurately in the bar chart of the "Your Monthly Challenge" section; it only announces "Feb", "Mar", etc., instead of "February", "March", etc.
- CP: 2.4.6 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `N/A` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> When labels are announced as displayed, there is no issue; there should be a BP / UX to make it more descriptive than displayed. i.e. JUN for June, etc.


---

## Zoom, text spacing y gestos

### CP2 (fila 5) — When the text size is increased, the email entered in the field gets cut off.
- CP: 1.4.4 · Tipo: Zoom · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> The field content gets cropped by default at high zoom levels

### i4 (fila 235) — Incidencias validas de Text Spacing
- CP: 1.4.10 · Tipo: Zoom · Plataforma: Web
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Los fallos relacionados con el criterio 1.4.12 deben identificarse cuando, al aplicar las propiedades de espaciado de texto, se produce una pérdida, superposición o modificación del contenido o de su funcionalidad. El hecho de que estas propiedades no generen cambios visuales no constituye, por sí solo, un fallo de accesibilidad; el criterio evalúa el resultado después de aplicarlas.

### i15 (fila 246) — Testing Zoom in Mobile
- CP: 1.4.4 · Tipo: Zoom · Plataforma: Mobile Native
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Para realizar la prueba de zoom en Android, se debe configurar el tamaño de fuente en el valor máximo disponible del dispositivo. Esta configuración ha sido validada en dispositivos como el Samsung Galaxy A15, donde el incremento máximo corresponde aproximadamente a un aumento del 200% del tamaño del texto respecto a la configuración predeterminada. (Settings > Display > Font size and style )
>
> En dispositivos iOS, la prueba se realiza habilitando Larger Accessibility Sizes y seleccionando el nivel de texto definido para la validación (por ejemplo, el cuarto nivel desde la derecha del control de tamaño). Esta configuración corresponde a un tamaño de texto de 200%. (Settings > Accessibility > Display & Text Size > Larger Text y habilite Larger Accessibility Sizes)

### U41 (fila 109) — Gestures on scrollable views
- CP: 2.5.1 / 2.5.7 · Tipo: — · Plataforma: —
- Por cliente: Team: `-` · UTest: `-` · Crownspeak: `-` · Barcelo: `-` · Pros.: `-`
- Approach (Approach to be followed):
> No se consideran fallos los gestos de scroll nativo o del navegador/sistema; solo evaluamos los gestos que la propia interfaz implementa como requisito para usar una funcionalidad. Los scrolls basados en user-agent no están cubiertos por estos checkpoints, i.e., scrolls horizontales en vistas nativas o web utilizando componentes que lo permitan como overflow (CSS) o elementos nativos del SO (Mobile)
- Referencias:
  - This success criterion applies to gestures in the author-provided content, not gestures defined by the operating system, user agent, or assistive technology. Examples of operating system gestures would be swiping down to see system notifications and gestures for built-in assistive technologies (AT). Examples of user agent-implemented gestures would be horizontal swiping implemented by browsers for navigating within the page history, or vertical swiping to scroll page content. (https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures )
  - This criterion does not apply to scrolling enabled by the user agent. Scrolling a page is not in scope, nor is using a technique such as CSS overflow to make a section of content scrollable. ( https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements  )
  - https://github.com/w3c/wcag/issues/522
  - https://github.com/w3c/wcag/issues/647
  - https://github.com/w3c/wcag/discussions/4557#discussioncomment-14142181


---

## Reglas de reporte, plataforma y método de prueba

### U39 (fila 107) — Many Pages' in title
- CP: 1.3.1 · Tipo: — · Plataforma: —
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> While reporting the issues with 'Many Pages' can not be abbreviated to 'MP'

### U8A (fila 76) — Link vs button - NO ISSUES SHOULD BE RAISED, as there is not clarity on the disucssions. 
- CP: — · Tipo: — · Plataforma: —
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Bug Description / Topic (el campo "Approach to be followed" está vacío en la hoja)):
> Link vs button - NO ISSUES SHOULD BE RAISED, as there is not clarity on the disucssions.

### U44 (fila 112) — High contrast mode o Dark / Light mode in Web
- CP: 11.7 · Tipo: Other A11y · Plataforma: Web
- Por cliente: Team: `-` · UTest: `-` · Crownspeak: `-` · Barcelo: `-` · Pros.: `-`
- Approach (Approach to be followed):
> No se deben usar los switches o configuraciones del sistema operativo, como High Contrast Mode, Dark Mode o Light Mode, como prerrequisito principal para probar 11.7, ya que en contenido web la plataforma subyacente o user agent es el navegador, no el sistema operativo.

### i7 (fila 238) — Contenido Web en apliaciones nativas
- CP: — · Tipo: — · Plataforma: —
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> El contenido web integrado en una aplicación nativa debe evaluarse conforme al capítulo 11, no al capítulo 9, ya que forma parte del software de la aplicación, aunque esté desarrollado con tecnologías web.


---

## Tabla resumen: approach × cliente

Valores literales de las columnas Team, UTest, Crownspeak, Barcelo y Pros. Una celda vacía significa que no hay decisión específica de ese cliente; se aplica el approach general.

| ID | Team | UTest | Crownspeak | Barcelo | Pros. |
|---|---|---|---|---|---|
| CP22 | N/A | N/A | N/A | N/A | N/A |
| CP48 | N/A | N/A | N/A | N/A | N/A |
| U28 | - | - | - | - | - |
| U43 | Valid Bug | Valid Bug | Valid Bug | Valid Bug | Valid Bug |
| CP1 | N/A | N/A | N/A | N/A | N/A |
| CP21 | N/A | N/A | N/A | N/A | N/A |
| CP49 | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) |
| U35 | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) |
| U38 | N/A | N/A | N/A | N/A | N/A |
| UT14 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| U45 | TBD | Valid Bug (Medium) | *(vacía)* | *(vacía)* | *(vacía)* |
| i11 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i14 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i12 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| CP11 | N/A | N/A | N/A | N/A | N/A |
| CP13 | N/A | N/A | N/A | N/A | N/A |
| U40 | Valid Bug (Low) | N/A | Valid Bug (Low) | Valid Bug (Low) | Valid Bug (Low) |
| i5 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| CP3 | N/A | N/A | BP / UX | BP / UX | BP / UX |
| CP9 | N/A | N/A | N/A | N/A | N/A |
| CP24 | N/A | N/A | BP / UX | N/A | BP / UX |
| i10 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| CP8 | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) | Valid Bug (Medium) |
| i9 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| CP17 | N/A | N/A | BP / UX | N/A | N/A |
| CP19 | BP / UX | BP / UX | BP / UX | N/A | BP / UX |
| CP4 | N/A | N/A | N/A | N/A | N/A |
| i1 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i2 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i3 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i13 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i6 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i8 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| CP15 | N/A | N/A | N/A | N/A | N/A |
| CP16 | N/A | N/A | N/A | N/A | N/A |
| CP23 | N/A | N/A | N/A | N/A | N/A |
| U2 | Valid Bug | Valid Bug | Valid Bug | Valid Bug | Valid Bug |
| U37 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| CP43 | N/A | N/A | BP / UX | N/A | BP / UX |
| CP2 | N/A | N/A | N/A | N/A | N/A |
| i4 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| i15 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| U41 | - | - | - | - | - |
| U39 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| U8A | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |
| U44 | - | - | - | - | - |
| i7 | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* | *(vacía)* |

---

## Total
47 approaches aprobados. Cinco columnas de cliente (Team, UTest, Crownspeak, Barcelo, Pros.).
