# Estructura y semántica (headings, landmarks, listas, HTML, controles)

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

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
