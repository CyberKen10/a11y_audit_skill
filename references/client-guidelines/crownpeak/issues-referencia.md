# Crownpeak: issues de referencia con enfoques similares

**Fuente:** pestaña `Issues as reference for similar approaches`. Textos **literales** (inglés y español, como en la hoja).

**Propósito (literal de la hoja, resumido):** guía de referencia para identificar y abordar problemas de accesibilidad recurrentes en componentes comunes, organizados por tipo de componente, con el criterio de éxito que falla cada problema y posibles soluciones estándar, para optimizar el tiempo de testing y mantener un estilo de trabajo coherente.

**Cómo usarlo:** modelo del **estilo de título y de solución** del cliente (la solución empieza con "Consider…", "Ensure…", etc.). Los estados son los de la hoja: `Ready for Reference` (listo como referencia), `Needs Analysis` (hay duda sobre el CP o la solución; no usar como regla), `Newly Added`. Un issue de referencia no sustituye a los approaches aprobados del wiki. Las claves Jira (ASWB-, MCCCRI-) son de proyectos de Ilumino, no de este proyecto.


## Images

### Image - Informative image is focused and announced as "Unlabeled graphic"
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.1.1 | **Jira:** https://ilumino.atlassian.net/browse/ASWB-772
- **Suggested resolution:**
  > Consider defining an alternative text for the image with a meaningful value.
  >
  > e.g. 'DI dashboard page, with DI Summary – Overview tab content displayed'

### Image - Decorative images without alt attribute
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.1.1 | **Jira:** https://ilumino.atlassian.net/browse/ASWB-774
- **Suggested resolution:**
  > Consider including the empty alt attribute (alt="") for the images

### Image - The alt text for the 'Cyber ​​Risk Score' chart is not descriptive
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1460
- **Suggested resolution:**
  > Ensure to update the chart's aria-label attribute with a descriptive value, something like "Cyber ​​Risk Score A 8.5 of 10" or similar.

### Image - Bar chart is announced with unclear and fragmented information
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1461
- **Suggested resolution:**
  > Consider focusing only on the chart container and setting the aria-hidden="true" attribute on the elements inside the chart to hide them from screen readers. Update the container's aria-label attribute with a descriptive value, such as: "Bar chart showing the distribution of merchant ratings + <specific description of the chart's content>". If the description exceeds 150 characters, it is recommended to provide an alternative text version that clearly describes the chart's content.

### Image - Arrow icon in comboboxes incorrectly announced as "dropdown-indicator graphic"
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1483
- **Suggested resolution:**
  > Remove the role="img" and aria-label="dropdown-indicator" attributes from the <svg> element to prevent it from being announced by screen readers.


## Tablas

### Table - The interactive table is not implemented such as
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1518
- **Suggested resolution:**
  > Follow the WAI-ARIA pattern for grid implementation.
  >
  > Add role="grid" to the <table> element.
  >
  > For Sort buttons, add tabindex="0" to the <span> element with role="button" to make it keyboard focusable. Remove aria-label from the <svg> element and add aria-sort to the <th> elements.
  >
  > Implement a <a> element within the <td> elements of the 'Case ID' column to ensure they are keyboard accessible.
  >
  > Change the role of icons in the first column from alert to img, and for characters, add an off-screen element with their meaning.
  >
  > https://www.w3.org/WAI/ARIA/apg/patterns/grid/ 

### Table - The <table> element is present that does not contain any header (<th>) cells
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1462
- **Suggested resolution:**
  > Ensure implement tables correctly by adding table headers using <th> tags.

### Table - No feedback to the screen reader user when the Sorting button is activated
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-122
- **Suggested resolution:**
  > Consider adding the aria-sort attribute on the <th> element and set its value to ascending/descending according to the current sorting. Remove the aria-label attribute and role='presentation' from the button. 
  > https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/ 

### Table - Visual sorted status is not conveyed to screen reader users
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/ASWB-216 
- **Suggested resolution:**
  > Use the aria-sort attribute on the <th> element to dynamically announce the current sort order (e.g., "descending" or "ascending").
  > Remove the aria-label from the button to prevent redundant announcements of the words "sort" and "column."
  > Ensure that the sorting controls, represented visually by arrow icons, are available on focus as well and not just visible on hover.
  > https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/ 

### Table - Resize column width relies on draggable movement
- **Estado:** Ready for Reference | **Bug type:** Other A11y | **CP:** 2.5.7 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-622
- **Suggested resolution:**
  > Ensure adding buttons on the column header cell that allow resizing for every column to the right and left. Provide icons such as ⏴  ⏵ and an accessible name that contains the column's name and the direction to resize i.e. 'Expand to [Left/Right] column [Column name]' by using an aria-label. Additionally, consider adding a button that enables the resize on the table to avoid having the controls always available.

### Table - The 'Sort' controls of the table are not keyboard-focusable
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1552
- **Suggested resolution:**
  > Consider following the WAI-ARIA grid pattern for implementation. Add role="grid" to the <table> element. For the Sort buttons, add tabindex="0" to the element with role="button, which should be placed in the <span> element to make it keyboard focusable. Remove the aria-label from the <svg> element and add aria-sort to the <th> elements.
  >
  >

### WAVE - Table is not set as layout table
- **Estado:** Ready for Reference | **Bug type:** HTML Validator | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-603
- **Suggested resolution:**
  > Ensure the table element is removed and use div with CSS for layout.


## Forms

### The meaning of asterisk is not explained
- **Estado:** Ready for Reference | **Bug type:** Other A11y | **CP:** 3.3.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-707
- **Suggested resolution:**
  > Consider adding a visible explanatory note to explain the asterisk, for example: 'Fields marked with * are required', or add the word 'Required' to the label of the field itself.

### Text field - Field with error is not correctly identified
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 3.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-658
- **Suggested resolution:**
  > Define aria-live="assertive" for the error message when displayed and use aria-invalid="true" in the field with the error along with aria-describedby to associate the error message with the field.
- **Comentario de experto (literal):** - Errores en linea que no se anuncian ni estan asociados

### Comboboxes announced along with nested button
- **Estado:** Needs Analysis | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1556
- **Suggested resolution:**
  > Assess whether the Clear (X) button is essential to the user experience in this specific context. If its functionality is non-critical or can be achieved through standard interaction patterns, removing the button simplifies the design and eliminates potential accessibility conflicts. Ensure that users can clear the selection via existing controls or functionality, such as selecting an empty option.
  >
  > If the Clear (X) button is essential, reposition it outside the combobox element to prevent it from being included in the accessible name of the combobox. This ensures that assistive technologies announce the combobox and the button as distinct elements.
- **Comentario de experto (literal):** VER bajo que SC se debe sacar esto antes se sacaba por 4.1.1, seria valido en WCAG 2.1???

### Combobox does not include the visible label as part of its programmatic name
- **Estado:** Needs Analysis | **Bug type:** Screen Readers | **CP:** (vacío) | **Jira:** (sin enlace)
- **Suggested resolution:**
  > Consider using an aria-labelledby pointing to the visible label's id. Additionally, removing the aria-label attribute of the control.
- **Comentario de experto (literal):** VER SC se saca por 2.5.3 o 1.3.1? / https://ilumino.atlassian.net/browse/MCCCRI-92 / https://ilumino.atlassian.net/browse/MCCCRI-1474 /  / Tecnicas relacionadas / - https://www.w3.org/WAI/WCAG22/Techniques/html/H44

### The 'To' field container in included in the navigation order, and it is announced as 'searchbox'
- **Estado:** Newly Added | **Bug type:** Screen Readers | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-88
- **Suggested resolution:**
  > Ensure removing the tabindex attribute and the role="searchbox" from the container. Additionally, group the buttons for the added users within a region that has an accessible name, such as 'Recipients Added', use the role attribute. with the value 'group' and aria-label attribute. With the value 'Recipients Added' for this purpose, providing better clarity and structure for screen reader users. The following is a sample code fix:
  >
  > <div id="ConnectInput2 " ... >
  > <div role="group" aria-label="Recipients Added">
  > <button type="button" class="c--4aa28n c--1v0j7i4 c--jzt2tp bGmukg evOGQp beZESr">...</button>
  > ...
  > </div>
  > </div>
  > For more information, please review:
  >
  > Understanding Success Criterion 2.4.3: Focus Order | WAI | W3C
- **Comentario de experto (literal):** Ye: Estos issues se han sacado en controles que incluyen dentro varios botones adicionados (anidados)

### The 'Issuer ICA' control container is included in the navigation order when it contains buttons inside
- **Estado:** Newly Added | **Bug type:** Keyboard Navigation | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-712
- **Suggested resolution:**
  > Separate the button for the selector that expands the popup from the region of added Issuer ICA controls.
  >
  > Group the added Issuer ICA controls into a separate region with an accessible name, such as "Issuer ICAs Added." For this purpose, use the role attribute with the value 'group' and the aria-label attribute with the value 'Issuer ICAs Added'. This region should only be displayed after adding the first Issuer ICA.
  >
  > Do not focus on the container of the new region of the added Issuer ICA controls.
  >
  > Helper
  >
  > Understanding Success Criterion 2.4.3: Focus Order | WAI | W3C 
  >
  > Learning to focus() — SitePoint


## Focus Order

### Global - Left navigation menu - There is no feedback about the 'New page' loaded
- **Estado:** (vacío) | **Bug type:** Keyboard Navigation | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-89
- **Suggested resolution:**
  > Use the focus() function to move focus to the heading of the page when the page loads, so users can easily identify their position. Assign tabindex="-1" to the heading to make it focusable without disrupting the normal tab order. This helps screen reader and keyboard users understand their location on the page. The following is a sample code fix:
  > <h1 tabindex="-1"...>Secure Message</h1>
  >
  > For more information, please review: 
  > https://www.tpgi.com/single-page-applications/#techniques 
  > https://webaim.org/techniques/keyboard/tabindex 
  > https://www.sitepoint.com/learning-to-focus/ 
- **Comentario de experto (literal):** Ye: Ya este se esta trabajando por el lado de Dev, por lo que creo no tenemos que volverlo a reportar mientras no lo veamos en Done


## Search

### Search Panel - Clear field control is not keyboard operable
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-596
- **Suggested resolution:**
  > Consider defining the control as a native HTML button or implementing it using ARIA by adding the role="button", tabindex = 0, and appropriate event listeners to handle keyboard activation using Enter and Space keys. Also, provide an accessible name for the control by using an off-screen element as content.

### Search Panel - Search suggestion items are not announced once displayed
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-591
- **Suggested resolution:**
  > Consider adding an off-screen element with an aria-live="polite" attribute to inform users of search results i.e. 'Suggestions available'. Ensure the element is present on the DOM before adding the message.

### Search - The 'Search' field does not have a persistent label
- **Estado:** Ready for Reference | **Bug type:** Other A11y | **CP:** 3.3.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1486
- **Suggested resolution:**
  > Consider associating a <label> element with the input field to provide a persistent description of its purpose. Alternatively, use a magnifying glass icon that visually functions as a label, ensuring it is programmatically associated with the input field, and remove the aria-label="input-textfield-search-merchants" from the search field.

### Search/Dialog -  The field lacks of an accessible name
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-620
- **Suggested resolution:**
  > Consider using the aria-labelledby attribute referencing the title of the modal.

### Search/Dialog - Suggestions popup is not implemented as a dialog
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-587
- **Suggested resolution:**
  > Consider adding the role attribute with the value dialog and the aria-label attribute with the value ‘Search suggestions.’

### Suggestions popup - Text items for grouping suggestions are set as headings level 1 instead of group labels
- **Estado:** Needs Analysis | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-588
- **Suggested resolution:** (vacío en la hoja)


## Iframe

### Iframe - Iframe has no accessible name
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1269
- **Suggested resolution:**
  > Make sure that the iframe element has an accessible name, for this make sure to associate the visible label of the "DI Dashboard" Tab as the accessible name of the iframe, using the aria-labelledby attribute


## Toast message

### Toast message - Toast message is not persistent
- **Estado:** Ready for Reference | **Bug type:** (vacío) | **CP:** 2.2.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-661
- **Suggested resolution:**
  > Ensure that the toast message does not disappear automatically by implementing it as an alert dialog. Move the focus to the Close button (X) once it is displayed, keeping it fixed on the screen until the user closes it. After the alert dialog is closed, return the focus to the main heading of the page using the focus() JavaScript function. The message announcement should occur after moving the focus to avoid interruptions. Ensure the popup's position in the DOM is relatively close to the heading. Use the WAI-ARIA example as a guide for the implementation.

### Toast message - Toast message is not announced when displayed
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-668

https://ilumino.atlassian.net/browse/ASWB-923 
- **Suggested resolution:**
  > Ensure that the toast message is announced to screen readers when it appears. This can be achieved by adding the aria-live="assertive" attribute to the toast message container to ensure it is announced immediately.
- **Comentario de experto (literal):** YU: Para mayor claridad el titulo deberia ser que el Toast message is not announced o algo similar


## Dialogs

### Modal - Overlay is not implemented as a modal dialog
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1302
- **Suggested resolution:**
  > Ensure the overlay is implemented as a modal dialog by providing role="dialog", aria-modal="true" for the trapped focus, and an accessible name using aria-label attribute, i.e., "Update graphic details" or similar.

### Modal - Focus not trapped in the dialog
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1335
- **Suggested resolution:**
  > Consider handling the focus so that it is trapped within the dialog interactive elements. When pressing the 'Tab' key, move the focus from the last interactive element to the first, and vice versa when pressing the 'Shift+Tab' key combination.
- **Comentario de experto (literal):** YU: este es un caso de foco no atrapado aun cuando tiene el rol dialog y el aria-modal="true"

### Modal - The modal dialog does not have an accessible name
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 4.1.2 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-684
- **Suggested resolution:**
  > Ensure that an ID is added to the visible dialog title, and associate it in the <div> container that has the role="dialog" using the aria-labelledby attribute.
- **Comentario de experto (literal):** YU: caso donde hay un titulo visible en el doalog

### Focus is not properly handled when opening the dialog
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-696
- **Suggested resolution:**
  > Consider moving the focus to the first interactive element within the dialog when it opens. Use the focus() JavaScript function for this purpose.
- **Comentario de experto (literal):** YU:  Valorar si mantener estos 2 issues separados o si agruparlos en determinados casos como aqui / https://ilumino.atlassian.net/browse/MCCCRI-1465 / - En el caso de una OO que falle solo al abrir o cerrar se puede describir el comportamiento especifico

### Focus does not return to the control that opened it
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-664
- **Suggested resolution:**
  > Ensure the focus returns to the element that triggered the modal using the JavaScript focus() function.

### Success modal - Focus is not properly handled when closing the dialog
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.4.3 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-684
- **Suggested resolution:**
  > When the dialog is closed, use the focus() JavaScript function to move the focus to the heading (<h3>) of the page that opens so users can easily identify their position. Assign tabindex="-1" to the heading to make it focusable without disrupting the normal tab order. This helps screen reader and keyboard users understand their location on the page. 
- **Comentario de experto (literal):** YU: caso de un dialog de confirmacion de un proceso donde no hay un boton desencadenante al cual devolver el foco

### Dialog's title is not implemented as a heading
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-609
- **Suggested resolution:**
  > Consider updating the <p>tag to <h2> tag.

### Focus obstructed on controls behind popup
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.4.11 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1287
- **Suggested resolution:**
  > Ensure that the pop-up closes when the focus leaves it. This can be achieved by implementing a blur function to close the popup when the focus moves away from it.


## Headings

### WAVE- Emty headings
- **Estado:** Ready for Reference | **Bug type:** HTML Validator | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-598
- **Suggested resolution:**
  > Consider removing unnecessary headings from the page. To match the heading structure of the page.

### Section headings not implemented as such
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1492
- **Suggested resolution:**
  > To ensure a correct and logical heading structure on the page, verify that all headings are properly defined and reflect the content hierarchy using the HTML tags <h1, h2, h3...h6>.
- **Comentario de experto (literal):** Yu: issue general para incluir todos los encabezados independientemente del nivel que deban tener

### Non-headings are announced as such
- **Estado:** (vacío) | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** (sin enlace)
- **Suggested resolution:** (vacío en la hoja)
- **Comentario de experto (literal):** Texto plano implementado como heading

### Headings are nested incorrectly
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1577
- **Suggested resolution:**
  > Ensure heading levels maintain a logical content structure setting 'The 'Free AOW Resources' as a heading level 1 and the 'Sign up for our free AOW resources' as a heading level 2.
- **Comentario de experto (literal):** Niveles de headings aplicados incorrectamente (icorrectamente anidados por ejemplo h1 dentro de h2)

### Some heading levels are skipped
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1271
- **Suggested resolution:**
  > Consider reviewing and updating the heading levels to ensure they follow a logical and sequential order, without skipping levels, and are properly nested from level 1 to level 6. 
- **Comentario de experto (literal):** Se saltan niveles de Headings (BP-WAVE)-low

### Non-descriptive headings
- **Estado:** (vacío) | **Bug type:** Other A11y | **CP:** 2.4.6 | **Jira:** (sin enlace)
- **Suggested resolution:** (vacío en la hoja)

### Part of the heading text is announced as h1 and another part as h2
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1568
- **Suggested resolution:**
  > Consider removing the <h1> tag and wrapping all the text within an <h2> tag instead.
- **Comentario de experto (literal):** Caso interense, tal vez pudo salir por  Non-descriptive headings manteniendo la misma solucion


## Graphics

### Graphic - Incorrect use of heading semantics in the legend
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1530
- **Suggested resolution:**
  > Consider changing the <h3> heading tags to a more semantically appropriate tag, such as <span> or <p>, and use CSS to apply the bold styling. Alternatively, use off-screen text (sr-only) to provide additional context for screen reader users when focusing on the numbers, e.g., 'Total active 598,556'.
- **Comentario de experto (literal):** YU: 

### Graphic - Line chart is not accessible with keyboard
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1495
- **Suggested resolution:**
  > Implement each period visualization control as a group of tabs, adding an aria-label to describe the purpose of the controls accurately, such as "3 months," "6 months," etc. This will allow users to navigate between different periods using the keyboard.
  >
  > Make sure the content visible on hover is also displayed when each point in the series receives focus. This can be accomplished by implementing the points as sliders, enabling users to navigate through the data points using keyboard focus.
  >
  > Include tabular data as alternative for the chart content.

### Graphic - Tooltip content is not dismissible and hoverable
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 1.4.13 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1529
- **Suggested resolution:**
  > Make certain the popup with the tooltip remains visible while the mouse moves over the displayed content. Consider adding the corresponding event listeners and handlers to achieve this.

### Graphic - Tooltips displayed on bar charts are not accessible using the keyboard
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.1.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1528
- **Suggested resolution:**
  > Consider implementing each interactive portion of the bar chart as a native HTML button. Add the tooltip container as a child element of this button with the role "tooltip" and control its visibility using the CSS property 'display'. Make certain this content is displayed when the button receives keyboard focus and is not dismissed until the ESC key is pressed or the focus moves away from the button.

### Graphic - Use of only color in bar chart to identify variables
- **Estado:** Ready for Reference | **Bug type:** Color | **CP:** 1.4.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1525
- **Suggested resolution:**
  > Include the name of the variable in the tooltip displayed on hover over the chart and use a pattern or texture fill to differentiate which portion of the bar corresponds to each variable.

### Graphic - Draggable functionality is not accessible to keyboard users
- **Estado:** Ready for Reference | **Bug type:** Keyboard Navigation | **CP:** 2.5.7 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1304
- **Suggested resolution:**
  > Implement an alternative for the draggable functionality of lasso selection that can be achieved by a single pointer without dragging. Consider defining maximum and minimum controls to establish a range of selected elements when the 'Turn on lasso selection' icon button is activated so keyboard users can access functionality.

### Graphic - The graphic information is not transmitted to screen reader users
- **Estado:** Ready for Reference | **Bug type:** Screen Readers | **CP:** 1.3.1 | **Jira:** https://ilumino.atlassian.net/browse/MCCCRI-1299
- **Suggested resolution:**
  > Implement the graphic region as a region. Define an accessible name for the “region” element using aria-labelledby attribute. Consider:
  >
  > Provide an accessible name for the region with a meaningful value, e.g., "<Section name, Chart type and Content it represents>", i.e., "Dimension View horizontal bar chart showing the transaction volume by Point of Sale (POS) Channel. The Y-axis represents the transaction types, and the X-axis represents the transaction amounts".
  >
  > Wrap each content in the DOM so that when navigated with arrows, it is announced, e.g., "Coordinate values: <x-axis values type ​​​​and X-axis values> + <​​y-axis values type and y-axis values>", i.e., "Coordinate values: Y - Credential On File - 10,  X - 509 781 192"...
  >
  > Ensure linear navigation of each set of content in the region so that announcements are meaningful.
  >
  > Remove all controls from the graphic region, and add a visible 'Enable Selection' button at the end of the region that opens the selection overlay.


## Tooltips
