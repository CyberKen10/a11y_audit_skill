# Skill: Subir a Jira

## Objetivo
Crear o actualizar los tickets de Jira de los issues listos para que su contenido coincida exactamente con la hoja, con todos los campos, la evidencia y el HTML del elemento que falla, y dejar la hoja enlazada con cada ticket.

## Guía de redacción del cliente
La forma de redactar cambia según el cliente. Con el cliente confirmado, carga `references/client-guidelines/<cliente>/` (hoy hay guía de Crownpeak: `references/client-guidelines/crownpeak/README.md`) y aplica sus pautas para los campos del ticket (Priority, Impact, WCAG Version, Conformance level, estado inicial, evidencia, OO, etc.). Si una pauta del cliente cambia lo que se pide en esta skill (por ejemplo el estado inicial del ticket), confírmalo antes de aplicarla: subir sigue exigiendo orden explícita y no se transicionan estados. Si el cliente no tiene guía, dilo y usa el estilo común de `references/core/instructions.md`. Si la guía y una regla común chocan y no está confirmado cuál manda, aplica la común, anótalo y pregunta (ver `references/client-guidelines/README.md`).

## Metodología
1. **Confirma la orden.** Solo se sube con una instrucción explícita y solo en los proyectos que usan Jira.
2. **Selecciona únicamente filas** en `Ready for Upload` con PASS de pre-triage vigente, hash del contenido coincidente, destino y permiso confirmados. Relee el issue y consulta duplicados por ID estable antes de crear. Un status por sí solo no autoriza subir.
3. **Crea los tickets.** Normalmente los crea A11y Reporter desde `Report` como tipo **Bug** dentro del epic del proyecto, en el orden de la hoja.
4. **Completa los campos del panel derecho:**
   - **Environment:** la URL o ruta del issue, como enlace.
   - **Testing type:** tipo real confirmado.
   - **Browser:** navegador y versión reales, si aplica.
   - **OS version:** sistema y versión reales.
   - **Screen Reader:** lector y versión realmente usados, solo si aplica.
   - **WCAG Guideline:** el mismo CP que en la hoja.
5. **Estructura la descripción del ticket** con estas secciones, cada encabezado en negrita:
   - **Issue**
   - **Evidence** (SS o vídeo), seguido de una línea en blanco
   - **HTML** (bloque de código)
   - **Other occurrences** (numeradas, cada una con punto final)
   - **Why it matters**
   - **How to fix it**
   - **Helper** (URL de referencia)
6. **Añade el HTML:**
   - Formateado con js-beautify a 2 espacios (p. ej. formatter.org/html-formatter).
   - Un solo elemento por ticket, el que falla; como máximo 40 líneas, con `…` si se recorta.
   - En issues de contraste, añade también el CSS del control donde se ve el color, con el mismo formato.
   - No modifiques el texto del issue al añadir el HTML.
7. **Refleja el resultado en la hoja:**
   - El enlace del ticket en la columna JIRA de `Report` y del listado.
   - El status `Uploaded by A11Y Reporter` o `JIRA - Uploaded`, según el proyecto.
8. **Ejecuta el post-triage completo** sobre cada clave creada o modificada, con lectura real de Jira y contraste con hoja; si no hay acceso, deja PENDING, jamás PASS.
9. **Informa** de las claves creadas en orden (ID → clave), de lo que quedó sin HTML o evidencia y del motivo.

### Actualizar tickets existentes
- **OO nuevas de un issue ya subido:** van a la hoja y a la sección Other occurrences del ticket, numeradas y con punto final.
- **Correcciones de redacción, solución, Helper o CP pedidas por un revisor:** se aplican en la hoja y en Jira, y se responde `Hecho: …` en el comentario (ver `references/workflows/feedback-resolution.md`).
- **No se cambia el estado del ticket** (sin transiciones) salvo una orden explícita.

## Evidencia
> Qué captura el agente y qué no, por tipo de issue (solo si se pide y es posible; nunca los issues con lector de pantalla ni los vídeos): `references/core/evidencia-captura.md`.

- Ventana real de Chrome **en incógnito**, con el navegador y la URL visibles.
- Rectángulo rojo alrededor del componente afectado y rectángulo rojo alrededor del resultado:
  - ratio en WebAIM Contrast Checker;
  - anuncio en NVDA Speech Viewer;
  - en foco visible, la consola de DevTools mostrando "Focused element:" y su HTML.
- Una flecha roja desde el componente hasta el resultado.
- Si el comportamiento es dinámico o el SS no se lee bien, usa un vídeo.
- Marca solo lo reportado: p. ej. solo los asteriscos, o todos los mensajes de error si el issue es sobre todos.
- El hex del SS tiene que coincidir con el del texto. Lo ideal es una sola captura con las mediciones sobre ella.
- El nombre de la copia editada es el título o la línea OO sin prefijo inicial ni punto final. El original A11y Capture en SS se identifica por ID exacto del listado; ver evidencia-captura.md. Adjuntar OO solo según política confirmada.

## Reglas
- No se sube sin una orden explícita. No se hacen transiciones de estado de Jira sin autorización específica.
- No se inventa HTML ni CSS. Si el elemento ya no existe o no se puede capturar, el ticket queda sin HTML y se informa.
- Sin CSS tachado y sin el HTML del control disparador cuando el fallo es del diálogo.
- Comillas dobles en los nombres de elementos y sin menciones de marcas de terceros.
- La hoja y Jira tienen que quedar semánticamente equivalentes en CP, OO (número, texto y punto final), How to fix it y Helper.

## Reglas de decisión / excepciones

| Situación | Decisión |
|---|---|
| El proyecto no usa Jira | No se sube nada; el trabajo termina en la hoja |
| La fila está en `To verify`, `Hold` o es una fila incompleta | No se sube |
| El elemento no está disponible en el sitio, o hace falta un estado especial (filtro, login) | Solo si el pre-triage valida el hallazgo con evidencia suficiente y la excepción de HTML está autorizada y registrada; informar el pendiente |
| La solución de la hoja es más completa que la de Jira | Se actualiza Jira con la de la hoja |
| La evidencia está en Jira pero la columna Evidence de la hoja está vacía | Proponer completar la hoja y hacerlo solo con autorización |
| Discrepancia de CP entre la hoja y Jira | Investigar cuál es correcto; no corregir sin autorización y repetir revisión |

## Formato de entrega
- Una tabla en el chat con `ID hoja | Clave Jira | HTML (sí/no) | Evidencia (sí/no) | Notas`.
- La hoja actualizada con los enlaces y los statuses.

## Ejemplos

**Descripción del ticket (estructura)**
```
**Issue**
When a mattress option receives focus, its accessible name does not include the visible "New" label.

**Evidence**
[screenshot / video]

**HTML**
<a class="menu-item" href="/products/titan-plus-elite">
  ...
</a>

**Other occurrences**
1. Header - "Accessories" control - The "Shop all Accessories" control lacks a visible focus indicator.

**Why it matters**
Including the label lets screen reader users distinguish new mattress options from other options.

**How to fix it**
Use aria-labelledby on each option link to reference its visible text and the "New" label.

**Helper**
https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
```

**HTML**
- ✅ El elemento `<div role="dialog">` del diálogo que no se anuncia, formateado, ≤40 líneas.
- ❌ El HTML del botón "Details" que abre el diálogo, cuando el fallo es del diálogo.
- ❌ Un fragmento "aproximado" escrito a mano porque el sitio estaba bloqueado.

## Control de calidad
- [ ] Hubo una orden explícita y el proyecto usa Jira.
- [ ] Bug creado en el epic correcto, en el orden de la hoja.
- [ ] Environment, Testing type, Browser, OS y Screen Reader (si aplica) completos.
- [ ] La descripción tiene Issue, **Evidence** y **HTML** en negrita, OO numeradas con punto final, Why it matters, How to fix it y Helper.
- [ ] HTML de un solo elemento, el que falla, formateado y ≤40 líneas; CSS en los issues de contraste.
- [ ] La evidencia cumple las reglas (incógnito, URL, marcas rojas, flecha) y está también en la hoja.
- [ ] Enlaces y statuses escritos en la hoja; sin transiciones en Jira.
- [ ] `references/core/quality-control.md` pasado.

## Notas por proyecto
- **Titan Mattress:**
  - Jira en ilumino.atlassian.net, proyecto ASWB, tipo Bug.
  - El epic se toma de la pestaña Tracker.
  - Se sube **solo con una orden explícita**: los issues nuevos se quedan en la hoja hasta entonces.
  - Status tras la subida: `JIRA - Uploaded` / `Uploaded by A11Y Reporter`.
- **IberoJet:** **nunca** se sube a Jira.
- **eMerge Americas:** en esta etapa no se hicieron subidas desde el asistente. El flujo de subida está *a confirmar*.
