# Checklist técnico exhaustivo (preservado de v9)

Aplicar las comprobaciones relevantes, no inventar resultados. Si un ejemplo contradice WCAG o la política v10, prevalece la política v10. No declarar conformidad por una prueba parcial. Las prescripciones de implementación (p. ej. ARIA) son opciones a validar en contexto.

## 1. Verificación en la página
Antes de juzgar la redacción, comprueba que el issue es real y que está donde dice.

**Cómo**
1. Abre la URL del issue (Chrome, ventana normal o incógnito, sin extensiones que cambien la página).
2. **Sigue los pasos tal como están escritos,** con teclado (Tab, Shift+Tab, Enter, Espacio, flechas, Esc) y con el lector real si está disponible y el issue es de lector de pantalla (tecla G para imágenes, Tab para controles). No uses el ratón salvo que el paso lo diga.
3. Confirma el **resultado actual:** que el comportamiento descrito ocurre.
4. Confirma la **ubicación** de la página y de cada OO: PLP vs PDP, Footer vs Navigation, página correcta, sección y componente.
5. Inspecciona el DOM (DevTools) y comprueba que el **HTML y el CSS** del issue son los reales del elemento.
6. **Mide el contraste** con una herramienta (WebAIM Contrast Checker o equivalente) tomando los colores reales del CSS o del color picker.
7. Confirma que el issue **sigue existiendo** (el sitio puede haber cambiado colores, estructura o textos).

**Checklist**
- [ ] La URL abre y es la página del issue.
- [ ] Los pasos se pueden seguir tal cual y llevan al fallo.
- [ ] El comportamiento descrito se reproduce.
- [ ] Cada OO existe en la ruta que dice (PLP/PDP, Footer/Navigation, sección).
- [ ] El HTML/CSS del issue coincide con el DOM actual.
- [ ] El ratio se reproduce al medirlo.
- [ ] El elemento o el problema siguen en el sitio.

**Si no se puede verificar**
- Sitio bloqueado o caído: comenta "No pude abrir la página (motivo); esta parte queda sin verificar" y revisa solo lo que no depende de ella (ortografía, formato, coherencia interna).
- Estado difícil de alcanzar (filtro, sesión, A/B test): pide en el comentario los pasos o un vídeo.

**Comentarios modelo**
- ✅ `No se reproduce con estos pasos: al navegar solo con Tab, el foco no queda atrapado. El issue solo se ve si haces clic con el ratón antes. Si hace falta el clic, inclúyelo en los pasos; si no, aporta un vídeo navegando solo con teclado.`
- ✅ `No encuentro esta OO en Product listing page. Los controles de Reviews and Q&A están en Product detail page. Verifica la URL y corrige la ruta.`
- ✅ `La sección Reviews and Q&A no se muestra en mi prueba, y en Jira no hay evidencia. Indica los pasos exactos o añade un vídeo.`
- ✅ `El sitio ya no muestra estos colores: el indicador y el fondo son otros, aunque sigue fallando. Actualiza los colores del issue.`
- ✅ `No pude abrir la página (bloqueada para mi acceso), así que no verifiqué la ruta ni el ratio. El resto de la revisión está hecha.`
- ❌ `No se reproduce.` (sin decir con qué pasos, qué se observó y qué se necesita)
- ❌ `Me parece que sí falla.` (sin haberlo abierto)

---

## 2. Revisión técnica
**Antes de cada subsección**, consulta coincidencias pertinentes en la Wiki viva según `references/core/wiki-approaches.md`. Las pautas siguientes son comprobaciones contextuales, no reglas normativas universales.

### 2.1 WCAG y severidad

**Cómo:** compara el problema real con la tabla de `references/core/instructions.md` y comprueba que el CP, el tipo y la severidad son coherentes.

**Checklist**
- [ ] Texto, incluidos asteriscos y textos con opacity → 1.4.3.
- [ ] Iconos, bordes, indicadores de foco y de estado → 1.4.11.
- [ ] Solo color para distinguir → 1.4.1, en un issue aparte del contraste.
- [ ] Imagen no interactiva sin alt o con alt incorrecto → 1.1.1.
- [ ] Estructura no expuesta (headings, listas, tablas, tabs, relaciones) → 1.3.1.
- [ ] Control sin nombre, rol o estado; link que anuncia la URL → 4.1.2.
- [ ] Etiqueta visible no incluida en el nombre accesible → 2.5.3.
- [ ] Propósito de un link poco descriptivo → 2.4.4.
- [ ] Orden de foco ilógico o no se puede avanzar → 2.4.3; foco no visible → 2.4.7.
- [ ] Mensaje de estado no anunciado → 4.1.3.
- [ ] No operable con teclado → 2.1.1 (y, si además falla la semántica, 4.1.2 aparte).
- [ ] Algo que es buena práctica y no un criterio → BP, no un SC.
- [ ] **Severidad:** Critical solo si es un blocker real (p. ej. el usuario de teclado no puede avanzar al resto del contenido). Si hay algún contexto que lo mitiga (una etiqueta, un autocomplete, un camino alternativo), baja a High o Medium. Un skip link que deja el foco en el body, sin más, es Low.

**Comentarios modelo (reales, anonimizados)**
- ✅ `El asterisco es texto, no un gráfico: el criterio es 1.4.3 (4.5:1), no 1.4.11. Ajusta el CP y el Expected.`
- ✅ `Los enlaces no tienen nombre accesible y anuncian la URL: el criterio es 4.1.2 y la severidad High.`
- ✅ `Si son imágenes no interactivas, aplica 1.1.1, no 4.1.2.`
- ✅ `Falla 1.3.1, no 4.1.2: los encabezados del acordeón no están implementados como headings.`
- ✅ `No es un blocker: hay al menos una etiqueta que sugiere el propósito de los campos y tienen autocomplete. La severidad debería ser High.`
- ✅ `Que la etiqueta visible no esté incluida en el nombre accesible es 2.5.3, no "nombre no descriptivo". Ajusta el CP, el título y la URL de referencia.`
- ❌ `El CP está mal.`

### 2.2 Contraste

**Cómo:** recalcula el ratio con los hex que están en el texto y en la evidencia, no te fíes del número escrito.

Fórmula de WCAG: cada canal sRGB `c = valor/255`; `c' = c/12.92` si `c ≤ 0.03928`, si no `((c+0.055)/1.055)^2.4`. Luminancia `L = 0.2126·R' + 0.7152·G' + 0.0722·B'`. Ratio `= (L_claro + 0.05) / (L_oscuro + 0.05)`.

**Checklist**
- [ ] El ratio recalculado coincide con el escrito (misma precisión, p. ej. 2.96:1).
- [ ] El **umbral** es el correcto: 4.5:1 texto normal, 3:1 texto grande (≥24 px, o ≥18.66 px en negrita) y 3:1 no textual.
- [ ] Texto frente a no texto: no se mide un texto con el umbral de 3:1 por ser "un icono" ni al revés.
- [ ] Los **colores son los reales:**
  - el fondo no se da por blanco sin comprobar el CSS (p. ej. `#fafafa`);
  - con `opacity` o `rgba`, se usa el color resultante visible y se explica;
  - con degradados, se mide en el punto más desfavorable y se dice cuál.
- [ ] Los estados que fallan están todos: activo, inactivo, hover y foco.
- [ ] Si la solución propone un color, el ratio del color propuesto se recalcula y cumple, y es coherente con los colores propuestos en otros issues.
- [ ] Si el color tiene opacity, la solución considera la opacity: cambiar el color pero dejar la opacity puede seguir fallando.

**Comentarios modelo**
- ✅ `El ratio no sale: #FFD24C sobre #EA216A da 2.96:1 según mi cálculo, y en el Actual dice otra cifra. Revisa la cifra o el hex.`
- ✅ `Revisa el CSS: el fondo es background-color: #fafafa, no blanco. Ajusta el issue completo, incluido el SS.`
- ✅ `El hex que sale del CSS es rgba(235, 33, 107, 0.95), y el color que mediste es el resultado de aplicar la transparencia. Explícalo en el Actual y muestra el CSS.`
- ✅ `El Expected no dice cuál es el mínimo. Indica 4.5:1, o 3:1 si es texto grande.`
- ✅ `Este texto tiene aplicada una opacity: si la solución solo cambia el color y se mantiene la opacity, puede seguir fallando. Incluye la opacity en la solución.`
- ✅ `La solución solo cubre los dots inactivos contra el fondo; el dot activo sigue fallando contra el fondo. Cubre los dos casos.`
- ✅ `El verde propuesto no es el mismo que en los otros issues de contraste. Usa el mismo tono (#168376) para mantener la identidad visual.`
- ❌ `El contraste no cumple.`

### 2.3 Nombre accesible, roles y estados
**Checklist**
- [ ] El elemento realmente expone el rol, nombre o estado que dice el issue (compruébalo en el árbol de accesibilidad o con NVDA).
- [ ] Si el issue es de nombre accesible, el Expected y la solución dicen **cuál debería ser el nombre**.
- [ ] La solución es válida: prefiere texto visible o `aria-labelledby` frente a `aria-label` cuando basta; no propone quitar una estructura válida cuando solo hay que completarla.
- [ ] No hay roles o atributos inventados (p. ej. quitar un `tabindex` que no existe).
- [ ] Si un elemento ya tiene un rol correcto, el issue no lo presenta como fallo (p. ej. los tabs anuncian bien su rol; lo que falla es el contenedor con `role="list"` en vez de `tablist`).

**Comentarios modelo**
- ✅ `En el Expected y la solución hay que poner cuál debería ser el nombre accesible. Por ejemplo: The logo link should have the accessible name "…".`
- ✅ `¿Por qué se habla de eliminar tabindex si la imagen no tiene ningún tabindex? Quita esa parte de la solución.`
- ✅ `El issue debe enfocarse en la falta de alternativa textual de la imagen. Que haya role="group" con aria-label no es una violación en este caso.`
- ✅ `Si ya está implementado como grupo, en lugar de eliminar la implementación, usa aria-labelledby que referencie el encabezado de la sección.`
- ✅ `Los tabs sí anuncian bien su rol; lo que falla es que el padre tiene role="list" en vez de role="tablist". Enfoca el título y la descripción en eso.`
- ❌ `La solución no es correcta.`

### 2.4 Headings y estructura
**Checklist**
- [ ] Lo que se llama "heading" realmente es un texto de sección. Un patrón de navegación desplegable no exige headings por categoría.
- [ ] Un valor de dato no se marca como heading (usa `<dl>`/`<dt>`/`<dd>`) y una cita no se marca como heading (usa `<blockquote>`).
- [ ] La jerarquía propuesta no rompe el orden (no proponer un h3 antes de los h2).
- [ ] Listas, tablas y tabs: la solución usa los elementos o roles correctos.

**Comentarios modelo**
- ✅ `Esto no es un acordeón, es un patrón de navegación desplegable: no debería considerarse obligatoria la semántica de heading. Lo que expande la sección es el botón con la flecha, no el heading.`
- ✅ `El texto de la cita está marcado como h3, pero no introduce una sección. Lo apropiado es <blockquote>.`
- ✅ `No hablaría de headings aquí: esos elementos son enlaces.`

### 2.5 Foco
**Checklist**
- [ ] La descripción dice **a dónde va el foco y a dónde debería ir** ("el foco se mueve al cuerpo de la página en lugar de volver al control que abrió el diálogo").
- [ ] Si el foco ya se gestiona correctamente (va al campo de entrada, el contenido se anuncia), no es issue de foco.
- [ ] Un foco que no se ve con el lector de pantalla activo no se reporta como 2.4.7.
- [ ] Un indicador de foco doble o con borde interno y externo se evalúa completo; se mide cada parte contra su fondo.
- [ ] Si se puede salir con Shift+Tab no es trampa de teclado; si no se puede avanzar al resto del contenido, es 2.4.3.
- [ ] En diálogos: abrir (foco dentro), atrapar (si es modal), cerrar (vuelve al control que lo abrió). Si el componente no es realmente modal, no se exige el "trap".
- [ ] La solución usa la URL de referencia del patrón correcto (dialog-modal, focus(), etc.).

**Comentarios modelo**
- ✅ `La descripción debe incluir a dónde se mueve el foco y a dónde debería moverse. Por ejemplo: the focus moves to the body of the page instead of returning to the "Details" control.`
- ✅ `Revisa este issue: en los campos y en las casillas hay un doble foco y el azul sí contrasta contra el blanco. Mide ambos indicadores antes de reportarlo.`
- ✅ `No lo veo como violación: usando el lector de pantalla, que no se vea el indicador de foco no incumple 2.4.7.`
- ✅ `El foco se mueve al campo que permite enviar el mensaje y el texto superior se anuncia al abrirse: creo que es correcto. Valora descartarlo o reportarlo por SR.`

### 2.6 Anuncios del lector de pantalla
**Checklist**
- [ ] El anuncio descrito en el issue coincide con lo que NVDA dice realmente (con las mismas teclas de los pasos).
- [ ] Si el problema solo ocurre con el lector de pantalla y no afecta al usuario, se descarta; si es funcional pero tiene impacto en el SR, es reportable.
- [ ] La solución incluye el **anuncio esperado** ("Connect, heading level 3").
- [ ] El texto debajo de un encabezado que se expande no tiene que anunciarse si se puede navegar con las flechas.
- [ ] Si el estado cambia (cargando, actualizado), la solución usa `aria-live` y la URL de referencia es de `aria-live` (si cita `role=status`, menciona ambas).

**Comentarios modelo**
- ✅ `No se me anuncia la imagen de fondo; veo un role group con tabindex="0" que recibe el foco. El issue debe describirse mejor y la evidencia debe mostrar el anuncio.`
- ✅ `Incluye el anuncio correcto del elemento en la solución, por ejemplo "Learn more, link".`
- ✅ `Se propone aria-live, pero la URL es de role=status. Deja las dos variantes con su enlace, o cambia la referencia a aria-live.`

### 2.7 HTML y CSS
**Checklist**
- [ ] **Hay HTML** del elemento que falla (y CSS si es un issue de contraste o de foco visible).
- [ ] Es del elemento correcto (el diálogo, no el control que lo abre), un solo elemento, formateado (2 espacios) y de ≤40 líneas con `…` si se recorta.
- [ ] Es real, no inventado, y coincide con el DOM actual.
- [ ] El CSS es el que se aplica: no está tachado y las propiedades pertenecen al control (no a su contenedor).
- [ ] El HTML propuesto en una solución se identifica como propuesto, no como captura de lo actual.

**Comentarios modelo**
- ✅ `Falta HTML y CSS del elemento.`
- ✅ `El HTML debería ser del diálogo, no del control "Details": el control no tiene el error.`
- ✅ `Revisa las propiedades CSS: no son del control. El color descrito no es el mismo del CSS; ese color está tachado, no es el indicador de foco que se aplica.`
- ✅ `El outline del código es #0000004D, pero el foco que se muestra al navegar no es el definido en focus-visible. Aclaralo.`

### 2.8 Solución y referencia
**Checklist**
- [ ] La solución sigue el approach aprobado del caso (si existe) y es técnicamente válida, concreta (color con ratio, atributo con valor) y no demasiado general.
- [ ] Cubre todos los estados y fondos que fallan.
- [ ] El enlace de referencia corresponde exactamente a lo propuesto: patrón APG del componente, Understanding del SC que falla o tutorial W3C.
- [ ] La URL es la de la técnica adecuada (p. ej. 1.4.11 para contraste no textual, no G174; tutorial de imágenes informativas para un alt, no H37 ni el de imágenes complejas; Understanding 2.4.4 para propósito del link, no ARIA8; 4.1.2 para nombre de una región, no H88).
- [ ] En la solución de la hoja y en Jira hay la misma propuesta, y la más completa gana.

**Comentarios modelo**
- ✅ `La URL de referencia no es la que mejor aplica. Para este patrón usa el de accordion de APG: https://www.w3.org/WAI/ARIA/apg/patterns/accordion/`
- ✅ `La solución es demasiado general. Propón un color concreto con su ratio, coherente con el de los otros issues.`
- ✅ `La solución en Jira empieza con una condicional y no cubre la parte que queda fuera de ella. Debería ser más exacta.`
- ✅ `Esta solución en la hoja es más completa que la de Jira. Actualiza Jira.`

### 2.9 OO, duplicados y solapes
**Checklist**
- [ ] Cada OO es el **mismo problema con la misma solución** que el issue principal.
- [ ] Las OO que no aplican se mueven al issue correcto o se quitan.
- [ ] No hay OO duplicadas ni dos OO idénticas que solo se diferencian en la parte de la página en que están (si difieren, que lo diga).
- [ ] Si las OO fallan con otros colores, se indican esos colores.
- [ ] No se solapa con otro issue (misma solución en dos issues → uno es OO del otro; dos problemas en un issue → separar).
- [ ] Hay OO que faltan (MOO) en la otra página, el chat, los diálogos: PLP, PDP, Footer, etc.
- [ ] El número de OO coincide en la hoja y en Jira.

**Comentarios modelo**
- ✅ `La OO no va en este issue: revisa de cuál es y agrégala allí.`
- ✅ `Este issue es la misma solución que el 20; puede ser OO de ese. Descartado como issue independiente.`
- ✅ `La primera y la segunda OO son iguales; si son distintas, di en qué parte de la página está cada una.`
- ✅ `Hay 13 OO en la hoja y solo 12 en el ticket. Alinéalas.`
- ✅ `Falta la OO de los enlaces "Shop now" de la PDP.`
- ✅ `Hay dos cosas en este issue: el carrusel no tiene semántica definida, y las diapositivas no tienen nombre accesible. Sepáralos en dos issues.`
- ❌ `Revisa las OO.`

---

## 3. Evidencia vs issue
La evidencia tiene que demostrar **exactamente** lo que dice el issue.

> Revisar la evidencia no es capturarla: el agente no captura ni sustituye evidencia en el triage, y lo que requiere NVDA o vídeo lo hace la persona auditora (`references/core/evidencia-captura.md`). Si no puede comprobar un anuncio con NVDA, lo dice y no afirma que lo verificó.

**Cómo:** abre cada captura o vídeo y compáralo con el título, los pasos, el Actual y el HTML/CSS.

**Checklist**
- [ ] Hay evidencia del issue y de las OO exigidas por la política confirmada (solo main / todas / subconjunto); se verifican las OO igualmente.
- [ ] Muestra el **elemento reportado y el resultado** de lo que se afirma; no es de otro issue (a veces se copia la de otro).
- [ ] **Hex y ratio** de la imagen = los del texto del issue (mismo hex en la captura y en el Actual). Lo ideal es una sola captura con las mediciones sobre ella.
- [ ] El **texto del NVDA Speech Viewer** de la captura = el anuncio que describe el issue.
- [ ] Ventana real de **Chrome en incógnito**, con navegador y **URL visibles**.
- [ ] **Rectángulo rojo** sobre el componente, rectángulo rojo sobre el resultado (ratio de WebAIM o anuncio de NVDA) y **flecha roja** de uno a otro. En foco visible, la consola de DevTools con "Focused element:" y su HTML.
- [ ] Solo se marca lo que se reporta (solo los asteriscos; todos los mensajes de error si el issue es sobre todos; todo el área del carrusel y no solo las miniaturas).
- [ ] Si el comportamiento es dinámico o la captura sale borrosa, hay **vídeo**.
- [ ] El vídeo muestra el momento en que se activa el control y el resultado.
- [ ] Los **pasos** coinciden con lo que se ve en la evidencia (mismas teclas, mismo control).
- [ ] El **nombre del archivo** = el título o la línea de la OO, sin el prefijo `- ` ni el punto final, con su extensión.
- [ ] Si la evidencia está en Jira pero la columna Evidence de la hoja está vacía (o al revés), se comenta.

**Comentarios modelo**
- ✅ `La evidencia no corresponde al issue: la captura es de otro issue. Sustitúyela.`
- ✅ `Hay diferencia entre el hex del dot azul que pones aquí y el que sale en el SS. Usa un solo SS con las ventanas midiendo el color sobre la misma captura.`
- ✅ `Marca todos los mensajes de error en el SS, no solo uno.`
- ✅ `Marca solo los asteriscos en el SS, no todo el formulario.`
- ✅ `En la evidencia, señala todo el área del carrusel: con la imagen actual parece que lo que debe anunciarse como carrusel son los controles de miniaturas.`
- ✅ `Agrega el SS de la OO2.`
- ✅ `La imagen no se ve bien: con zoom se distorsiona. Este problema se demuestra mejor con un vídeo.`
- ✅ `La captura no muestra la URL ni que estés en incógnito. Repítela con la ventana completa de Chrome.`
- ✅ `Los pasos dicen "Down Arrow hasta el grupo", pero la imagen muestra que se navega con Tab hasta el control "Register". Cambia los pasos o la evidencia.`
- ✅ `La evidencia ya está en Jira (tiene una captura), pero la columna Evidence de la hoja sigue vacía. Complétala.`
- ❌ `Falta evidencia.` (sin decir de qué parte: issue u OO, SS o vídeo)

---

## 4. Redacción y ortografía
Todo el texto del issue está en **inglés** (salvo que el proyecto indique otro idioma): revisa con ortografía y gramática del inglés.

### 4.1 Ortografía y gramática
**Checklist**
- [ ] Errores tipográficos y de ortografía ("acount", "sugestion", "ssue", "typ", "Accountsl", "accesible" en vez de "accessible").
- [ ] Artículos, preposiciones y concordancia ("an tab", "it should go the", "fails" por "fail").
- [ ] Oraciones completas: sin sustantivo omitido ("associated with the "Upload file"." → "…with the "Upload file" control.").
- [ ] Sin oraciones unidas con coma, sin dobles espacios ni espacios al principio o al final, y espacio a ambos lados de " - " (no "-The").
- [ ] Mayúsculas: el nombre del campo o control va tal como aparece en la interfaz, y dentro de la frase el nombre genérico del campo va en minúscula; los encabezados de sección coherentes (Why it matters / How to fix it).
- [ ] Terminología WCAG/ARIA correcta: "visible label" (no "visual label"), "heading" (no "header"), "chart" (no "graphic"), "conveyed" (no "transmitted"), "accessible name".
- [ ] Términos consistentes entre título, descripción, pasos, Expected, Actual y solución (el mismo nombre para el mismo control).
- [ ] "Why it matters" con sujeto claro; no empieza con "Ensures that…" sin sujeto.
- [ ] Sin texto en otro idioma ni restos de plantilla (p. ej. "(Put the HTML here)").

**Comentarios modelo**
- ✅ `Typo en la solución: "acount" → "account" (en "Add account control").`
- ✅ `Falta el sustantivo: "…not programmatically associated with the "Upload file"." Debe cerrar con "control".`
- ✅ `Doble espacio en "“MPGS ID” field  is not". Y falta el espacio en "activated -The error message".`
- ✅ `El nombre del campo va en minúscula dentro de la frase.`
- ✅ `Usa "visible label", no "visual label". Es el término de WCAG.`
- ✅ `En el Why it matters, quita "Ensures that…" sin sujeto; empieza con quién se ve afectado.`
- ❌ `Hay errores de ortografía.` (sin decir cuáles ni dónde)

### 4.2 Formato del texto
**Checklist**
- [ ] **Nombres de elementos entre comillas dobles rectas** `"…"` en título, descripción, pasos, Expected, Actual, solución, impacto y OO. Sin comillas simples ni tipográficas. (Dentro de la descripción, las comillas simples no sustituyen a las dobles.)
- [ ] **Título:** formato `Section - Component - Problem`, con espacios alrededor de los guiones, ruta real, sin punto final si el proyecto no lo usa, sin hex ni ratios, con colores en palabras y comillas dobles.
- [ ] **OO en la hoja:** prefijo `- ` y punto final; **en Jira:** numeradas y con punto final.
- [ ] **Colores en palabras en título y OO** (sin hex ni ratios); hex y ratios solo en el cuerpo.
- [ ] Sin el **párrafo genérico final** de WCAG ("WCAG requires a minimum…") ni la explicación del cálculo.
- [ ] Sin menciones de marcas de terceros innecesarias (un logo es excepción de 1.4.3).
- [ ] Sin "todas las páginas" si no está verificado.
- [ ] Pasos: mínimos, sin pasos intermedios innecesarios, con la tecla correcta (G para imágenes, Tab para controles) y con los clics o Shift+Tab declarados si hacen falta.
- [ ] Expected: umbral exacto (4.5:1 / 3:1) y solo cubre este issue.
- [ ] Impacto / Why it matters: completo, específico y general para cubrir las OO; no menciona un control concreto si hay OO.
- [ ] El título describe el fallo concreto, y si las OO difieren, es lo bastante genérico.
- [ ] La descripción no contradice otro issue (si otro dice que el foco no entra al diálogo, esta no puede decir "when focus moves into it").

**Comentarios modelo (reales, anonimizados)**
- ✅ `Falta el punto final en las OO.`
- ✅ `Los nombres de elementos van entre comillas dobles; ahora hay comillas simples en "View Offer".`
- ✅ `En el título hay que poner el color del texto y el del fondo en palabras, sin hex ni ratios.`
- ✅ `Quita el último párrafo: es el genérico de WCAG y resulta innecesario.`
- ✅ `Actualiza el título y las rutas de las ocurrencias: esto es parte del footer. Nota que dice "navigation".`
- ✅ `No describe bien el impacto. Explica que los usuarios de teclado con baja visión no identifican cuándo el control "Sign up" tiene el foco.`
- ✅ `Why it matters está vacío. Complétalo con el impacto de usuario, en general, para que cubra las OO.`
- ✅ `Los pasos incluyen un paso intermedio innecesario. Sustitúyelo por: Navigate to the "X" field in the "X" section. Measure the color contrast of the "X" label against the "X" background.`
- ✅ `Usa "The name of the quote's author" en lugar de "the person quoted".`
- ❌ `Mejora la redacción.`

---
