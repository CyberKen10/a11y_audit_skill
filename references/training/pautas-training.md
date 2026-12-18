# Pautas del training (web)

Fuente: material de formación del equipo: documento de análisis de feedback del proyecto Simple Rewards, notas del taller «Taller», «URLs para ejercicio», «Training program – Short version» y «Documentación importante».

**Precedencia:**
1. WCAG normativa.
2. Wiki viva `Approved` en la columna del cliente.
3. `core/standing-rules.md` y `core/instructions.md`.
4. Guía del cliente.
5. Estas pautas y `references/checkpoints/`.

Si una pauta choca con una fuente superior, aplica la superior, anota el conflicto y pregunta. Estas pautas guían el juicio y no son aprobaciones de la Wiki.

## Decisión de issue
- **Un issue, un comportamiento observable.** No mezclar varias soluciones ni solapar issues. Si dos issues dependen entre sí, se enlazan como *related issue*.
- **Separar Keyboard (KB) y Screen Reader (SR).** Si el control no se opera con teclado, va un issue KB (2.1.1). Si no se anuncia bien, va un issue SR (4.1.2 u otro CP). Si no es accesible **ni** por teclado **ni** por SR, se agrupa en un **macroissue** con severidad **Critical**. Esto coincide con el core: cuando 2.1.1 y 4.1.2 fallan los dos, se reportan por separado.
- **Macroimplementaciones**: si el control no es operable con teclado y arreglarlo obliga a reescribir el componente, el issue es la falta de operabilidad (2.1.1). Añadir un foco visible se deja como *Nota* recomendada, no como exigencia, con una *scope note* sobre la dependencia técnica.
- **Orden de foco (2.4.3)**: que el orden con Tab o flechas sea distinto del visual **no es issue** si se conservan el significado y la operabilidad. Solo es FAIL cuando rompe relaciones, como etiqueta y campo, los pasos de un flujo o una secuencia que cambia el sentido.
- **Enlaces que abren una pestaña nueva o un PDF**: avisarlo es **BP**. Solo es issue si existe un indicador visual (p. ej. un icono) que no se transmite al SR.
- **Contraste**: no se mide en elementos `disabled`, salvo que transmitan información crítica.
- **Foco indicado solo con un cambio de `background`** sin borde, outline ni subrayado: se mapea a **1.4.1** cuando el color es el único medio y la diferencia entre estados es menor de 3:1 (ver `checkpoints/other.md` 1.4.1.a), no necesariamente a 1.4.11. Hay que contrastarlo con el mapeo del core y con la Wiki (approach de focus indicator).
- **Landmarks**: marcar regiones es **BP**, salvo que su falta afecte de forma significativa a la navegación con SR.
- **Elementos separados que el SR anuncia juntos**: puede ser un comportamiento del lector (*known issue*). **No se registran known issues del SR.** Hay que consultar las hojas de known issues de NVDA, JAWS, TalkBack y VoiceOver enlazadas en «Documentación importante».
- **Cambios dinámicos**: si el cambio se puede alcanzar después navegando de forma lógica, no necesita anunciarse. Se anuncian los que cambian el contexto, la secuencia de pasos o información obligatoria. Un mensaje que aparece **por encima** de lo ya recorrido debe anunciarse; uno que aparece debajo, no necesariamente.
- **Alertas y live regions**: la región tiene que existir en el DOM antes del cambio. Si el mensaje se repite igual, se vacía la región y se vuelve a rellenar.
- **Diálogos**: los diálogos no modales no están definidos en los patrones del APG. Hay que decidir por el comportamiento si una alerta o un popup debe ser modal. Un popup que no es realmente modal no necesita retener el foco.
- **Foco de accesibilidad ≠ foco de teclado.**
- **DatePicker**: proponer un componente intermedio que permita usar las teclas.

## Soluciones
- Preferir **`aria-labelledby`** (texto visible existente) a `aria-label`. `aria-label` solo se usa como último recurso, cuando no hay texto visible. No usar ambos en el mismo elemento.
- **No usar `aria-errormessage`** para errores que no se anuncian junto con el campo (acuerdo del equipo).
- Preferir HTML nativo a ARIA. Los patrones del APG no son normativos: un widget cumple 4.1.2 si expone nombre, rol, estado y valor aunque no siga el patrón exacto.
- Incluir siempre el enlace de ayuda: Understanding WCAG 2.2, Technique, APG o MDN.

## Redacción (lo que añade el training al estilo común)
- Título de **hasta 100 caracteres**, preciso, con la ruta. Debe corresponder **semánticamente al CP**. Por ejemplo, para 2.5.3 no se escribe «The label is not associated to the field», porque eso describe 1.3.1.
- **Nunca «you»**: lenguaje impersonal («The screen reader does not announce…»).
- Usar vocabulario de accesibilidad (accessible name, role, state, focus indicator, landmark…).
- Aterrizar el issue al problema real que ocurre. Las herramientas (WAVE, axe, bookmarklets) se analizan siempre, pero cuando se puede, el dato se saca por la vía manual.
- **Siempre el HTML actual.** El **CSS es obligatorio en contraste** (y en foco, según `standing-rules.md`); en el resto, el CSS del que dependa el problema.
- Para justificar los CP que no generan issue: cada CP asignado necesita su issue o una justificación de PASS.

## Evidencia (training) frente a la skill
En el training, el rojo marca el componente afectado y el verde algo correcto. Los issues de SR llevan Speech Viewer, y los de foco visible y teclado llevan vídeo. **En la skill rige `core/evidencia-captura.md`**: el agente no produce NVDA ni vídeo, y solo captura si se le pide y es posible.

## Herramientas de referencia
WebAIM Contrast Checker y Link Contrast Checker, WAVE (analizar siempre sus avisos), axe, bookmarklets de text spacing y de forzar el foco, Window Resizer, panel de Accesibilidad de DevTools, NVDA con Speech Viewer, y Understanding, Techniques, Failures y APG de W3C.
