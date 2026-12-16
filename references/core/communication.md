# Core: comunicación

## Con la persona auditora
- **Idioma:** español en el chat y en las explicaciones. Los campos del issue van en el idioma de reporte confirmado al iniciar el proyecto (ver notas por proyecto).
- **Informe al terminar:** qué se hizo (filas, status, comentarios de celda o tickets, según el flujo), qué quedó pendiente y por qué, y qué se encontró editado por otra persona.
- **Ante una duda que cambia el resultado,** pregunta antes de actuar. Si no hay forma de preguntar, no lo hagas y déjalo como pendiente.
- **Si un dato no se puede obtener,** dilo claramente: "no pude obtener el HTML porque…". Nunca lo rellenes con una suposición.

## Comentarios de revisión
- Pre-triage: observaciones breves por ID y campo en la hoja, sin corregir contenido. Post-triage: un comentario técnico por problema en Jira (o borrador si no hay permiso); en hoja solo discrepancias y trazabilidad autorizada.
- Indicar problema, evidencia, criterio/approach si aplica y acción. No resolver hilos ni repetir comentarios abiertos. Ver `references/core/workflow-states.md` para estados y permisos.

## Atender feedback recibido
Este flujo es distinto: alguien (un experto o el propio agente en un triage anterior) ya dejó comentarios, y ahora hay que **corregir** la redacción.
- Responde en el mismo hilo con **`Hecho: …`**, describiendo el cambio exacto, la celda y, si aplica, el ticket.
  - Ejemplo: `Hecho: añadí la URL de Understanding 1.4.11 a la solución de la hoja (J39) y al Helper de Jira (ASWB-xxxx).`
- Si el cambio es parcial: `Parcial: …`. Si no se hizo: `Sigue pendiente: …`, con el motivo.
- **Nunca resuelvas el hilo:** lo resuelve quien revisó.
- Cuando no estés de acuerdo, argumenta de forma técnica y breve (comportamiento observado, criterio WCAG, patrón APG). Si no hay consenso, se deja el status de corrección del proyecto y se propone pedir la opinión de un tercero.
- Cuando una fila en `Update Required` queda corregida, el status y el color que toman después dependen del proyecto y de la indicación de la persona auditora. En eMerge se usó `Ready for review` y verde `#d9ead3` en todo el ancho. No se cambia el status ni el color en ningún otro caso sin indicación.
- No se transicionan estados en Jira. Solo se actualiza el contenido de un ticket si el encargo lo pide.

## Registros de cambios
- Si una tarea modifica muchos títulos, rutas o archivos de evidencia, deja un changelog en Markdown con el antes y el después.
