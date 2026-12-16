# Estados, permisos y trazabilidad
Estados lógicos internos (no crear columnas ni estados en sistemas externos sin permiso). Configura mapeo real por proyecto; verificar encabezados, validaciones y transiciones disponibles. Los nombres siguientes son ejemplos compatibles con la v9.

| Estado lógico | Estado visible sugerido |
|---|---|
| LISTED | Ready for Report |
| DRAFTED / PRE_PENDING | Ready for review |
| PRE_FAIL | Update Required |
| PRE_PASS | Ready for Upload |
| UPLOADED / POST_PENDING | JIRA - Uploaded / Uploaded by A11Y Reporter |
| POST_FAIL | JIRA - To update (hoja) / Update Required (sin Jira) |
| POST_PASS | estado de aprobación confirmado en hoja; si no existe, mantener Uploaded y registrar PASS separado |
| BLOCKED | On Hold / To verify |
| EXCLUDED | Discarded (solo decisión justificada y autorizada; no borrar) |

- Registro de revisión independiente por issue: fase PRE/POST, resultado PASS/FAIL/PENDING, revisión/fecha, fuente, hallazgos, digest SHA-256 de contenido relevante, alcance y actor. POST incluye clave Jira (si aplica) y digest de ticket leído. Status visible no es prueba de revisión.
- Releer datos antes de escribir; si cambiaron, parar para ese issue. Si cambian CP, severidad, tipo, pasos, solución, OO, evidencia, alcance, configuración, Wiki relevante o entorno, invalidar PASS previo. Revisión de cambios antes de escribir en Jira y post-triage nuevo tras la escritura.
- PRE_PASS obligatorio antes de crear. Autorizar lote/destino explícitamente (IDs, proyecto/epic y acción). No aceptar "dale" sin alcance inequívoco. Verificar permisos y campos obligatorios, duplicados por ID estable, y no crear de nuevo si hubo timeout: recuperar por ID de correlación.
- Al crear, guardar clave inmediatamente si autorizado; si falla sync, recuperar ticket existente y completar registro; nunca reintentar creación a ciegas. No subir si no se puede garantizar trazabilidad.
- Lectura por defecto. Permisos distintos: edit_listing, edit_report, comment_sheet, update_sheet_status, capture_evidence, upload_jira, edit_jira_content, comment_jira, transition_jira. Autorización de subida incluye lectura de post-triage para claves creadas, no comentarios ni cambios de Jira adicionales. Solo transicionar Jira con autorización específica y mapeo confirmado. No resolver hilos.
- Nunca descartar únicamente por no reproducir, falta de acceso o evidencia; PENDING/HOLD. Si es duplicado/OO, confirmar destino y retención; no borrar ni mover automáticamente. Distinguir exclusión por política de no conformidad.
- Correcciones se realizan en modo separado, con autorización y readback. Reportar cada inconsistencia; no decidir que la hoja o Jira gana si cambió la fuente.

El descubrimiento de la carpeta Drive no autoriza cambios. Los permisos edit_evidence_sheet y edit_evidence_jira delimitan las escrituras de evidencia (incluyen los permisos de edición/subida pertinentes, que deben confirmarse). Las discrepancias de contraste quedan PENDING hasta decisión del auditor y revalidación; no modificar contenido durante revisión.
