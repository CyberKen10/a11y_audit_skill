# Zoom, text spacing y gestos

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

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
