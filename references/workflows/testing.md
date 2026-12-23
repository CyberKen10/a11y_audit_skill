# Testing y detección

Usar la matriz acordada. Para cada página, estado y criterio aplicable:
- identificar el contexto;
- ejecutar las pruebas automatizadas disponibles (p. ej. axe-core) y las manuales cuando existan herramientas y entorno;
- registrar el resultado PASS/FAIL/NA/NOT_TESTED con método, entorno, evidencia y limitaciones.

Verificar teclado, foco, semántica y nombres, formularios, contraste y color, zoom y reflow, multimedia, interacción táctil, navegación, estados dinámicos y AT según plataforma y alcance.

No inferir resultados manuales a partir del análisis automatizado. No sustituir las pruebas con lector de pantalla por una simulación del DOM. No enviar formularios reales ni completar transacciones sin permiso.

Consultar el checklist técnico de revisión como guía, no como prueba de cobertura completa. Los hallazgos candidatos pasan a listing. Mantener la matriz de cobertura separada y registrar los bloqueos.

---

## Procedimiento detallado para una URL (v12)

Se usa cuando el auditor pide «audita esta página», «saca los hallazgos de <url>» o probar un CP concreto. Todo lo anterior sigue mandando. Este procedimiento solo concreta cómo ejecutarlo.

### 0. Antes de probar
- Setup confirmado (`project-setup.md`):
  - alcance, con regiones incluidas y excluidas (p. ej. «todo menos header, footer y chatbot», «el booking entra», «incluye el popup de cookies»);
  - estándar y nivel;
  - idioma del sitio y del reporte;
  - cliente y columna de la Wiki.
- El sitio debe ser alcanzable desde el entorno. Si hace falta login, VPN o hay bloqueo, dilo y registra el CP como NOT_TESTED. Nunca pidas credenciales en el chat.
- **Sneak peek:** el auditor no tiene que extraer los issues (`standing-rules.md`). Ejecuta este procedimiento solo con los checkpoints del paso 0b, elige los issues High o Highest y sigue con listing, redacción y pre-triage. Si el auditor envía issues propios, úsalos y distingue su origen.

### 0b. Alcance de checkpoints en un sneak peek (regla del propietario, 23 dic 2026)
En un sneak peek no se comprueban todos los checkpoints, solo los que más issues High o Highest dan. Una auditoría completa no usa este límite.

| Área | Checkpoints que se comprueban |
|---|---|
| Teclado | 2.1.1, 2.1.2, 2.4.3, 2.4.7 |
| Lector de pantalla y estructura | 4.1.2, 1.3.1, 1.3.2, 1.1.1, 2.4.6 (nombres de los controles) |
| Contraste | 1.4.3, solo por debajo de 3.0:1 |
| Zoom | 1.4.4, 1.4.10 |
| Otros | 2.2.2, 3.3.1 |

- En estos checkpoints se siguen todos los pasos (paso 1b), también en los iframes visibles (paso 1c) y con los componentes abiertos o con algo seleccionado (paso 1d).
- Los demás no se prueban ni aparecen como NOT_TESTED: la matriz dice "fuera del alcance del sneak peek".
- Si aparece por casualidad un issue High o Highest de otro checkpoint, se lista igual, sin buscar más de ese checkpoint.
- Los issues Medium o inferiores no se listan ni se redactan; se anotan en los descartados con una línea.
- Si el auditor pide otros checkpoints o quita alguno, manda lo que diga para ese proyecto.

### 1. Escaneo automatizado (candidatos)
```bash
cd <skill>/scripts && [ -d node_modules/axe-core ] || npm i
node scan.js "<URL>" --out <carpeta-de-trabajo> [--include "main"] [--exclude "header, footer, #chat"] [--click-selector "<aceptar cookies>"]
```
Requiere `playwright` con Chromium. Genera en la carpeta de trabajo, que nunca es la de SS del proyecto:

| Archivo | Contenido | Uso permitido |
|---|---|---|
| `summary.md` | Título, `lang`, landmarks, encabezados, violaciones de axe (con colores y ratio medidos por axe), imágenes y `alt`, enlaces, controles con nombre accesible y estados, clicables no enfocables, recorrido con Tab (indicador de foco detectado o no, foco tapado, posible trampa), reflow a 320px, zoom al 200%, text spacing, live regions, diálogos, medios y animaciones | Lista de **candidatos** a verificar |
| `aria-snapshot.yaml` | Árbol de accesibilidad de Chromium | Comprobar nombre, rol y estado expuestos (DOM/AT tree) |
| `at-tree-reading.txt` | El mismo árbol en orden de lectura, con palabras de rol al estilo NVDA | **Solo** para saber dónde probar con NVDA. **No es un anuncio**: nunca se cita como «NVDA announces…» |
| `shots/*.png` | Página, nodos de axe en rojo, cada parada de Tab, reflow-320, zoom-200, text-spacing | Capturas de **trabajo** para revisar. **No son evidencia** de reporte |
| `results.json` | Todo en bruto | Trazabilidad |

### 1b. Control obligatorio: los pasos de cada checkpoint (regla del propietario, 23 dic 2026)
Antes de explorar, abre los archivos de `references/checkpoints/` y lee la entrada completa de cada CP del alcance (en un sneak peek, los del paso 0b). Leer solo `index.md` no cuenta. Cada subagente lee las de sus CP.

Para cada CP, sigue los pasos de "How to test" en la página y anota en la matriz qué pasos se hicieron y qué se observó. El resultado depende de eso:

| Situación | Resultado |
|---|---|
| Se hicieron todos los pasos y no hay fallo | PASS |
| Hay un fallo confirmado | FAIL, aunque falten pasos; se anotan los que faltan |
| El CP no aplica porque no existe ese tipo de contenido | NA, con el motivo |
| Los pasos que faltan necesitan NVDA | UNVERIFIED, con los pasos exactos para el auditor |
| Falta cualquier otro paso | NOT_TESTED, con los pasos que faltan |

- Que axe o un script propio no encuentren nada **no es un PASS**: es solo un paso hecho.
- Un script propio sirve para ejecutar un paso, no para sustituirlo.
- Un dato raro en los resultados (un nombre como "0 $0", un salto en el orden del foco, un color dudoso) se evalúa contra su checkpoint. Si no se reporta, se anota como descartado con el motivo.
- Si no se pueden seguir los pasos de un CP del alcance, se le dice al auditor al entregar.

### 1c. Contenido incrustado (iframes)
El contenido de los iframes visibles de la página entra en el alcance (formularios, boletines, reproductores, mapas, chats), salvo que el auditor lo excluya. `scan.js` no los prueba a fondo.
1. Lista los iframes visibles, con su título y su origen.
2. Prueba dentro de cada uno los mismos CP que en la página: teclado, foco visible, nombres accesibles, contraste (incluidos los placeholders) y validación de formularios.
3. Si desde la página no se puede acceder al contenido, abre la URL del `src` en una pestaña aparte. Si tampoco se puede, márcalo como NOT_TESTED.
4. Si el contenido es de un tercero, repórtalo igual e indica de quién es en la descripción; el auditor decide si se mantiene. No lo descartes en silencio.
5. No envíes formularios reales ni completes suscripciones: solo la validación que no envía datos.

### 1d. Componentes abiertos y elementos seleccionados (regla del propietario, 23 dic 2026)
Probar la página en su estado inicial no basta. En cada CP del alcance:
1. **Zoom y reflow (1.4.4 y 1.4.10):** repite la prueba con cada desplegable, menú, calendario, popup y diálogo abierto. Desplázate hasta el final y comprueba que se alcanza el último control (por ejemplo, "Cargar más fechas") y el de cerrar.
2. **Contraste (1.4.3):** mide también el texto de lo que está seleccionado o activo: un rango de fechas elegido, la opción marcada, la pestaña activa y la página actual.
3. Anota en la matriz qué componentes se abrieron y qué se seleccionó. Si falta alguno, el CP no es PASS: queda como NOT_TESTED con lo que falta.

No envíes formularios ni completes reservas para llegar a un estado.

### 2. Exploración dirigida
Mira las capturas y prueba con el navegador lo que el escaneo no cubre:
- **Widgets** (menús, acordeones, tabs, combobox, carruseles): Enter, Espacio, flechas, Esc; si cambian `aria-expanded`/`aria-selected`; adónde va el foco.
- **Diálogos**: si el foco entra, si queda atrapado solo cuando son modales, si Esc los cierra, si el foco vuelve al disparador, y su rol y nombre.
- **Formularios** (solo validación cliente, sin enviar datos reales): mensajes de error (3.3.1, 3.3.3), su asociación (`aria-describedby`, `aria-invalid`), anuncio (4.1.3) y campos obligatorios.
- **Contenido en hover o foco** (1.4.13), autoplay y animaciones (2.2.2), tiempo límite (2.2.1), contraste de estados (hover, focus, selected) y contraste no textual (1.4.11).

Para extraer el HTML y el CSS **reales** de un elemento en el estado reproducido:
```bash
node inspect_element.js "<URL>" --out <trabajo>/x.png --red "<selector>" [--click "<a>;;<b>"] [--tab-to "<sel>"] [--focus "<sel>"] [--hover "<sel>"] [--width 320] [--zoom 2] [--text-spacing]
python3 contrast.py '#RRGGBB' '#RRGGBB'
```
El HTML que vaya al reporte se formatea según `standing-rules.md` (motor de formatter.org). Si hay transparencia o degradados, **no** calcules a ciegas: investiga el color resultante.

### 3. Triage por checkpoint (antes del listing)
Para cada candidato y cada CP del alcance:
1. Lee el checkpoint en `references/checkpoints/index.md`: pasos de prueba, lista canónica de issues y **lo que no es issue**.
2. Consulta la **Wiki viva** (`core/wiki-approaches.md`) por CP, patrón y cliente. Ante un conflicto, prevalece la Wiki `Approved` del cliente confirmado sobre el material de training. Si choca con WCAG, bloquea y escala.
3. Aplica `references/training/pautas-training.md`: separar KB y SR, macroissues, BP frente a fallo, *known issues* del SR, etc.
4. Clasifica por separado:
   - conformidad: FAIL, NO_FAILURE o UNVERIFIED;
   - reportabilidad: REPORT, BP_ONLY, EXCLUDE o UNDECIDED.

   Un aviso de axe, incluidas las reglas `best-practice` como `region`, `heading-order` o `landmark-one-main`, **no** es por sí solo un fallo WCAG. Hay que aterrizarlo al problema real.
5. Lo que **solo** se puede confirmar con NVDA (anuncios, orden de lectura del SR, mensajes de estado) queda **UNVERIFIED (requiere NVDA)**, con los pasos exactos para que el auditor lo compruebe. No se redacta ningún anuncio.

### 4. Salida del testing
- **Matriz de cobertura**: una línea por CP del alcance con PASS, FAIL, NA, UNVERIFIED o NOT_TESTED, los pasos del checkpoint hechos y los que faltan (paso 1b), el método (axe, Tab, 320px, inspección DOM, pendiente NVDA…), los iframes incluidos y las limitaciones. Los CP sin issues llevan una justificación breve, igual que en el ejercicio de training.
- **Candidatos para listing**: página o sección, componente (nombre entre comillas dobles rectas), problema, CP (y el ID de checkpoint, p. ej. `4.1.2.a`), tipo (CC, SR, KB, Zoom, Other A11y, HTML), severidad propuesta, HTML y CSS reales, otras ocurrencias del mismo problema con la misma solución, referencia de la Wiki o `NO_MATCH`, y qué falta (anuncio NVDA, vídeo o evidencia).
- Se entregan en el chat o en un archivo de trabajo. **Escribir en la hoja es la fase de listing** y requiere su autorización. La evidencia final solo se captura si se pide y es posible (`core/evidencia-captura.md`).
- Redacción posterior: estilo común (`core/instructions.md`), guía del cliente y `references/training/issue-examples.md` como banco de ejemplos de contenido (Expected/Actual/Solution/User impact). El **estilo** lo marcan el core y el cliente, no los ejemplos.

---

## Ejecución con subagentes por área (v12.1)

**Cuándo:** si la plataforma permite lanzar subagentes (p. ej. Claude Code), el testing de una URL se reparte **siempre** por áreas. Si no los permite (p. ej. un chat de claude.ai), se ejecutan las mismas áreas en secuencia, en el mismo orden, y se indica en el informe.

### Reparto
1. **Agente principal, antes de lanzar:** setup confirmado (paso 0) y **un único** `scan.js`. Los subagentes no repiten el escaneo: todos leen la misma carpeta de trabajo.
2. **Un subagente por área, todos en paralelo:**

| Subagente | CP | Referencia |
|---|---|---|
| Keyboard | 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11, 2.1.4 | `checkpoints/keyboard-contrast-zoom.md` (Keyboard) |
| Screen Readers | 4.1.2, 1.3.1, 1.3.2, 1.1.1, 2.4.4, 2.4.6, 2.5.3, 4.1.3, 2.4.2 | `checkpoints/screen-reader.md` |
| Contraste y color | 1.4.3, 1.4.11, 1.4.1 | `checkpoints/keyboard-contrast-zoom.md` (Contrast), `checkpoints/other.md` (1.4.1) |
| Zoom | 1.4.4, 1.4.10, 1.4.12, 1.3.4 | `checkpoints/keyboard-contrast-zoom.md` (Zoom) |
| Other A11y | 2.4.1, 1.4.13, 1.4.5, 3.3.x, 3.2.x, 3.1.x, 2.2.x, 2.3.1, 1.3.3, 1.3.5, 2.5.x, 2.4.5, 1.2.x, 1.4.2 | `checkpoints/other.md` |

Con varias URLs en el alcance, se reparte **por área**, no por página: cada subagente recorre todas las URLs de su área para que las OO salgan agrupadas. Si un área no aplica (p. ej. no hay multimedia), su subagente lo justifica brevemente en lugar de omitirla.

### Instrucciones que recibe cada subagente (el encargo debe contenerlas todas)
- Ruta de la skill, URL o URLs, alcance (incluido y excluido), idioma del sitio y carpeta del escaneo.
- Sus CP y su archivo de checkpoints, con la orden de leer la entrada completa de cada CP y seguir sus pasos (paso 1b), también dentro de los iframes visibles (paso 1c) y con los componentes abiertos o con algo seleccionado (paso 1d). También `training/pautas-training.md` y `core/instructions.md` (principio 1 y mapeo WCAG).
- **Solo lectura e investigación.** No escribe en hojas, Drive ni Jira; no consulta ni edita la Wiki (de eso se encarga el principal); no captura evidencia final; no envía formularios reales; no pide credenciales.
- **No redacta anuncios de NVDA.** Lo que dependa del lector queda como `UNVERIFIED (requiere NVDA)`, con los pasos exactos.
- Puede usar `inspect_element.js` y `contrast.py` para obtener HTML, CSS y ratios reales; nunca los inventa.
- **Devuelve solo:**
  - la matriz de sus CP, cada uno con PASS/FAIL/NA/NOT_TESTED/UNVERIFIED, pasos hechos y pendientes, método y justificación breve;
  - candidatos con: página/sección, componente (entre comillas dobles rectas), problema, CP e ID de checkpoint, tipo, severidad propuesta, HTML y CSS reales, otras apariciones, qué falta (NVDA, vídeo o evidencia) y dudas para la Wiki.

### Consolidación (solo el agente principal)
1. Une las matrices en una sola, con un solo resultado por CP. Rechaza todo PASS que no indique los pasos hechos: pasa a NOT_TESTED o se completa.
2. Quita duplicados entre áreas. Un mismo control puede llegar desde Keyboard y desde Screen Readers: se mantienen separados KB (2.1.1) y SR (4.1.2), o se convierten en un macroissue Critical si falla en los dos (`pautas-training.md`).
3. Agrupa las OO: mismo problema y misma solución. Mira el CP asignado: p. ej. un foco indicado solo con fondo puede llegar desde Keyboard y desde Contraste, pero va a un único CP.
4. Consulta la Wiki viva por cada candidato (`core/wiki-approaches.md`) y aplica la columna del cliente.
5. Revisa los resultados contradictorios entre subagentes (p. ej. uno dice que el foco entra en el diálogo y otro que no). Si es posible, el principal lo comprueba él mismo; si no, lo marca como duda. No elige por mayoría.
6. Entrega la salida del paso 4 (matriz más candidatos). Todo lo que venga después (listing, Reporter, Jira) sigue los gates y permisos de siempre.

**Coste:** es más rápido y deja más limpio el contexto del agente principal, pero gasta más tokens en total, porque cada subagente lee sus referencias y los resultados del escaneo. Se informa del número de subagentes usados.
