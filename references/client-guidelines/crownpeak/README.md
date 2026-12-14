# Guía de redacción: Crownpeak

**Fuente:** hoja de Google "Ilumino issues report's requirement" (id `1fi-4_t6DWnTq2xmcvDYtrsg4mLAKnrbVBohL6HeIdiQ`). Se leyeron las 6 pestañas el 3-dic-2026: `Sheet1`, `Bug Writing - Updated`, `Checklist`, `Why it matters`, `Issues as reference for similar approaches` y `Can't/Won't fix`, más los 7 comentarios de la hoja. La persona auditora señaló la pestaña `Bug Writing - Updated` como la guía de redacción vigente.
**Proyectos que la usan:** Titan Mattress usa la columna "Crownspeak" del wiki de approaches; que use *también* estas pautas de redacción está **a confirmar**.
**Idioma de los campos:** inglés (los ejemplos de la fuente están en inglés; las notas internas de la hoja, en español).
**Archivos de esta carpeta:**
- `README.md` — pautas de redacción, campos, checklist y diferencias con el estilo común (este archivo).
- `why-it-matters.md` — catálogo de Why it matters por tipo de issue (literal de la hoja).
- `issues-referencia.md` — issues de referencia con la solución sugerida (literal de la hoja).
- `cant-wont-fix.md` — casos que el desarrollo del cliente declaró que no corregirá.

> Qué es literal y qué es interpretación: las citas entre comillas y los bloques de ejemplo son de la hoja. Todo lo marcado `a confirmar` no está definido por la hoja.

## 1. Campos del issue

### 1.1 Título (responsable: Expert)
Formato: `[Page] - Region/Route/ o Section on the page - Title describing the issue.`
Ejemplos válidos de la hoja (literales):
- `Home - Banner - Close button is not keyboard operable.`
- `Contact us - Button 'Contact' is selected - Heading semantics provided for a non-heading element`
- `Register - Agreement - Checkbox is not announced with visible label` (aquí "Agreement" es una sección que existe en la página donde está el elemento)
- `Register - Agreement - Checkbox grey outline fails contrast on white background`

Notas:
- La región puede ser región, ruta o sección de la página. (La pestaña antigua `Sheet1` la marcaba como "Optional"; la vigente no lo dice.)
- Los ejemplos de la hoja unas veces terminan en punto y otras no. **a confirmar** si el punto final es obligatorio.
- Los colores de los ejemplos van en palabras (`grey`, `white`), no en hex.

### 1.2 Description / Actual result (Expert)
- Incluye el **actual result** y puede describir lo que anuncia el lector de pantalla.
- Sé **específico** sobre lo ocurrido: "en la descripción y en la evidencia está casi todo el reporte". Da los detalles que correspondan; **nunca texto genérico**.
- Se **recomienda** (no es obligatorio, lo aclaró Ye en un comentario de la hoja) escribir el impacto en los usuarios dentro del resultado real, cuando corresponda.
- **No sacar macro issues.**
- Ejemplos literales:
  - `When the 'Read More' button is focused with the Tab key, there is no visible focus outline so the user may not know where they are currently focused in the page`
  - `The interactive elements are coded with fake list elements instead of using the proper HTML radio button element and semantics, which doesn't help screen readers users in their decision making.`
- Versión antigua (`Sheet1`, superada): decía que el actual result podía ser genérico, sin citar literalmente el anuncio del SR.

### 1.3 Evidence (Auditor)
- Evidencias **precisas** que muestren el issue descrito en concreto; preferiblemente captura (SS) **enmarcando solo el elemento afectado**.
- Según el tipo de issue:
  - `Other a11y`, Video, `Zoom`, `Color` y `Color Contrast`: solo SS, a menos que sea muy complicado demostrarlo así. (Un comentario de la hoja matiza que en Zoom, si la afectación es grande o también funcional, el vídeo muestra mejor el problema.)
  - Issues que requieren interacción: vídeo que muestre bien el issue; con SR, mostrando el speech viewer.
  - Issues de "focus is lost" solo de teclado: mostrar también la consola con el elemento que realmente tiene el foco, para no dejar margen a la duda.
- Herramienta de vídeo: una que **no necesite permisos para verse**, por ejemplo ScreenPal. En móvil, la app de ScreenPal (Android/iOS) con la misma cuenta que se use en escritorio. Para grabar audio hay que usar el micrófono; si no, la app probablemente no graba el audio del sistema.
- **Nombre del vídeo:** descriptivo y, preferiblemente, el mismo nombre del issue, para homogeneizar.
- Contraste: la SS se hace con el **WebAIM Contrast Checker** mostrando los colores y el ratio mencionados (versión de `Sheet1`).
- Qué evidencia puede capturar el agente y cuál no (los vídeos ScreenPal y todo lo que lleva NVDA los hace la persona auditora): `references/core/evidencia-captura.md`.
- ⚠️ La hoja contiene las credenciales de la cuenta de ScreenPal. **No están copiadas aquí** y no deben ir a la biblioteca; si hace falta, que la persona auditora las dé en la tarea.

### 1.4 HTML (Auditor)
HTML agregado **debajo de la evidencia**, formateado con el HTML formatter si hace falta (https://formatter.org/html-formatter). Seleccionar **las partes más relevantes** del código. (Regla común de la biblioteca, que se mantiene: el HTML sale de la página real, nunca se inventa.)

### 1.5 CSS (Auditor)
"CSS - Solo lo ponemos para los issues de CC y de 2.4.7 si aplica." Un comentario **abierto** de la hoja (Yennis, 12-dic-2024) pregunta si el CSS de los issues de CC no se va a poner; no tiene respuesta en la hoja. **a confirmar.**

### 1.6 Other Occurrences (Expert)
- Solo se ponen si la solución es **similar** a la del issue original.
- **Enumeradas** y con la **ruta** donde están. Ejemplo literal: `1. Contact us - Button 'Contact' is selected - Dialog close button is not keyboard operable.`
- Antes de añadir una OO, comprueba (literal de la hoja): a) ¿el comportamiento es el mismo que en el reporte principal? b) ¿el SC es el mismo? c) ¿el componente es del mismo tipo? d) ¿la solución es la misma? e) si la respuesta a alguna es "No", puede ser mejor un reporte separado.
- Si hay duda, hablar con el equipo antes de añadirla.
- Sé específico con el elemento y su ubicación, para que el dev lo encuentre o se pueda hacer el BFV.
- Comentario de Yora: la ruta es lo más importante; si el elemento está bien definido pero la ruta no, es muy difícil llegar. Cuando el issue pertenece a un page detail, hay que identificar cómo llegar a él (la hoja deja abierto cómo).
- **Formato de línea (Checklist 7):** número de OO, pantalla/URL donde ocurre y elemento afectado. Ejemplos literales:
  1. `The same issue happens on the Page - Section - Elemento afectado/Descripcion`
  2. `Page - Section - A similar issue happens on the Elemento afectado`
  - La hoja dice que los textos en negrita son los elementos que no deben faltar; el formato de negrita no llega en la lectura de texto. **a confirmar.**
- **Las OO se suben de último**, cuando todos los issues están redactados.
- **Máximo 10 ocurrencias por issue.** Si hay más de 10, se crea otro ticket basado en una OO y el resto de OO va ahí.

### 1.7 Why it matters (Auditor)
- Explica el **beneficio**, lo que representa para el usuario: "bien genérico pero que incluya solo lo del issue, nada de más ni de menos", **aterrizado en el issue**, tratando de **eliminar "confused" y "frustrated"** cuando haya otras formas de explicarlo.
- Ejemplo literal: `Ensures the information and relationships implied by visual or auditory formatting are present when the presentation format changes.`
- Hay un catálogo por tipo de issue en `why-it-matters.md`. Úsalo como base y adáptalo al issue; la hoja exige comprobar que el resultado esté aterrizado en el issue.
- La hoja menciona un **GPT Bot "Why it matters generator"** (puede usarse; en la versión antigua se decía "usar"). Instrucciones del bot, literales: crea un campo Why it matters de **dos frases**; 1) traducir la descripción del español al inglés; 2) con esa descripción, redactar las frases que explican la importancia/impacto en los usuarios. El agente no tiene acceso a ese bot: usa el catálogo y la regla anterior.
- Comentario de Yora (sin respuesta): en el Why it matters suele poner el beneficio y también el impacto.

### 1.8 How to fix it (Expert)
- Puede ser genérico, pero **siempre que se pueda, específico y lo más corto posible**.
- **Solo lo requerido** para el issue en cuestión. Ejemplo literal: "No es requerido que para implementar un botón que abre un dialog, haya que ponerle aria-haspopup=dialog".
- En tickets de **custom widget**, "usar el ejemplo de WAI ARIA como guía para la implementación" va **al final** de la solución y como algo adicional.
- **No sacar issues de un componente e incluir en la solución otro componente relacionado** (ejemplo de la hoja: MCEAA-452, issue de combobox que incluía también la implementación del dialog que abre; esa parte quedó sin corregir porque era otro componente).

### 1.9 Recommendation / code snippet (Auditor)
"Solo y exclusivamente para cuando sea muy simple se dejará el code con el fix sugerido." (Campo de `Sheet1`; la pestaña vigente no lo repite. **a confirmar** si sigue vigente.)

### 1.10 Helper (Auditor)
Links de referencia a la solución.

### 1.11 Environment (Auditor)
URL donde está el issue. **No** hace falta incluir las URL de las Other Occurrences.

## 2. Campos de clasificación (Auditor)

| Campo | Regla de la hoja |
|---|---|
| **Priority** | Valores posibles: `Highest, High, Medium, Low, Lowest, Normal, Informative`, según el impacto para el usuario. Si el ticket es BP: `Informative`. |
| **Priority en contraste (CC)** | Guiarse por el ratio resultante, "ejemplo": menos de 1.99:1 → puede ser **Crítico**; entre 2.0:1 y 2.99:1 → puede ser **Alto**; entre 3.0:1 y 3.99:1 → puede ser **Medio**; mayor que 4.0:1 → **Low**. |
| **Impact** | En correspondencia con Priority: Highest → Critical; High → Serious; Medium → Moderate; Low / Lowest / Normal / Informative → Minor. |
| **WCAG Guideline** | El checkpoint afectado. Si es BP: `Best Practice`. |
| **WCAG Version** | Versión de WCAG a la que pertenece el checkpoint (la hoja dice "WCAG 2.2" en el enunciado; el Checklist 10 aclara que cada CP lleva **su** versión: 1.3.1 → 2.0, 1.4.11 → 2.1, 2.4.11 → 2.2). Si es BP: vacío. |
| **Conformance levels** | Nivel de conformidad del checkpoint. Si es BP: `Best Practice`. |
| **Screen Reader** | El SR afectado solo si el issue es de SR; si no, vacío. |
| **Browser** | El navegador con el que se encontró el issue. |
| **OS Version** | La versión del sistema operativo con la que se encontró el issue. |

## 3. Checklist de entrega (pestaña `Checklist`)
Las anotaciones de "Ye" son aclaraciones posteriores de la hoja; se marcan como tales.
1. **Headings:** que no salten niveles (h3 dentro de h2, etc.); usar la extensión Headings Map. De reportarse, son **BP**.
2. **Revisión de WAVE:** garantizar cobertura de los issues válidos y reportar los que no se consideran totalmente válidos (el líder del proyecto los referencia en el correo de cierre); revisar los warnings (no es obligatorio reportar lo no válido); los de WAVE no válidos se sacan como **Low**; los válidos no cubiertos por el testing manual se sacan según su severidad, dentro del alcance de la región auditada. Hay un banco de issues de WAVE enlazado en la hoja. **Anotación de Ye: "Ya no se sacan."** → ver dudas.
3. Crear el **epic** con `MC [Nombre del proyecto]`.
4. **Best Practices:** `WCAG Guideline` = `Best Practice` y nivel `informative`. Solo se sacan BP si sobra tiempo en el deadline o si es una práctica conocida del cliente (p. ej. "Headings levels skipped"). **Ye:** preferiblemente no sacar BP; si es necesario, solo las más relevantes.
5. Poner los tickets en estado **`Backlog`**.
6. Incluir **SO, Browser y el SR** usado para detectar el issue (si aplica; si no, vacío).
7. **OO:** número, pantalla/URL y elemento afectado (ver 1.6). Se suben de último.
8. Si se usan recursos compartidos del Drive, que estén accesibles con el link. **Ye: "Ya no se debe compartir nada desde Drive."**
9. Los issues vistos como BP por el equipo pero que son violación para el cliente se marcan con el checkpoint y la severidad correspondientes (p. ej. Heading Levels). **Ye: las BP ya deben declararse como BP en Jira.**
10. Cada checkpoint con su **versión de WCAG** (1.3.1 → 2.0, 1.4.11 → 2.1, 2.4.11 → 2.2).

## 4. Diferencias con el estilo común de la biblioteca

| Punto | Estilo común (`references/core/instructions.md`) | Crownpeak | Estado |
|---|---|---|---|
| Comillas de nombres de elementos | Dobles rectas `"Learn more"` | Los ejemplos de la hoja usan **comillas simples** (`'Contact'`, `'Read More'`) | **a confirmar.** Mientras tanto se mantiene la regla común (dobles rectas), porque es la instrucción dada por la persona auditora |
| Formato del título | `Página/Sección - Componente - Problema` | `[Page] - Region/Route o Section - Title`; la región puede ser una ruta o estado (`Button 'Contact' is selected`) | Compatible; añade la opción "Route" |
| Hex y ratios | Solo en el cuerpo, nunca en títulos ni OO | Colores en palabras en el título (coherente). El ratio se exige **en la captura** del WebAIM y gobierna la Priority | Compatible |
| Why it matters | Beneficio concreto para el usuario | Igual (beneficio genérico pero aterrizado), evitar "confused"/"frustrated", dos frases, apoyado en un catálogo | Coincide y añade reglas (ver 1.7) |
| Severidad | La indicada por la persona auditora / approaches | Escala `Highest…Informative` + `Impact` derivado; en contraste, por tramos de ratio | Específico de Crownpeak |
| Descripción | Específica | Específica, **sin genéricos**, impacto recomendado, sin macro issues | Añade reglas |
| OO | `- ` + punto final en hoja; numeradas con punto en Jira | Numeradas, con ruta, máximo **10** por issue, se suben de último | Añade reglas; el formato de prefijo de la hoja de listado no lo define Crownpeak |
| Evidencia | Debe coincidir con el issue | SS vs. vídeo por tipo de issue, nombre del vídeo = nombre del issue, herramienta sin permisos (ScreenPal) | Añade reglas |
| Estado del ticket | El triage no transiciona estados en Jira | Los tickets se crean en `Backlog` | **a confirmar:** aplicaría solo al crear el ticket, bajo orden explícita de subir |
| BP | Solo si el cliente las pidió | Preferiblemente no sacar BP; si se sacan: `Best Practice` + `Informative` | Compatible |
| Párrafo genérico final | No se pone | La hoja exige "nunca texto genérico" en la descripción | Compatible |

## 5. Dudas abiertas (para la persona auditora)
1. ¿La hoja es la guía de **Crownpeak** o la plantilla interna de **Ilumino** (su título es "Ilumino issues report's requirement" y sus ejemplos son de proyectos Ilumino/Mastercard: `ASWB-…`, `MCCCRI-…`, `MCEAA-…`)? ¿Aplica tal cual a Titan?
2. ¿Comillas simples (hoja) o dobles rectas (regla común) en los textos de Crownpeak?
3. ¿Los issues de WAVE se reportan o no? La nota de `Sheet1` y el Checklist 2 los piden; la anotación "Ya no se sacan" dice lo contrario.
4. ¿Se pone CSS en los issues de contraste? Comentario abierto sin respuesta.
5. Los tramos de Priority por ratio dejan huecos (1.99–2.0, 3.99–4.0) y hablan de "más de 4.0:1" siendo 4.5:1 el umbral del texto normal; además usan "Crítico" mientras la lista de Priority dice `Highest`. ¿Cómo se aplican exactamente?
6. ¿Sigue vigente el campo "Recommendation" (código del fix) y el uso del GPT Bot de Why it matters?
7. ¿Los tickets se crean en `Backlog` aunque la biblioteca diga que no se transicionan estados? (Entendido como estado inicial al crear.)
8. ¿El título lleva punto final?
9. Las pautas citan "MC [Nombre del proyecto]" como nombre del epic: ¿es el prefijo de Mastercard o general?
