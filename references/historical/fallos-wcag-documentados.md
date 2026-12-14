# Fallos WCAG documentados (FWCAG)

Fuente: hoja **"Wiki - Approaches"**, pestaña **Approaches**, sección **"WCAG Documented FAILURES"** (empieza en la fila 115; los FWCAG van de la 117 a la 210) → https://docs.google.com/spreadsheets/d/1Fo30tYAGvp_Ad6oLskl7tNvXiysSayxKik1hw8d_IVc/edit?gid=1067115514

Extracción: 26 nov 2026; **releída en vivo el 14 dic 2026** (solo lectura): los 94 textos, CP, técnicas y plataformas **no cambiaron**; solo se desplazó +1 el número de fila (por una fila nueva, CP4.1, insertada arriba en la hoja). Se incluyen las **94** filas `FWCAG1`–`FWCAG94`. Esta sección **no tiene columna de Status**: no forman parte de los 47 approaches `Approved`. Son fallos documentados de WCAG (técnicas de failure `F#`). El texto se copia literal de las columnas *Bug Description*, *Description* y *Descripción*, con sus erratas.

## Cómo usar este archivo en el triage
- Después de leer `core/approaches-aprobados.md`, busca aquí si el issue coincide con un fallo documentado (mismo patrón, no solo la misma palabra).
- **Si coincide, el issue es un fallo confirmado.** El CP debe incluir el criterio (o criterios) del FWCAG.
- Si el issue coincide pero el CP, la severidad o la solución no encajan con el fallo documentado, deja un comentario que cite el ID (p. ej. `FWCAG1`) y lo que hay que ajustar, y pon el status de corrección.
- Si un issue se presenta como "no es violación" y coincide con un FWCAG, no lo descartes: comenta citando el ID.
- Si no hay FWCAG para el caso, se revisa con normalidad (y con los approaches aprobados, si aplican).
- Si un approach aprobado y un FWCAG parecen chocar, no decidas: cita ambos IDs y avisa a la persona auditora.

## Cómo leer cada entrada
- **ID (fila)** de la hoja.
- **CP**: criterios WCAG de la columna *CP* (puede haber varios).
- **Técnica**: valor de la columna *URL* de esta sección (son códigos de técnicas de failure de WCAG, p. ej. `F3`, no una URL completa). Si está vacía, se indica.
- **Plataforma**: columna *Plataform* (así está escrita en la hoja): `Any` o `HTML`.
- **Clientes / veredictos:** las columnas Team, UTest, Crownspeak, Barcelo y Pros están **vacías** en las 94 filas; no hay veredicto por cliente.
- Solo **FWCAG33** tiene un valor en la columna *Reference link*.
- **FWCAG49** y **FWCAG50** solo tienen título (*Bug Description*); las columnas *Description* y *Descripción* están vacías, y no tienen técnica.

## Índice por criterio (primer SC de la columna CP)

| Primer SC | Cantidad | IDs |
|---|---|---|

| 1.1.1 | 10 | FWCAG1, FWCAG2, FWCAG3, FWCAG4, FWCAG5, FWCAG6, FWCAG7, FWCAG8, FWCAG9, FWCAG10 |
| 1.2.2 | 3 | FWCAG11, FWCAG12, FWCAG13 |
| 1.2.5 | 1 | FWCAG14 |
| 1.3.1 | 11 | FWCAG15, FWCAG16, FWCAG17, FWCAG18, FWCAG19, FWCAG20, FWCAG21, FWCAG22, FWCAG23, FWCAG24, FWCAG25 |
| 1.3.2 | 3 | FWCAG26, FWCAG27, FWCAG28 |
| 1.3.3 | 2 | FWCAG29, FWCAG30 |
| 1.3.4 | 2 | FWCAG31, FWCAG32 |
| 1.3.5 | 1 | FWCAG33 |
| 1.4.1 | 2 | FWCAG34, FWCAG35 |
| 1.4.2 | 2 | FWCAG36, FWCAG37 |
| 1.4.3 | 2 | FWCAG38, FWCAG39 |
| 1.4.4 | 3 | FWCAG40, FWCAG41, FWCAG42 |
| 1.4.5 | 1 | FWCAG43 |
| 1.4.8 | 1 | FWCAG44 |
| 1.4.10 | 1 | FWCAG45 |
| 1.4.11 | 1 | FWCAG46 |
| 1.4.12 | 1 | FWCAG47 |
| 1.4.13 | 3 | FWCAG48, FWCAG49, FWCAG50 |
| 2.1.1 | 2 | FWCAG51, FWCAG52 |
| 2.1.2 | 1 | FWCAG53 |
| 2.1.4 | 1 | FWCAG54 |
| 2.2.1 | 3 | FWCAG55, FWCAG56, FWCAG57 |
| 2.2.2 | 4 | FWCAG58, FWCAG59, FWCAG60, FWCAG61 |
| 2.2.5 | 1 | FWCAG62 |
| 2.4.2 | 1 | FWCAG63 |
| 2.4.3 | 2 | FWCAG64, FWCAG65 |
| 2.4.4 | 2 | FWCAG66, FWCAG67 |
| 2.4.9 | 1 | FWCAG68 |
| 2.4.11 | 1 | FWCAG69 |
| 2.4.12 | 2 | FWCAG70, FWCAG71 |
| 2.5.1 | 1 | FWCAG72 |
| 2.5.2 | 1 | FWCAG73 |
| 2.5.3 | 1 | FWCAG74 |
| 2.5.4 | 1 | FWCAG75 |
| 2.5.6 | 1 | FWCAG76 |
| 2.5.7 | 1 | FWCAG77 |
| 3.2.2 | 2 | FWCAG78, FWCAG79 |
| 3.2.3 | 1 | FWCAG80 |
| 3.2.4 | 1 | FWCAG81 |
| 3.2.5 | 5 | FWCAG82, FWCAG83, FWCAG84, FWCAG85, FWCAG86 |
| 3.3.2 | 1 | FWCAG87 |
| 3.3.8 | 1 | FWCAG88 |
| 4.1.2 | 5 | FWCAG89, FWCAG90, FWCAG91, FWCAG92, FWCAG93 |
| 4.1.3 | 1 | FWCAG94 |


---

## 1.1.1

### FWCAG1 (fila 117) — Using CSS to include images that convey important information
- CP: 1.1.1 · Técnica (columna URL): F3 · Plataforma: Any
- Bug Description:
> Using CSS to include images that convey important information
- Description (EN):
> The CSS background-image property provides a way to include images in the document with CSS without any reference in the HTML code. The CSS background-image property was designed for decorative purposes and it is not possible to associate text alternatives with images that are included via CSS. Text alternatives are necessary for people who cannot see images that convey important information. Therefore, it is a failure to use this property to add images to convey important information. This failure would apply equally in a case where the background image was declared in the HTML style attribute, as well as in a case where the background image declaration was created dynamically in a client script.
- Descripción (ES):
> La propiedad CSS background-image proporciona una forma de incluir imágenes en el documento con CSS sin ninguna referencia en el código HTML. La propiedad CSS background-image fue diseñada para fines decorativos y no es posible asociar alternativas de texto con imágenes que se incluyen a través de CSS. Las alternativas de texto son necesarias para las personas que no pueden ver imágenes que transmiten información importante. Por lo tanto, es un fallo utilizar esta propiedad para agregar imágenes que transmitan información importante. Este fallo se aplicaría igualmente en un caso en el que la imagen de fondo se declarara en el atributo de estilo HTML, así como en un caso en el que la declaración de la imagen de fondo se creara dinámicamente en un script del lado del cliente.

### FWCAG2 (fila 118) — Having a text alternative that does not include information that is conveyed by color differences in the image
- CP: 1.1.1, 1.4.1 · Técnica (columna URL): F13 · Plataforma: Any
- Bug Description:
> Having a text alternative that does not include information that is conveyed by color differences in the image
- Description (EN):
> When an image uses color differences to convey information, but the text alternative for the image does not convey that information. This can cause problems for people who are blind, have low vision, or have color vision deficiency, because they will not be able to perceive the information conveyed by the color differences.
- Descripción (ES):
> Cuando una imagen utiliza diferencias de color para transmitir información, pero el texto alternativo de la imagen no transmite esa información. Esto puede causar problemas a las personas ciegas, con baja visión o con deficiencia de visión de los colores, ya que no podrán percibir la información transmitida por las diferencias de color.

### FWCAG3 (fila 119) — Not updating text alternatives when changes to non-text content occur
- CP: 1.1.1, 4.1.2 · Técnica (columna URL): F20 · Plataforma: Any
- Bug Description:
> Not updating text alternatives when changes to non-text content occur
- Description (EN):
> Where the non-text content is updated, but the text alternative is not updated at the same time. If the text in the text alternative cannot still be used in place of the non-text content without losing information or function, then it fails because it is no longer a text alternative for the non-text content.
- Descripción (ES):
> Donde el contenido que no es de texto se actualiza, pero el texto alternativo no se actualiza al mismo tiempo. Si el texto en el texto alternativo todavía no se puede usar en lugar del contenido que no es de texto sin perder información o función, entonces falla porque ya no es un texto alternativo para el contenido que no es de texto.

### FWCAG4 (fila 120) — Using text alternatives that are not alternatives (e.g., filenames or placeholder text)
- CP: 1.1.1, 1.2.1 · Técnica (columna URL): F30 · Plataforma: Any
- Bug Description:
> Using text alternatives that are not alternatives (e.g., filenames or placeholder text)
- Description (EN):
> If the text in the "text alternative" cannot be used in place of the non-text content without losing information or function then it fails because it is not, in fact, an alternative to the non-text content.
- Descripción (ES):
> Si el texto en la "alternativa de texto" no se puede usar en lugar del contenido no textual sin perder información o función, entonces falla porque no es, de hecho, una alternativa al contenido no textual.

### FWCAG5 (fila 121) — Not marking up decorative images in HTML in a way that allows assistive technology to ignore them
- CP: 1.1.1 · Técnica (columna URL): F38 · Plataforma: Any
- Bug Description:
> Not marking up decorative images in HTML in a way that allows assistive technology to ignore them
- Description (EN):
> For text alternatives for images that should be ignored by assistive technology (AT). If an image has the attribute role="presentation", it will be ignored by AT. However, if it does not have role="presentation", and if there is no alt attribute at all assistive technologies are not able to ignore the image.
- Descripción (ES):
> Para alternativas de texto para imágenes que deben ser ignoradas por la tecnología de asistencia (AT). Si una imagen tiene el atributo role="presentation", será ignorada por la AT. Sin embargo, si no tiene role="presentation" y no tiene ningún atributo alt, las tecnologías de asistencia no pueden ignorar la imagen.

### FWCAG6 (fila 122) — Providing a text alternative that is not null (e.g., alt="spacer" or alt="image") for images that should be ignored by assistive technology
- CP: 1.1.1 · Técnica (columna URL): F39 · Plataforma: Any
- Bug Description:
> Providing a text alternative that is not null (e.g., alt="spacer" or alt="image") for images that should be ignored by assistive technology
- Description (EN):
> When an image is used for decoration, spacing or other purpose that is not part of the meaningful content in the page then the image has no meaning and should be ignored by assistive technologies.
- Descripción (ES):
> Cuando una imagen se utiliza para decoración, espaciado u otro propósito que no forma parte del contenido significativo de la página, entonces la imagen no tiene significado y debe ser ignorada por las tecnologías de asistencia.

### FWCAG7 (fila 123) — Omitting the alt attribute or text alternative on img elements, area elements, and input elements of type "image"
- CP: 1.1.1 · Técnica (columna URL): F65 · Plataforma: Any
- Bug Description:
> Omitting the alt attribute or text alternative on img elements, area elements, and input elements of type "image"
- Description (EN):
>  If there is no source of text to provide an alternative for the image then assistive technologies are not able to identify the image or to convey its purpose to the user. Some Assistive Technologies attempt to compensate for the missing text alternatives by reading the file name of the image. But it is insufficient to rely simply on the file name for many reasons.
- Descripción (ES):
> Si no hay una fuente de texto para proporcionar una alternativa a la imagen, las tecnologías de asistencia no pueden identificar la imagen o transmitir su propósito al usuario. Algunas tecnologías de asistencia intentan compensar la falta de alternativas de texto leyendo el nombre del archivo de la imagen. Pero es insuficiente confiar simplemente en el nombre del archivo por muchas razones.

### FWCAG8 (fila 124) — Providing long descriptions for non-text content that does not serve the same purpose or does not present the same information
- CP: 1.1.1, 1.2.1 · Técnica (columna URL): F67 · Plataforma: Any
- Bug Description:
> Providing long descriptions for non-text content that does not serve the same purpose or does not present the same information
- Description (EN):
> When the long description for non-text content does not serve the same purpose or does not present the same information as the non-text content.
> Note that long descriptions do not always need to be in prose form; sometimes the information may best be presented in a table or other alternate format.
- Descripción (ES):
> Cuando la descripción larga para el contenido no textual no cumple el mismo propósito o no presenta la misma información que el contenido no textual. Tenga en cuenta que las descripciones largas no siempre tienen que estar en forma de prosa; a veces, la información se presenta mejor en una tabla u otro formato alternativo.

### FWCAG9 (fila 125) — Using text look-alikes to represent text without providing a text alternative
- CP: 1.1.1 · Técnica (columna URL): F71 · Plataforma: Any
- Bug Description:
> Using text look-alikes to represent text without providing a text alternative
- Description (EN):
> Avoid substituting characters whose glyphs look similar to the intended character, for that intended character. The Unicode character set defines thousands of characters, covering dozens of writing systems. While the glyphs for some of these characters may look like the glyphs for other characters in visual presentation, they are not processed the same by text-to-speech tools.
- Descripción (ES):
> Evite sustituir caracteres cuyos glifos se parezcan al carácter deseado. El conjunto de caracteres Unicode define miles de caracteres, que cubren docenas de sistemas de escritura. Si bien los glifos de algunos de estos caracteres pueden parecerse a los glifos de otros caracteres en la presentación visual, las herramientas de texto a voz no los procesan de la misma manera.

### FWCAG10 (fila 126) — Using ASCII art without providing a text alternative
- CP: 1.1.1 · Técnica (columna URL): F72 · Plataforma: Any
- Bug Description:
> Using ASCII art without providing a text alternative
- Description (EN):
> Avoid the use of ASCII art when a text alternative is not provided. Although ASCII art is implemented as a character string, its meaning comes from the pattern of glyphs formed by a visual presentation of that string, not from the text itself. Therefore ASCII art is non-text content and requires a text alternative.
- Descripción (ES):
> Evite el uso de arte ASCII cuando no se proporcione una alternativa de texto. Aunque el arte ASCII se implementa como una cadena de caracteres, su significado proviene del patrón de glifos formados por una presentación visual de esa cadena, no del texto en sí. Por lo tanto, el arte ASCII es contenido no textual y requiere una alternativa de texto.


---

## 1.2.2

### FWCAG11 (fila 127) — Captions omitting some dialogue or important sound effects
- CP: 1.2.2 · Técnica (columna URL): F8 · Plataforma: Any
- Bug Description:
> Captions omitting some dialogue or important sound effects
- Description (EN):
> If the "caption" does not include all of the dialogue (either verbatim or in essence) as well as all important sounds then the 'Captions' are not real captions.
> Note that Captions sometimes simplify the spoken text both to make it easier to read and to avoid forcing the viewer to read at very high speed. This is standard procedure and does not invalidate a caption.
- Descripción (ES):
> Si el "subtítulo" no incluye todos los diálogos (ya sea textualmente o en esencia) así como todos los sonidos importantes, entonces los 'Subtítulos' no son subtítulos reales. Tenga en cuenta que los subtítulos a veces simplifican el texto hablado para que sea más fácil de leer y para evitar obligar al espectador a leer a una velocidad muy alta. Este es un procedimiento estándar y no invalida un subtítulo.

### FWCAG12 (fila 128) — Providing synchronized media without captions when the synchronized media presents more information than is presented on the page
- CP: 1.2.2 · Técnica (columna URL): F75 · Plataforma: Any
- Bug Description:
> Providing synchronized media without captions when the synchronized media presents more information than is presented on the page
- Description (EN):
> Avoid situations in which synchronized media alternatives provide more information than the text for which they are alternatives, but do not provide their own text alternatives to provide access to the extra information.
- Descripción (ES):
> Evitar situaciones en las que las alternativas de medios sincronizados proporcionen más información que el texto para el que son alternativas, pero no proporcionen sus propias alternativas de texto para dar acceso a la información adicional.

### FWCAG13 (fila 129) — Not labeling a synchronized media alternative to text as an alternative
- CP: 1.2.2, 1.2.8 · Técnica (columna URL): F74 · Plataforma: Any
- Bug Description:
> Not labeling a synchronized media alternative to text as an alternative
- Description (EN):
> Avoid situations in which synchronized media alternatives are not labeled with the text for which they are alternatives. They need to be clearly labeled with the text for which they substitute, so users can find them and so users who normally expect text alternatives to synchronized media know not to look for them
>
- Descripción (ES):
> Evite situaciones en las que las alternativas de medios sincronizados no estén etiquetadas con el texto al que sustituyen. Deben estar claramente etiquetadas con el texto al que sustituyen, para que los usuarios puedan encontrarlas y para que los usuarios que normalmente esperan alternativas de texto a los medios sincronizados sepan que no deben buscarlas.


---

## 1.2.5

### FWCAG14 (fila 130) — Not using available pauses in dialogue to provide audio descriptions of important visual content
- CP: 1.2.5 · Técnica (columna URL): F113 · Plataforma: Any
- Bug Description:
> Not using available pauses in dialogue to provide audio descriptions of important visual content
- Description (EN):
> Audio descriptions can either be provided as part of the soundtrack's original narration or be added to audio during pauses in existing dialogue. If important actions, characters, scene changes, and on-screen text are only conveyed visually, appropriate pauses in dialogue need to be used to provide this information as audio descriptions.
- Descripción (ES):
> Las descripciones de audio pueden proporcionarse como parte de la narración original de la banda sonora o agregarse al audio durante las pausas en el diálogo existente. Si las acciones importantes, los personajes, los cambios de escena y el texto en pantalla solo se transmiten visualmente, se deben utilizar pausas apropiadas en el diálogo para proporcionar esta información como descripciones de audio.


---

## 1.3.1

### FWCAG15 (fila 131) — Using changes in text presentation to convey information without using the appropriate markup or text
- CP: 1.3.1 · Técnica (columna URL): F2 · Plataforma: Any
- Bug Description:
> Using changes in text presentation to convey information without using the appropriate markup or text
- Description (EN):
> When a change in the appearance of text conveys meaning without using appropriate semantic markup. This failure also applies to images of text that are not enclosed in the appropriate semantic markup. Example: Text elements or text images that look like headings but do not have the appropriate semantics.
- Descripción (ES):
> Cuando un cambio en la apariencia del texto transmite significado sin usar el marcado semántico apropiado. Este fallo también se aplica a las imágenes de texto que no están incluidas en el marcado semántico apropiado. Ejemplo: Elementos de texto o imágenes de texto que parecen encabezados pero no tienen la semántica apropiada.

### FWCAG16 (fila 132) — Using white space characters to create multiple columns in plain text content
- CP: 1.3.1, 1.3.2 · Técnica (columna URL): F33 · Plataforma: Any
- Bug Description:
> Using white space characters to create multiple columns in plain text content
- Description (EN):
> Using white space characters to create multiple columns does not provide the information in a natural reading order. Thus, the assistive technology user will not be presented with the information in an understandable manner.
> Plain text is not suitable for displaying multiple columns of text. Modify the content to present the data in a different layout. Alternatively, use a technology that provides structural elements to represent columnar data.
- Descripción (ES):
> El uso de caracteres de espacio en blanco para crear varias columnas no proporciona la información en un orden de lectura natural. Por lo tanto, el usuario de tecnología de asistencia no recibirá la información de manera comprensible. El texto sin formato no es adecuado para mostrar varias columnas de texto. Modifique el contenido para presentar los datos en un diseño diferente. Alternativamente, utilice una tecnología que proporcione elementos estructurales para representar datos en columnas.

### FWCAG17 (fila 133) — Using white space characters to format tables in plain text content
- CP: 1.3.1, 1.3.2 · Técnica (columna URL): F34 · Plataforma: Any
- Bug Description:
> Using white space characters to format tables in plain text content
- Description (EN):
> Describe how using white space characters, such as space, tab, line break, or carriage return, to format tables in text content is a failure to use structure properly. Plain text is not suitable for displaying complex information like tables because the structure of the table cannot be perceived.  When tables are created in this manner there is no way to indicate that a cell is intended to be a header cell, no way to associate the table header cells with the table data cells, or to navigate directly to a particular cell in a table.
>
- Descripción (ES):
> Describa cómo el uso de caracteres de espacio en blanco, como espacio, tabulación, salto de línea o retorno de carro, para formatear tablas en contenido de texto plano es un fallo en el uso adecuado de la estructura. El texto plano no es adecuado para mostrar información compleja como tablas porque la estructura de la tabla no se puede percibir. Cuando las tablas se crean de esta manera, no hay forma de indicar que una celda está destinada a ser una celda de encabezado, ni de asociar las celdas de encabezado de la tabla con las celdas de datos de la tabla, ni de navegar directamente a una celda en particular de una tabla.

### FWCAG18 (fila 134) — When emulating links
- CP: 1.3.1, 2.1.1, 4.1.2, 2.1.3 · Técnica (columna URL): F42 · Plataforma: Any
- Bug Description:
> When emulating links
- Description (EN):
> This failure occurs when JavaScript event handlers are attached to elements to emulate links. A link created in this manner cannot be tabbed to from the keyboard and does not gain keyboard focus like other controls and/or links. If scripting events are used to emulate links, user agents including assistive technology may not be able to identify the links in the content as links. 
>
- Descripción (ES):
> Este fallo ocurre cuando los controladores de eventos de JavaScript se adjuntan a elementos para emular enlaces. Un enlace creado de esta manera no puede ser tabulado desde el teclado y no obtiene el foco del teclado como otros controles y/o enlaces. Si se utilizan eventos de script para emular enlaces, los agentes de usuario, incluida la tecnología de asistencia, pueden no ser capaces de identificar los enlaces en el contenido como tales.

### FWCAG19 (fila 135) — Using structural markup in a way that does not represent relationships in the content
- CP: 1.3.1 · Técnica (columna URL): F43 · Plataforma: Any
- Bug Description:
> Using structural markup in a way that does not represent relationships in the content
- Description (EN):
> Describe a failure that occurs when structural markup is used to achieve a presentational effect, but indicates relationships that do not exist in the content. Example: 
>  * A heading used only for visual effect
>  * Using blockquote elements to provide additional indentation
>  * Using the fieldset and legend elements to give a border to text
- Descripción (ES):
> Describe un fallo que ocurre cuando el marcado estructural se utiliza para lograr un efecto de presentación, pero indica relaciones que no existen en el contenido. Ejemplo:  * Un encabezado utilizado solo para efecto visual
>   * Uso de elementos blockquote para proporcionar sangría adicional
>   * Uso de los elementos fieldset y legend para dar un borde al texto

### FWCAG20 (fila 136) — Using th elements, caption elements, or non-empty summary attributes in layout tables
- CP: 1.3.1 · Técnica (columna URL): F46 · Plataforma: Any
- Bug Description:
> Using th elements, caption elements, or non-empty summary attributes in layout tables
- Description (EN):
> When a table used only for layout includes either th elements, a summary attribute, or a caption element. This is a failure because it uses structural (or semantic) markup only for presentation. Although WCAG 2 does not prohibit the use of layout tables, CSS-based layouts are recommended in order to retain the defined semantic meaning of the HTML table elements and to conform to the coding practice of separating presentation from content. 
- Descripción (ES):
> Cuando una tabla utilizada solo para diseño incluye elementos th, un atributo summary o un elemento caption. Esto es un fallo porque utiliza marcado estructural (o semántico) solo para presentación. Aunque WCAG 2 no prohíbe el uso de tablas de diseño, se recomiendan los diseños basados en CSS para conservar el significado semántico definido de los elementos de tabla HTML y para ajustarse a la práctica de codificación de separar la presentación del contenido.

### FWCAG21 (fila 137) — Using the <pre> element to markup tabular information
- CP: 1.3.1 · Técnica (columna URL): F48 · Plataforma: Any
- Bug Description:
> Using the <pre> element to markup tabular information
- Description (EN):
> The pre element preserves only visual formatting. If the pre element is used to markup tabular information, the visually implied logical relationships between the table cells and the headers are lost if the user cannot see the screen or if the visual presentation changes significantly.
- Descripción (ES):
> El elemento pre conserva solo el formato visual. Si el elemento pre se usa para marcar información tabular, las relaciones lógicas implícitas visualmente entre las celdas de la tabla y los encabezados se pierden si el usuario no puede ver la pantalla o si la presentación visual cambia significativamente.

### FWCAG22 (fila 138) — Incorrectly associating table headers and content via the headers and id attributes
- CP: 1.3.1 · Técnica (columna URL): F90 · Plataforma: Any
- Bug Description:
> Incorrectly associating table headers and content via the headers and id attributes
- Description (EN):
> One way for authors to explicitly associate header cells with data cells is by using the id and headers attributes. The failure occurs when the relationship between data cells and corresponding header cells cannot be programmatically determined correctly because the association of id and header attributes is faulty. This can happen, for example, when copying code within tables and forgetting to update the code.
- Descripción (ES):
> Una forma en que los autores pueden asociar explícitamente las celdas de encabezado con las celdas de datos es mediante el uso de los atributos id y headers. El fallo ocurre cuando la relación entre las celdas de datos y las celdas de encabezado correspondientes no se puede determinar correctamente de forma programática debido a que la asociación de los atributos id y headers es defectuosa. Esto puede suceder, por ejemplo, al copiar código dentro de tablas y olvidarse de actualizar el código.

### FWCAG23 (fila 139) — Not correctly marking up table headers
- CP: 1.3.1 · Técnica (columna URL): F91 · Plataforma: Any
- Bug Description:
> Not correctly marking up table headers
- Description (EN):
> This failure occurs when data tables do not use header elements (th) or other appropriate table mark-up (the scope attribute, headers and id or the ARIA columnheader and rowheader) roles to make the headers programmatically determinable from within table content.
- Descripción (ES):
> Este fallo ocurre cuando las tablas de datos no utilizan elementos de encabezado (th) u otro marcado de tabla apropiado (el atributo scope, headers e id o los roles ARIA columnheader y rowheader) para que los encabezados puedan determinarse programáticamente dentro del contenido de la tabla.

### FWCAG24 (fila 140) — Use of role presentation on content which conveys semantic information
- CP: 1.3.1 · Técnica (columna URL): F92 · Plataforma: Any
- Bug Description:
> Use of role presentation on content which conveys semantic information
- Description (EN):
> Its a failure when the role of presentation is applied to an element whose purpose is to convey information or relationships in the content. Elements such as table can convey information about the content contained in them via their semantic markup. Use of role="presentation" for content which should convey semantic information may prevent the user from understanding that content.
- Descripción (ES):
> Es un fallo cuando el rol de presentación se aplica a un elemento cuyo propósito es transmitir información o relaciones en el contenido. Elementos como las tablas pueden transmitir información sobre el contenido que contienen a través de su marcado semántico. El uso de role="presentation" para contenido que debería transmitir información semántica puede impedir que el usuario comprenda ese contenido.

### FWCAG25 (fila 141) — A control with visible label text but no accessible name
- CP: 1.3.1, 2.5.3, 4.1.2 · Técnica (columna URL): F111 · Plataforma: Any
- Bug Description:
> A control with visible label text but no accessible name
- Description (EN):
> The objective of this Failure is to describe situations where speech input users cannot reliably speak the name of a control because although it has a visible label, it lacks an accessible name.
> When speech input users interact with a web page, they usually speak a command followed by the reference to some visible label (like the text in a button or a link, or the text labelling some input). If the control lacks an accessible name, speech users won't be able to activate the control using its visible label.
- Descripción (ES):
> El objetivo de este fallo es describir situaciones en las que los usuarios de entrada de voz no pueden decir con fiabilidad el nombre de un control porque, aunque tiene una etiqueta visible, carece de un nombre accesible. Cuando los usuarios de entrada de voz interactúan con una página web, suelen decir un comando seguido de la referencia a alguna etiqueta visible (como el texto de un botón o un enlace, o el texto que etiqueta alguna entrada). Si el control carece de un nombre accesible, los usuarios de voz no podrán activar el control utilizando su etiqueta visible.


---

## 1.3.2

### FWCAG26 (fila 142) — Using white space characters to control spacing within a word
- CP: 1.3.2 · Técnica (columna URL): F32 · Plataforma: Any
- Bug Description:
> Using white space characters to control spacing within a word
- Description (EN):
> When blank characters are inserted to control letter spacing within a word, they may change the interpretation of the word or cause it not to be programmatically recognized as a single word.
- Descripción (ES):
> Cuando se insertan caracteres en blanco para controlar el espaciado entre letras dentro de una palabra, pueden cambiar la interpretación de la palabra o hacer que no se reconozca programáticamente como una sola palabra.

### FWCAG27 (fila 143) — Using an HTML layout table that does not make sense when linearized
- CP: 1.3.2 · Técnica (columna URL): F49 · Plataforma: Any
- Bug Description:
> Using an HTML layout table that does not make sense when linearized
- Description (EN):
> This failure occurs when a meaningful sequence of content conveyed through presentation is lost because HTML tables used to control the visual placement of the content do not “linearize" correctly. Tables present content in two visual dimensions, horizontal and vertical. However, screen readers present this two-dimensional content in linear order of the content in the source, beginning with the first cell in the first row and ending with the last cell in the last row. 
- Descripción (ES):
> Esta falla ocurre cuando se pierde una secuencia significativa de contenido transmitida a través de la presentación porque las tablas HTML utilizadas para controlar la ubicación visual del contenido no se "linealizan" correctamente. Las tablas presentan el contenido en dos dimensiones visuales, horizontal y vertical. Sin embargo, los lectores de pantalla presentan este contenido bidimensional en orden lineal del contenido en la fuente, comenzando con la primera celda de la primera fila y terminando con la última celda de la última fila.

### FWCAG28 (fila 144) — Changing the meaning of content by positioning information with CSS
- CP: 1.3.2 · Técnica (columna URL): F1 · Plataforma: Any
- Bug Description:
> Changing the meaning of content by positioning information with CSS
- Description (EN):
> This describes the failure condition that results when CSS, rather than structural markup, is used to modify the visual layout of the content, and the modified layout changes the meaning of the content. Using the positioning properties of CSS, content may be displayed at any position on the user's viewport. The order in which items appear on a screen may be different than the order they are found in the DOM. 
- Descripción (ES):
> Esto describe la condición de fallo que resulta cuando se utiliza CSS, en lugar de marcado estructural, para modificar la disposición visual del contenido, y la disposición modificada cambia el significado del contenido. Usando las propiedades de posicionamiento de CSS, el contenido puede mostrarse en cualquier posición de la ventana gráfica del usuario. El orden en el que aparecen los elementos en una pantalla puede ser diferente al orden en el que se encuentran en el DOM.


---

## 1.3.3

### FWCAG29 (fila 145) — Identifying content only by its shape or location on the page o screen
- CP: 1.3.3 · Técnica (columna URL): F14 · Plataforma: Any
- Bug Description:
> Identifying content only by its shape or location on the page o screen
- Description (EN):
> When only visual identification or location is used, users with visual disabilities may find it difficult to locate content since they cannot see the screen or may perceive only a small portion of the screen at one time. Example:  "To go to next page, press the button to the right. To go back to previous page, press the button to the left."
- Descripción (ES):
> Cuando solo se utiliza la identificación visual o la ubicación, a los usuarios con discapacidades visuales les puede resultar difícil localizar el contenido ya que no pueden ver la pantalla o pueden percibir solo una pequeña porción de la pantalla a la vez. Ejemplo: "Para ir a la página siguiente, presione el botón de la derecha. Para volver a la página anterior, presione el botón de la izquierda."

### FWCAG30 (fila 146) — Using a graphical symbol alone to convey information
- CP: 1.3.3 · Técnica (columna URL): F26 · Plataforma: Any
- Bug Description:
> Using a graphical symbol alone to convey information
- Description (EN):
> Assistive technology users may have difficulty determining the meaning of the graphical symbol. A graphical symbol may be an image, an image of text or a pictorial or decorative character symbol (glyph) which imparts information nonverbally.
- Descripción (ES):
> Los usuarios de tecnología de asistencia pueden tener dificultades para determinar el significado del símbolo gráfico. Un símbolo gráfico puede ser una imagen, una imagen de texto o un símbolo de carácter pictórico o decorativo (glifo) que transmite información de forma no verbal.


---

## 1.3.4

### FWCAG31 (fila 147) — Locking the orientation to landscape or portrait view
- CP: 1.3.4 · Técnica (columna URL): F97 · Plataforma: Any
- Bug Description:
> Locking the orientation to landscape or portrait view
- Description (EN):
> Restricting the view of content to a single orientation is a failure to allow content to be viewed in multiple orientations. When content is presented with a restriction to a specific orientation, users must orient their devices to view the content in the orientation that the author imposed
- Descripción (ES):
> Restringir la vista del contenido a una sola orientación es una falla al permitir que el contenido se vea en múltiples orientaciones. Cuando el contenido se presenta con una restricción a una orientación específica, los usuarios deben orientar sus dispositivos para ver el contenido en la orientación que el autor impuso.

### FWCAG32 (fila 148) — Showing a message asking to reorient device
- CP: 1.3.4 · Técnica (columna URL): F100 · Plataforma: Any
- Bug Description:
> Showing a message asking to reorient device
- Description (EN):
> This describes the failure condition that results when an author, having detected a device orientation that is considered undesirable, displays a message telling the user to reorient the device -- instead of the author reorienting all the content.
>
>
- Descripción (ES):
> Esto describe la condición de fallo que resulta cuando un autor, al detectar una orientación del dispositivo que se considera indeseable, muestra un mensaje pidiéndole al usuario que reoriente el dispositivo, en lugar de que el autor reoriente todo el contenido.


---

## 1.3.5

### FWCAG33 (fila 149) — Incorrect autocomplete attribute values
- CP: 1.3.5 · Técnica (columna URL): F107 · Plataforma: HTML
- Bug Description:
> Incorrect autocomplete attribute values
- Description (EN):
> Form inputs do not have the correct autocomplete attribute values for inputs that request information about the user of the form.
- Descripción (ES):
> Los campos de formulario no tienen los valores de atributo autocomplete correctos para las entradas que solicitan información sobre el usuario del formulario.
- Referencias:
  - https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag21aa/1.3.5/autocomplete


---

## 1.4.1

### FWCAG34 (fila 150) — Creating links that are not visually evident without color vision
- CP: 1.4.1 · Técnica (columna URL): F73 · Plataforma: Any
- Bug Description:
> Creating links that are not visually evident without color vision
- Description (EN):
> Avoid situations in which people who cannot perceive color differences cannot identify links (when people with color vision can identify links). Link underlines or some other non-color visual distinction are required (when the links are discernible to those with color vision).
- Descripción (ES):
> Evitar situaciones en las que las personas que no pueden percibir diferencias de color no puedan identificar enlaces (cuando las personas con visión de color sí pueden identificar enlaces). Se requiere subrayado del enlace u otra distinción visual no basada en el color (cuando los enlaces son discernibles para aquellos con visión de color).

### FWCAG35 (fila 151) — Identifying required or error fields using color differences only
- CP: 1.4.1 · Técnica (columna URL): F81 · Plataforma: Any
- Bug Description:
> Identifying required or error fields using color differences only
- Description (EN):
> Occurs when a required field or an error field is marked with color differences only, without an alternate way to identify the required field or error field. 
- Descripción (ES):
> Ocurre cuando un campo obligatorio o un campo con error se marca únicamente con diferencias de color, sin una forma alternativa de identificar el campo obligatorio o el campo con error.


---

## 1.4.2

### FWCAG36 (fila 152) — Playing a sound longer than 3 seconds where there is no mechanism to turn it off
- CP: 1.4.2 · Técnica (columna URL): F23 · Plataforma: Any
- Bug Description:
> Playing a sound longer than 3 seconds where there is no mechanism to turn it off
- Description (EN):
> When sound does not turn off automatically within 3 seconds and there is no way to turn the sound off, independently from the overall system volume level. Example: A site that plays continuous background music
- Descripción (ES):
> Cuando el sonido no se apaga automáticamente en 3 segundos y no hay forma de apagar el sonido, independientemente del nivel general de volumen del sistema. Ejemplo: Un sitio que reproduce música de fondo continua

### FWCAG37 (fila 153) — Absence of a way to pause or stop an HTML5 media element that autoplays
- CP: 1.4.2 · Técnica (columna URL): F93 · Plataforma: HTML
- Bug Description:
> Absence of a way to pause or stop an HTML5 media element that autoplays
- Description (EN):
> When an audio or video element with an audio track contains the autoplay attribute and does not contain the muted attribute, and no controls or commands have been provided to pause or stop the media resource. If the media element is shorter than 3 seconds, the failure does not occur. If the user agent provides user preferences to override autoplay behavior, the failure does not occur.
- Descripción (ES):
> Cuando un elemento de audio o video con una pista de audio contiene el atributo autoplay y no contiene el atributo muted, y no se han proporcionado controles o comandos para pausar o detener el recurso multimedia. Si el elemento multimedia es más corto de 3 segundos, el fallo no ocurre. Si el agente de usuario proporciona preferencias de usuario para anular el comportamiento de reproducción automática, el fallo no ocurre.


---

## 1.4.3

### FWCAG38 (fila 154) — Specifying foreground colors without specifying background colors or vice versa
- CP: 1.4.3, 1.4.6, 1.4.8 · Técnica (columna URL): F24 · Plataforma: Any
- Bug Description:
> Specifying foreground colors without specifying background colors or vice versa
- Description (EN):
> Users with vision loss or cognitive, language and learning challenges often prefer specific foreground and background color combinations. In some cases, individuals with low vision will find it much easier to see a web page that has white text on a black background, and they may have set their user agent to present this contrast. 
- Descripción (ES):
> Los usuarios con discapacidad visual o con dificultades cognitivas, del lenguaje o del aprendizaje suelen preferir combinaciones específicas de colores de primer plano y de fondo. En algunos casos, a las personas con baja visión les resulta mucho más fácil ver una página web con texto blanco sobre fondo negro, y es posible que hayan configurado su navegador para que muestre este contraste.

### FWCAG39 (fila 155) — Using background images that do not provide sufficient contrast with foreground text (or images of text)
- CP: 1.4.3, 1.4.6 · Técnica (columna URL): F83 · Plataforma: Any
- Bug Description:
> Using background images that do not provide sufficient contrast with foreground text (or images of text)
- Description (EN):
> When people with low vision are not able to read text that is displayed over a background image.
- Descripción (ES):
> Cuando las personas con baja visión no pueden leer el texto que se muestra sobre una imagen de fondo.


---

## 1.4.4

### FWCAG40 (fila 156) — When resizing visually rendered text up to 200 percent causes the text, image or controls to be clipped, truncated or obscured
- CP: 1.4.4 · Técnica (columna URL): F69 · Plataforma: HTML
- Bug Description:
> When resizing visually rendered text up to 200 percent causes the text, image or controls to be clipped, truncated or obscured
- Description (EN):
> Occurs when changing the size of text causes text to be clipped, truncated, or obscured, so that it is no longer available to the user. 
- Descripción (ES):
> Ocurre cuando el cambio de tamaño del texto provoca que este se recorte, trunque u oculte, de modo que ya no está disponible para el usuario.

### FWCAG41 (fila 157) — When text-based form controls do not resize when visually rendered text is resized up to 200%
- CP: 1.4.4 · Técnica (columna URL): F80 · Plataforma: HTML
- Bug Description:
> When text-based form controls do not resize when visually rendered text is resized up to 200%
- Description (EN):
> Occurs when changing the size of text does not cause the text-based form controls to resize accordingly. This means that the user may have difficulty entering text and being able to read what they have entered because the text is not displayed at the text size required by the user.
- Descripción (ES):
> Ocurre cuando cambiar el tamaño del texto no hace que los controles de formulario basados en texto cambien de tamaño en consecuencia. Esto significa que el usuario puede tener dificultades para ingresar texto y poder leer lo que ha ingresado porque el texto no se muestra en el tamaño de texto requerido por el usuario.

### FWCAG42 (fila 158) — Incorrect use of viewport units to resize text
- CP: 1.4.4 · Técnica (columna URL): F94 · Plataforma: Any
- Bug Description:
> Incorrect use of viewport units to resize text
- Description (EN):
> The failure of text to re-scale when viewport units are used on text. As these units are relative to the viewport, it means they cannot be resized by zooming or adjusting text-size.
>
- Descripción (ES):
> El fallo del texto al reescalar cuando se utilizan unidades de viewport en el texto. Dado que estas unidades son relativas al viewport, significa que no se pueden redimensionar al hacer zoom o al ajustar el tamaño del texto.


---

## 1.4.5

### FWCAG43 (fila 159) — The image contains embedded text.
- CP: 1.4.5 · Técnica (columna URL): deque · Plataforma: Any
- Bug Description:
> The image contains embedded text.
- Description (EN):
> If the same visual presentation can be made using text alone, an image must not be used to present that text.
> Note that:
>  Text in <canvas> elements is an image of text.
>  Text drawn with <path> in an <svg> element is an image of text.
>  Text in a .svg image source file is an image of text.
>
- Descripción (ES):
> Si la misma presentación visual se puede lograr usando solo texto, no se debe usar una imagen para presentar ese texto. Tenga en cuenta que: El texto en los elementos <canvas> es una imagen de texto. El texto dibujado con <path> en un elemento <svg> es una imagen de texto. El texto en un archivo de imagen de origen .svg es una imagen de texto.


---

## 1.4.8

### FWCAG44 (fila 160) — Using text that is justified (aligned to both the left and the right margins)
- CP: 1.4.8 · Técnica (columna URL): F88 · Plataforma: Any
- Bug Description:
> Using text that is justified (aligned to both the left and the right margins)
- Description (EN):
> This failure describes situations where this confusing text layout occurs due to blocks of text that are justified (aligned to both the left and the right margins). The spaces between words create "rivers of white" running down the page, which can make the text difficult for some people to read.  The best way to avoid this problem is not to create text layout that is fully justified (aligned to both the left and the right margins).
- Descripción (ES):
> Este fallo describe situaciones en las que este diseño de texto confuso ocurre debido a bloques de texto justificados (alineados a los márgenes izquierdo y derecho). Los espacios entre palabras crean "ríos de blanco" que recorren la página, lo que puede dificultar la lectura del texto para algunas personas. La mejor manera de evitar este problema es no crear un diseño de texto totalmente justificado (alineado a los márgenes izquierdo y derecho).


---

## 1.4.10

### FWCAG45 (fila 161) — Content disappearing and not being available when content has reflowed
- CP: 1.4.10 · Técnica (columna URL): F102 · Plataforma: Any
- Bug Description:
> Content disappearing and not being available when content has reflowed
- Description (EN):
> Occurs when a change of the viewport width to 320px makes content disappear that was available at wider viewport widths.
- Descripción (ES):
> Ocurre cuando un cambio en el ancho de la ventana de visualización a 320px hace que el contenido disponible en anchos de ventana de visualización más amplios desaparezca.


---

## 1.4.11

### FWCAG46 (fila 162) — Styling element outlines and borders in a way that removes or renders non-visible the visual focus indicator
- CP: 1.4.11, 2.4.7, 2.4.13 · Técnica (columna URL): F78 · Plataforma: Any
- Bug Description:
> Styling element outlines and borders in a way that removes or renders non-visible the visual focus indicator
- Description (EN):
> Occurs when the user agent's default visual indication of keyboard focus is turned off or rendered non-visible by other styling on the page without providing an author-supplied visual focus indicator. 
- Descripción (ES):
> Ocurre cuando la indicación visual predeterminada del agente de usuario para el foco del teclado se desactiva o se vuelve invisible debido a otros estilos en la página sin proporcionar un indicador de foco visual suministrado por el autor.


---

## 1.4.12

### FWCAG47 (fila 163) — Clipped or overlapped content when text spacing is adjusted
- CP: 1.4.12 · Técnica (columna URL): F104 · Plataforma: Any
- Bug Description:
> Clipped or overlapped content when text spacing is adjusted
- Description (EN):
> Where part of the content clips and is unreadable when the user overrides the spacing of the text within the boundaries set out in the Text Spacing success criterion. In general, this failure occurs when text is presented in a size-constrained block which does not expand if the size of the content increases. 
- Descripción (ES):
> Donde parte del contenido se recorta y es ilegible cuando el usuario anula el espaciado del texto dentro de los límites establecidos en el criterio de éxito de Espaciado de texto. En general, este fallo ocurre cuando el texto se presenta en un bloque de tamaño restringido que no se expande si el tamaño del contenido aumenta.


---

## 1.4.13

### FWCAG48 (fila 164) — Content shown on hover not being hoverable
- CP: 1.4.13 · Técnica (columna URL): F95 · Plataforma: Any
- Bug Description:
> Content shown on hover not being hoverable
- Description (EN):
> Users find it difficult or impossible to move the pointer over additional content that appears on hover. For users of screen magnification software, the new content is often not fully visible in the current magnified section. In order to perceive it, it is therefore critical for these users to be able to move the pointer away from the trigger and over the additional content, and thereby change the position of the magnified section, without this content disappearing.
- Descripción (ES):
> A los usuarios les resulta difícil o imposible mover el puntero sobre el contenido adicional que aparece al pasar el ratón. Para los usuarios de software de aumento de pantalla, el nuevo contenido a menudo no es completamente visible en la sección magnificada actual. Para poder percibirlo, es fundamental que estos usuarios puedan mover el puntero lejos del activador y sobre el contenido adicional, y así cambiar la posición de la sección magnificada, sin que este contenido desaparezca.

### FWCAG49 (fila 165) — Failure to make content dismissible without moving pointer hover or keyboard focus
- CP: 1.4.13 · Técnica (columna URL): — (vacía en la hoja) · Plataforma: Any
- Bug Description:
> Failure to make content dismissible without moving pointer hover or keyboard focus
- Description (EN): *(vacía en la hoja)*
- Descripción (ES): *(vacía en la hoja)*

### FWCAG50 (fila 166) — Failure to meet by content on hover or focus not remaining visible until dismissed or invalid
- CP: 1.4.13 · Técnica (columna URL): — (vacía en la hoja) · Plataforma: Any
- Bug Description:
> Failure to meet by content on hover or focus not remaining visible until dismissed or invalid
- Description (EN): *(vacía en la hoja)*
- Descripción (ES): *(vacía en la hoja)*


---

## 2.1.1

### FWCAG51 (fila 167) — Using only pointing-device-specific event handlers (including gesture) for a function
- CP: 2.1.1 · Técnica (columna URL): F54 · Plataforma: Any
- Bug Description:
> Using only pointing-device-specific event handlers (including gesture) for a function
- Description (EN):
> When pointing device-specific event handlers are the only mechanism available to invoke a function of the content, users with no vision (who cannot use devices such as mice that require eye-hand coordination) as well as users who must use alternate keyboards or input devices that act as keyboard emulators will be unable to access the function of the content.
>
- Descripción (ES):
> Cuando los controladores de eventos específicos de dispositivos señaladores son el único mecanismo disponible para invocar una función del contenido, los usuarios sin visión (que no pueden usar dispositivos como ratones que requieren coordinación ojo-mano), así como los usuarios que deben usar teclados alternativos o dispositivos de entrada que actúan como emuladores de teclado, no podrán acceder a la función del contenido.

### FWCAG52 (fila 168) — Using script to remove focus when focus is received
- CP: 2.1.1, 2.4.7, 3.2.1, 2.4.13 · Técnica (columna URL): F55 · Plataforma: Any
- Bug Description:
> Using script to remove focus when focus is received
- Description (EN):
> Content that normally receives focus when the content is accessed by keyboard may have this focus removed by scripting.
- Descripción (ES):
> El contenido que normalmente recibe el foco cuando se accede a él mediante teclado puede tener este foco eliminado por *scripting*.


---

## 2.1.2

### FWCAG53 (fila 169) — Combining multiple content formats in a way that traps users inside one format type
- CP: 2.1.2 · Técnica (columna URL): F10 · Plataforma: Any
- Bug Description:
> Combining multiple content formats in a way that traps users inside one format type
- Description (EN):
> When content creates a situation where the user can enter the content using the keyboard, but cannot exit the content using the keyboard.
- Descripción (ES):
> Cuando el contenido crea una situación en la que el usuario puede entrar en el contenido usando el teclado, pero no puede salir del contenido usando el teclado.


---

## 2.1.4

### FWCAG54 (fila 170) — Implementing character key shortcuts that cannot be turned off or remapped
- CP: 2.1.4 · Técnica (columna URL): F99 · Plataforma: Any
- Bug Description:
> Implementing character key shortcuts that cannot be turned off or remapped
- Description (EN):
> Character key shortcuts use a single key such as a letter key (including upper- and lower-case letters), punctuation, number, or symbol characters.
> Content must either not implement single character key shortcuts, or offer settings to either turn off these shortcuts or to map them to keyboard shortcuts that employ an additional modifier key, such Alt or Ctrl.
- Descripción (ES):
> Los atajos de teclado de tecla de carácter utilizan una sola tecla (letra, puntuación, número o símbolo). El contenido no debe implementarlos, o debe ofrecer opciones para desactivarlos o para reasignarlos a atajos que usen una tecla modificadora adicional (como Alt o Ctrl).


---

## 2.2.1

### FWCAG55 (fila 171) — Using meta redirect with a time limit
- CP: 2.2.1, 3.2.5, 2.2.4 · Técnica (columna URL): F40 · Plataforma: Any
- Bug Description:
> Using meta redirect with a time limit
- Description (EN):
> meta http-equiv="refresh" content="{time}; url=..." is often used to automatically redirect users. When this occurs after a time delay, it is an unexpected change of context that may interrupt the user.
> It is acceptable to use the meta element to create a redirect when the time-out is set to zero, since the redirect is instant and will not be perceived as a change of context.
- Descripción (ES):
> meta http-equiv="refresh" content="{time}; url=..." se utiliza a menudo para redirigir a los usuarios automáticamente. Cuando esto ocurre después de un retraso de tiempo, es un cambio de contexto inesperado que puede interrumpir al usuario. Es aceptable utilizar el elemento meta para crear una redirección cuando el tiempo de espera se establece en cero, ya que la redirección es instantánea y no se percibirá como un cambio de contexto.

### FWCAG56 (fila 172) — Using meta refresh to reload the page
- CP: 2.2.1, 3.2.5, 2.2.4 · Técnica (columna URL): F41 · Plataforma: Any
- Bug Description:
> Using meta refresh to reload the page
- Description (EN):
> meta http-equiv="refresh" is often used to periodically refresh pages or to redirect users to another page. If the time interval is too short, and there is no way to turn auto-refresh off, people who are blind will not have enough time to make their screen readers read the page before the page refreshes unexpectedly and causes the screen reader to begin reading at the top.
- Descripción (ES):
> meta http-equiv="refresh" se utiliza a menudo para actualizar periódicamente páginas o para redirigir a los usuarios a otra página. Si el intervalo de tiempo es demasiado corto y no hay forma de desactivar la actualización automática, las personas ciegas no tendrán tiempo suficiente para que sus lectores de pantalla lean la página antes de que esta se actualice inesperadamente y haga que el lector de pantalla comience a leer desde el principio.

### FWCAG57 (fila 173) — Using server-side techniques to automatically redirect pages after a time-out
- CP: 2.2.1 · Técnica (columna URL): F58 · Plataforma: Any
- Bug Description:
> Using server-side techniques to automatically redirect pages after a time-out
- Description (EN):
> Server-side scripting languages allow developers to set the non-standard HTTP header "Refresh" with a time-out (in seconds) and a URI to which the browser is redirected after the specified time-out. If the time interval is too short, people who are blind will not have enough time to make their screen readers read the page before the page refreshes unexpectedly and causes the screen reader to begin reading at the top. 
- Descripción (ES):
> Los lenguajes de scripting del lado del servidor permiten a los desarrolladores establecer el encabezado HTTP no estándar "Refresh" con un tiempo de espera (en segundos) y un URI al que el navegador es redirigido después del tiempo de espera especificado. Si el intervalo de tiempo es demasiado corto, las personas ciegas no tendrán tiempo suficiente para que sus lectores de pantalla lean la página antes de que esta se actualice inesperadamente y haga que el lector de pantalla comience a leer desde el principio.


---

## 2.2.2

### FWCAG58 (fila 174) — Including scrolling content where movement is not essential to the activity without also including a mechanism to pause and restart the content
- CP: 2.2.2 · Técnica (columna URL): F16 · Plataforma: Any
- Bug Description:
> Including scrolling content where movement is not essential to the activity without also including a mechanism to pause and restart the content
- Description (EN):
> There is moving or scrolling content that cannot be paused and resumed by users, for example: A page has a scrolling news ticker without a mechanism to pause it. 
- Descripción (ES):
> Hay contenido en movimiento o de desplazamiento que no puede ser pausado y reanudado por los usuarios, por ejemplo: Una página tiene un teletipo de noticias en desplazamiento sin un mecanismo para pausarlo.

### FWCAG59 (fila 175) — Using blinking content that lasts for more than five seconds without a mechanism to stop it
- CP: 2.2.2 · Técnica (columna URL): F112 · Plataforma: Any
- Bug Description:
> Using blinking content that lasts for more than five seconds without a mechanism to stop it
- Description (EN):
> Blinking content can be distracting and overwhelming for users, for example people with cognitive disabilities such as attention disorders. Content that automatically starts to blink or "flash", for five seconds or more, is presented in parallel with other content, and does not have a method to stop the blinking
- Descripción (ES):
> El contenido intermitente puede ser una distracción y abrumador para los usuarios, por ejemplo, personas con discapacidades cognitivas como trastornos de atención. El contenido que automáticamente comienza a parpadear o "flashear", durante cinco segundos o más, se presenta en paralelo con otro contenido y no tiene un método para detener el parpadeo

### FWCAG60 (fila 176) — A script that causes a blink effect without a mechanism to stop the blinking at 5 seconds or less
- CP: 2.2.2 · Técnica (columna URL): F50 · Plataforma: Any
- Bug Description:
> A script that causes a blink effect without a mechanism to stop the blinking at 5 seconds or less
- Description (EN):
> Scripts can be used to blink content by toggling the content's visibility on and off at regular intervals. It is a failure for the script not to include a mechanism to stop the blinking at 5 seconds or earlier. 
- Descripción (ES):
> Los scripts pueden utilizarse para que el contenido parpadee alternando la visibilidad del contenido a intervalos regulares. Es un fallo que el script no incluya un mecanismo para detener el parpadeo a los 5 segundos o antes.

### FWCAG61 (fila 177) — An object or applet that has blinking content without a mechanism to pause the content that blinks for more than five seconds
- CP: 2.2.2 · Técnica (columna URL): F7 · Plataforma: Any
- Bug Description:
> An object or applet that has blinking content without a mechanism to pause the content that blinks for more than five seconds
- Description (EN):
> When content that is rendered by a plug-in or contained in an applet blinks, there may be no way for the user agent to pause the blinking. If neither the plug-in, applet, nor the content itself provides a mechanism to pause the content, the user may not have sufficient time to read the content between blinks or it may be so distracting that the user will not be able to read other content on the page.
- Descripción (ES):
> Cuando el contenido que es renderizado por un complemento (plug-in) o está contenido en un applet parpadea, puede que no haya forma para que el agente de usuario detenga el parpadeo. Si ni el complemento, el applet, ni el contenido en sí proporcionan un mecanismo para pausar el contenido, es posible que el usuario no tenga tiempo suficiente para leer el contenido entre parpadeos o puede ser tan molesto que el usuario no pueda leer otro contenido en la página.


---

## 2.2.5

### FWCAG62 (fila 178) — Having a session time limit without a mechanism for saving user's input and re-establishing that information upon re-authentication
- CP: 2.2.5 · Técnica (columna URL): F12 · Plataforma: Any
- Bug Description:
> Having a session time limit without a mechanism for saving user's input and re-establishing that information upon re-authentication
- Description (EN):
> When a user's session is expired for security reasons and they need to re-authenticate, failure to restore the user's session state, including all data they previously entered into the form, is considered a failure.
- Descripción (ES):
> Cuando la sesión de un usuario expira por razones de seguridad y necesita volver a autenticarse, la falta de restauración del estado de la sesión del usuario, incluidos todos los datos que ingresó previamente en el formulario, se considera una falla.


---

## 2.4.2

### FWCAG63 (fila 179) — The title of a web page not identifying the contents
- CP: 2.4.2 · Técnica (columna URL): F25 · Plataforma: Any
- Bug Description:
> The title of a web page not identifying the contents
- Description (EN):
> When the web page has a title, but the title does not identify the contents or purpose of the web page.
- Descripción (ES):
> Cuando la página web tiene un título, pero el título no identifica el contenido o el propósito de la página web.


---

## 2.4.3

### FWCAG64 (fila 180) — Using tabindex to create a tab order that does not preserve meaning and operability
- CP: 2.4.3 · Técnica (columna URL): F44 · Plataforma: Any
- Bug Description:
> Using tabindex to create a tab order that does not preserve meaning and operability
- Description (EN):
> Occurs when the tab order does not follow logical relationships and sequences in the content.
- Descripción (ES):
> Ocurre cuando el orden de tabulación no sigue las relaciones y secuencias lógicas en el contenido.

### FWCAG65 (fila 181) — Using dialogs or menus that are not adjacent to their trigger control in the sequential navigation order
- CP: 2.4.3 · Técnica (columna URL): F85 · Plataforma: Any
- Bug Description:
> Using dialogs or menus that are not adjacent to their trigger control in the sequential navigation order
- Description (EN):
> When the user opens the dialog or menu embedded on the page by activating a button or link, their next action will be to interact with the dialog or menu. If focus is not set to the dialog or menu, or a logical focusable descendent of these widgets, and the widget or a focusable descendent is not next in the sequential navigation order, it will be difficult for the keyboard user to operate the dialog or menu.
- Descripción (ES):
> Cuando el usuario abre el diálogo o menú incrustado en la página activando un botón o enlace, su siguiente acción será interactuar con el diálogo o menú. Si el foco no se establece en el diálogo o menú, o en un descendiente enfocable lógico de estos widgets, y el widget o un descendiente enfocable no es el siguiente en el orden de navegación secuencial, será difícil para el usuario de teclado operar el diálogo o menú.


---

## 2.4.4

### FWCAG66 (fila 182) — Providing link context only in content that is not related to the link
- CP: 2.4.4 · Técnica (columna URL): F63 · Plataforma: HTML
- Bug Description:
> Providing link context only in content that is not related to the link
- Description (EN):
> The context needed for understanding the purpose of a link is located in content is not programmatically determined link context. If the context for the link is not provided in one of the following ways:
> -in the same sentence, paragraph, list item, or table cell as the link
> -via a suitable ARIA property such as aria-label or aria-labelledby
> -then the user will not be able to find out where the link is going with any ease. If the user must leave the link to search for the context, the context is not programmatically determined link context and this failure condition occurs.
- Descripción (ES):
> El contexto necesario para entender el propósito de un enlace se encuentra en un contenido que no es un contexto de enlace determinado programáticamente. Si el contexto para el enlace no se proporciona de una de las siguientes maneras: -en la misma oración, párrafo, elemento de lista o celda de tabla que el enlace -a través de una propiedad ARIA adecuada como aria-label o aria-labelledby -entonces el usuario no podrá averiguar a dónde va el enlace con facilidad. Si el usuario debe salir del enlace para buscar el contexto, el contexto no es un contexto de enlace determinado programáticamente y se produce esta condición de fallo.

### FWCAG67 (fila 183) — Not providing an accessible name for an image which is the only content in a link
- CP: 2.4.4, 4.1.2, 2.4.9 · Técnica (columna URL): F89 · Plataforma: Any
- Bug Description:
> Not providing an accessible name for an image which is the only content in a link
- Description (EN):
> When a link contains only non-text content, such as an image, and that link cannot be identified by an accessible name. 
- Descripción (ES):
> Cuando un enlace contiene solo contenido no textual, como una imagen, y ese enlace no puede ser identificado por un nombre accesible.


---

## 2.4.9

### FWCAG68 (fila 184) — Using a non-specific link such as "click here" or "more" without a mechanism to change the link text to specific text.
- CP: 2.4.9 · Técnica (columna URL): F84 · Plataforma: Any
- Bug Description:
> Using a non-specific link such as "click here" or "more" without a mechanism to change the link text to specific text.
- Description (EN):
> Describes a common condition where links such as "click here" or "more" are used as anchor elements where you need to have the surrounding text to understand their purpose and where there isn't any mechanism to make the destination clear by itself, such as a button to expand the link text.
- Descripción (ES):
> Describe una condición común donde enlaces como "haga clic aquí" o "más" se utilizan como elementos de anclaje donde se necesita el texto circundante para comprender su propósito y donde no hay ningún mecanismo para dejar claro el destino por sí mismo, como un botón para expandir el texto del enlace.


---

## 2.4.11

### FWCAG69 (fila 185) — A sticky footer or header completely hiding focused elements
- CP: 2.4.11 · Técnica (columna URL): F110 · Plataforma: Any
- Bug Description:
> A sticky footer or header completely hiding focused elements
- Description (EN):
> Avoid situations in which people using a keyboard interface (e.g. tabbing through links and controls) cannot see where the indicator is due to other authored content. For example: any 'sticky' content that moves with the viewport can potentially obscure other elements on the page, including controls the user may tab to.
- Descripción (ES):
> Evite situaciones en las que las personas que utilizan una interfaz de teclado (por ejemplo, al tabular a través de enlaces y controles) no puedan ver dónde está el indicador debido a otro contenido creado por el autor. Por ejemplo: cualquier contenido 'fijo' (sticky) que se mueva con la ventana gráfica puede oscurecer potencialmente otros elementos en la página, incluidos los controles a los que el usuario puede tabular.


---

## 2.4.12

### FWCAG70 (fila 186) — An interaction that causes content to appear over the component with keyboard focus, visually covering part of the focus indicator. This behavior might be encountered with advertising or promotional material meant to provide more information about a product as the user navigates through a catalogue.
- CP: 2.4.12 · Técnica (columna URL): N/A · Plataforma: Any
- Bug Description:
> An interaction that causes content to appear over the component with keyboard focus, visually covering part of the focus indicator. This behavior might be encountered with advertising or promotional material meant to provide more information about a product as the user navigates through a catalogue.
- Description (EN):
> N/A
- Descripción (ES): *(vacía en la hoja)*

### FWCAG71 (fila 187) — A page has a sticky footer (attached to the bottom of the viewport). When tabbing down the page, a focused item is partially obscured by the footer because content in the viewport scrolls without sufficient scroll padding.
- CP: 2.4.12 · Técnica (columna URL): N/A · Plataforma: Any
- Bug Description:
> A page has a sticky footer (attached to the bottom of the viewport). When tabbing down the page, a focused item is partially obscured by the footer because content in the viewport scrolls without sufficient scroll padding.
- Description (EN):
> N/A
- Descripción (ES): *(vacía en la hoja)*


---

## 2.5.1

### FWCAG72 (fila 188) — Providing functionality via a path-based gesture without simple pointer alternative
- CP: 2.5.1 · Técnica (columna URL): F105 · Plataforma: Any
- Bug Description:
> Providing functionality via a path-based gesture without simple pointer alternative
- Description (EN):
> Describe situations where authors have implemented a function that is operated via a path-based gesture, and no alternative ways of operating this function via simple pointer gestures exist.
- Descripción (ES):
> Describe situaciones en las que los autores han implementado una función que se opera a través de un gesto basado en una trayectoria y no existen formas alternativas de operar esta función mediante gestos de puntero simples.


---

## 2.5.2

### FWCAG73 (fila 189) — Activating a control on the down-event
- CP: 2.5.2 · Técnica (columna URL): F101 · Plataforma: Any
- Bug Description:
> Activating a control on the down-event
- Description (EN):
> Describe situations where:
>  * Controls are set to activate functionality on the down-event of a pointer;
>  * No further mechanism to abort or undo is available;
>  * The up-event does not reverse the outcome of the activation;
> It is not essential for the functionality to execute and complete on the down-event.
- Descripción (ES):
> Describa situaciones en las que:  - Los controles están configurados para activar la funcionalidad en el evento de presión (down-event) de un puntero;
>   - No hay ningún mecanismo adicional disponible para abortar o deshacer;
>   - El evento de liberación (up-event) no revierte el resultado de la activación;
>     No es esencial que la funcionalidad se ejecute y complete en el evento de presión.


---

## 2.5.3

### FWCAG74 (fila 190) — Accessible name not containing the visible label text
- CP: 2.5.3 · Técnica (columna URL): F96 · Plataforma: Any
- Bug Description:
> Accessible name not containing the visible label text
- Description (EN):
> Describe situations where speech input users cannot reliably speak the name of a control because it differs from the visible label.
> When speech input users interact with a web page, they usually speak a command followed by the reference to some visible label (like the text in a button or a link, or the text labelling some input). If the visible label does not match the accessible name of the control, speech users may be unable to directly activate that control.
- Descripción (ES):
> Describe situaciones en las que los usuarios de entrada de voz no pueden decir de forma fiable el nombre de un control porque este difiere de la etiqueta visible. Cuando los usuarios de entrada de voz interactúan con una página web, suelen decir un comando seguido de la referencia a alguna etiqueta visible (como el texto de un botón o un enlace, o el texto que etiqueta alguna entrada). Si la etiqueta visible no coincide con el nombre accesible del control, es posible que los usuarios de voz no puedan activar directamente ese control.


---

## 2.5.4

### FWCAG75 (fila 191) — Inability to deactivate motion actuation
- CP: 2.5.4 · Técnica (columna URL): F106 · Plataforma: Any
- Bug Description:
> Inability to deactivate motion actuation
- Description (EN):
> Content using technologies that can support the detection of device or user motion such as shaking or tilting and use these motions as a means of input. Results when motion actuation can not be deactivated.
- Descripción (ES):
> Contenido que utiliza tecnologías que pueden admitir la detección de movimiento del dispositivo o del usuario, como agitar o inclinar, y utiliza estos movimientos como medio de entrada. Se produce cuando la activación por movimiento no se puede desactivar.


---

## 2.5.6

### FWCAG76 (fila 192) — Interactions being limited to touch-only on touchscreen devices
- CP: 2.5.6 · Técnica (columna URL): F98 · Plataforma: Any
- Bug Description:
> Interactions being limited to touch-only on touchscreen devices
- Description (EN):
> Describe situations where users on devices that have a touchscreen are unable to use other input modalities available to them (such as an additional/external mouse or keyboard).
- Descripción (ES):
> Describe situaciones en las que los usuarios de dispositivos que tienen pantalla táctil no pueden utilizar otras modalidades de entrada disponibles para ellos (como un ratón o teclado adicional o externo).


---

## 2.5.7

### FWCAG77 (fila 193) — Not providing a single pointer method that does not require a dragging movement
- CP: 2.5.7 · Técnica (columna URL): F108 · Plataforma: Any
- Bug Description:
> Not providing a single pointer method that does not require a dragging movement
- Description (EN):
> Avoid situations in which people with motor impairments who cannot operate content because the only way to actuate a function is by dragging a target element from its initial position to some other position. The failure occurs when there is no alternative single pointer input available to actuate the function.
- Descripción (ES):
> Evite situaciones en las que las personas con discapacidades motoras no puedan operar el contenido porque la única forma de activar una función es arrastrando un elemento de destino desde su posición inicial a otra posición. El fallo ocurre cuando no hay una entrada de puntero único alternativa disponible para activar la función.


---

## 3.2.2

### FWCAG78 (fila 194) — Automatically submitting a form and presenting new content without prior warning when the last field in the form is given a value
- CP: 3.2.2 · Técnica (columna URL): F36 · Plataforma: HTML
- Bug Description:
> Automatically submitting a form and presenting new content without prior warning when the last field in the form is given a value
- Description (EN):
> Forms are frequently designed so that they submit automatically when the user has filled in all the fields, or when focus leaves the last field.  It is better to rely on the standard form behavior of the submit button and enter key.
- Descripción (ES):
> Los formularios se diseñan con frecuencia de modo que se envían automáticamente cuando el usuario ha completado todos los campos, o cuando el foco abandona el último campo. Es mejor confiar en el comportamiento estándar del formulario del botón de envío y la tecla entrar.

### FWCAG79 (fila 195) — Launching a new window without prior warning when the selection of a radio button, check box or select list is changed
- CP: 3.2.2 · Técnica (columna URL): F37 · Plataforma: HTML
- Bug Description:
> Launching a new window without prior warning when the selection of a radio button, check box or select list is changed
- Description (EN):
> Occurs when changing the selection of a radio button, a check box or an item in a select list causes a new window to open. It is possible to use scripting to create an input element that causes a change of context (submit the form, open a new page, a new window) when the element is selected.
- Descripción (ES):
> Ocurre cuando el cambio en la selección de un botón de opción, una casilla de verificación o un elemento de una lista de selección provoca la apertura de una nueva ventana. Es posible utilizar scripts para crear un elemento de entrada que provoque un cambio de contexto (enviar el formulario, abrir una página nueva, una ventana nueva) cuando se selecciona el elemento.


---

## 3.2.3

### FWCAG80 (fila 196) — Presenting navigation links in a different relative order on different pages
- CP: 3.2.3 · Técnica (columna URL): F66 · Plataforma: Any
- Bug Description:
> Presenting navigation links in a different relative order on different pages
- Description (EN):
> describes a failure condition for all techniques involving navigation mechanisms that are repeated on multiple web pages within a set of web pages. If the mechanism presents the order of links in a different order on two or more pages, then the failure is triggered.
- Descripción (ES):
> Describe una condición de fallo para todas las técnicas que involucran mecanismos de navegación que se repiten en múltiples páginas web dentro de un conjunto de páginas web. Si el mecanismo presenta los enlaces en un orden diferente en dos o más páginas, entonces se activa el fallo.


---

## 3.2.4

### FWCAG81 (fila 197) — Using two different labels for the same function on different web pages within a set of web pages
- CP: 3.2.4 · Técnica (columna URL): F31 · Plataforma: Any
- Bug Description:
> Using two different labels for the same function on different web pages within a set of web pages
- Description (EN):
> Components that have the same function in different web pages are more easily recognized if they are labeled consistently. If the naming is not consistent, some users may get confused.
- Descripción (ES):
> Los componentes que tienen la misma función en diferentes páginas web se reconocen más fácilmente si se etiquetan de manera consistente. Si el nombre no es consistente, algunos usuarios pueden confundirse.


---

## 3.2.5

### FWCAG82 (fila 198) — Launching a new window when a user enters text into an input field
- CP: 3.2.5 · Técnica (columna URL): F60 · Plataforma: Any
- Bug Description:
> Launching a new window when a user enters text into an input field
- Description (EN):
> Describes a failure that occurs when a new window is created in response to a user filling in a text field for other than error reporting.
- Descripción (ES):
> Describe un fallo que ocurre cuando se crea una nueva ventana en respuesta a que un usuario rellene un campo de texto para fines distintos a la notificación de errores.

### FWCAG83 (fila 199) — Complete change of main content through an automatic update that the user cannot disable from within the content
- CP: 3.2.5 · Técnica (columna URL): F61 · Plataforma: Any
- Bug Description:
> Complete change of main content through an automatic update that the user cannot disable from within the content
- Description (EN):
> Occurs when the content in the main viewport is automatically updated, and there is no option for a user to disable this behavior.
- Descripción (ES):
> Ocurre cuando el contenido en la ventana gráfica principal se actualiza automáticamente y no hay ninguna opción para que el usuario desactive este comportamiento.

### FWCAG84 (fila 200) — Changing the context when the user removes focus from a form element
- CP: 3.2.5 · Técnica (columna URL): F9 · Plataforma: Any
- Bug Description:
> Changing the context when the user removes focus from a form element
- Description (EN):
> Occurs when removing focus from a form element, such as by moving to the next element, causes a change of context.
- Descripción (ES):
> Ocurre cuando al quitar el foco de un elemento de formulario, como al pasar al siguiente elemento, se produce un cambio de contexto.

### FWCAG85 (fila 201) — Opening windows that are not requested by the user
- CP: 3.2.5 · Técnica (columna URL): F22 · Plataforma: Any
- Bug Description:
> Opening windows that are not requested by the user
- Description (EN):
> Failure due to opening new windows when the user does not expect them. New windows take the focus away from what the user is reading or doing. This is fine when the user has interacted with a piece of User Interface and expects to get a new window, such as an options dialogue. The failure comes when pop-ups appear unexpectedly.
- Descripción (ES):
> Fallo debido a la apertura de nuevas ventanas cuando el usuario no las espera. Las nuevas ventanas quitan el foco de lo que el usuario está leyendo o haciendo. Esto es aceptable cuando el usuario ha interactuado con una parte de la interfaz de usuario y espera obtener una nueva ventana, como un diálogo de opciones. El fallo se produce cuando las ventanas emergentes aparecen de forma inesperada.

### FWCAG86 (fila 202) — Opening a new window as soon as a new page is loaded
- CP: 3.2.5 · Técnica (columna URL): F52 · Plataforma: Any
- Bug Description:
> Opening a new window as soon as a new page is loaded
- Description (EN):
> Some websites open a new window when a page is loaded, to advertise a product or service. The objective of this technique is to ensure that pages do not disorient users by opening up one or more new windows that automatically attain focus as soon as a page is loaded.
>
- Descripción (ES):
> Algunos sitios web abren una nueva ventana cuando se carga una página para anunciar un producto o servicio. El objetivo de esta técnica es asegurar que las páginas no desorienten a los usuarios al abrir una o más ventanas nuevas que obtienen automáticamente el foco tan pronto como se carga la página.


---

## 3.3.2

### FWCAG87 (fila 203) — Visually formatting a set of phone number fields but not including a text label
- CP: 3.3.2 · Técnica (columna URL): F82 · Plataforma: Any
- Bug Description:
> Visually formatting a set of phone number fields but not including a text label
- Description (EN):
> Ensures that people with visual or cognitive disabilities will recognize phone number fields and understand what information to provide to fill in the fields.
- Descripción (ES):
> Garantiza que las personas con discapacidades visuales o cognitivas reconozcan los campos de número de teléfono y comprendan qué información proporcionar para completar los campos.


---

## 3.3.8

### FWCAG88 (fila 204) — Preventing password or code re-entry in the same format
- CP: 3.3.8, 3.3.9 · Técnica (columna URL): F109 · Plataforma: Any
- Bug Description:
> Preventing password or code re-entry in the same format
- Description (EN):
> If a user is required to enter individual characters across multiple fields in a way that prevents pasting the password in a single action, it prevents use of a password manager or pasting from local copy of the password. This means users cannot avoid transcription, resulting in a cognitive function test. This applies irrespective of whether users are required to enter all characters in the string, or just a subset.
- Descripción (ES):
> Si se requiere que un usuario introduzca caracteres individuales en varios campos de una manera que impida pegar la contraseña en una sola acción, se impide el uso de un gestor de contraseñas o el pegado desde una copia local de la contraseña. Esto significa que los usuarios no pueden evitar la transcripción, lo que da como resultado una prueba de función cognitiva. Esto se aplica independientemente de si los usuarios deben introducir todos los caracteres de la cadena o solo un subconjunto.


---

## 4.1.2

### FWCAG89 (fila 205) — Using script to make div or span a user interface control in HTML without providing a role for the control
- CP: 4.1.2 · Técnica (columna URL): F59 · Plataforma: Any
- Bug Description:
> Using script to make div or span a user interface control in HTML without providing a role for the control
- Description (EN):
> Demonstrates how using generic HTML elements to create user interface controls can make the controls inaccessible to assistive technology. Generic elements such as div and span do not have any predefined roles.
- Descripción (ES):
> Demuestra cómo el uso de elementos HTML genéricos para crear controles de interfaz de usuario puede hacer que los controles sean inaccesibles para la tecnología de asistencia. Los elementos genéricos como div y span no tienen roles predefinidos.

### FWCAG90 (fila 206) — Implementing custom controls that do not use an accessibility API for the technology, or do so incompletely
- CP: 4.1.2 · Técnica (columna URL): F15 · Plataforma: Any
- Bug Description:
> Implementing custom controls that do not use an accessibility API for the technology, or do so incompletely
- Description (EN):
> When custom controls are created, it is up to the control's author to ensure that the control is correctly exposed to users via the platform's accessibility API. If this is not done, then assistive technologies will not be able to understand what the control is or how to operate it or may not even know of its existence.
- Descripción (ES):
> Cuando se crean controles personalizados, depende del autor del control asegurar que este se exponga correctamente a los usuarios a través de la API de accesibilidad de la plataforma. Si esto no se hace, las tecnologías de asistencia no podrán entender qué es el control o cómo operarlo, o incluso pueden no saber de su existencia.

### FWCAG91 (fila 207) — A user interface control not having a programmatically determined name
- CP: 4.1.2 · Técnica (columna URL): F68 · Plataforma: Any
- Bug Description:
> A user interface control not having a programmatically determined name
- Description (EN):
> Describes a problem that occurs when a form control does not have a name exposed to assistive technologies. The result is that some users will not be able to identify the purpose of the form control. 
- Descripción (ES):
> Describe un problema que ocurre cuando un control de formulario no tiene un nombre expuesto a las tecnologías de asistencia. El resultado es que algunos usuarios no podrán identificar el propósito del control de formulario.

### FWCAG92 (fila 208) — The focus state of a user interface component not being programmatically determinable or no notification of change of focus state available
- CP: 4.1.2 · Técnica (columna URL): F79 · Plataforma: Any
- Bug Description:
> The focus state of a user interface component not being programmatically determinable or no notification of change of focus state available
- Description (EN):
> Many types of assistive technology rely on tracking the current keyboard focus. Screen readers will move the user's point of regard to the focused user interface component, and screen magnifiers will change the display of the content so that the focused component is visible. If assistive technology is not notified when focus moves to a new component, the user will become confused when they attempt to interact with the wrong component.
- Descripción (ES):
> Muchos tipos de tecnología de asistencia dependen del seguimiento del foco del teclado actual. Los lectores de pantalla moverán el punto de atención del usuario al componente de la interfaz de usuario enfocado, y los magnificadores de pantalla cambiarán la visualización del contenido para que el componente enfocado sea visible. Si la tecnología de asistencia no recibe una notificación cuando el foco se mueve a un nuevo componente, el usuario se confundirá cuando intente interactuar con el componente equivocado.

### FWCAG93 (fila 209) — Not providing names for each part of a multi-part form field, such as a US telephone number
- CP: 4.1.2 · Técnica (columna URL): F86 · Plataforma: Any
- Bug Description:
> Not providing names for each part of a multi-part form field, such as a US telephone number
- Description (EN):
> Where some or all of the parts of multi-part form field do not have names. Often there is a label for the multi-part field, which is either programmatically associated with the first part, or not programmatically associated with any parts. A name does not necessarily have to be visible, but is visible to assistive technologies.
- Descripción (ES):
> Donde algunas o todas las partes de un campo de formulario de varias partes no tienen nombres. A menudo hay una etiqueta para el campo de varias partes, que está asociada programáticamente con la primera parte, o no está asociada programáticamente con ninguna parte. Un nombre no tiene por qué ser visible necesariamente, pero es visible para las tecnologías de asistencia.


---

## 4.1.3

### FWCAG94 (fila 210) — Providing status messages that cannot be programmatically determined through role or properties
- CP: 4.1.3 · Técnica (columna URL): F103 · Plataforma: Any
- Bug Description:
> Providing status messages that cannot be programmatically determined through role or properties
- Description (EN):
> Describe a failure where status messages are used in content but are not communicated to the user due to a lack of appropriate roles or properties.
- Descripción (ES):
> Describe un fallo en el que se utilizan mensajes de estado en el contenido pero no se comunican al usuario debido a la falta de roles o propiedades adecuados.


---

## Total
94 fallos documentados (`FWCAG1`–`FWCAG94`).
