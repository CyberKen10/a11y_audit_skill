# Changelog de la biblioteca de skills de auditoría

- Añadido el snippet de consola "Focused element:" para la evidencia de foco visible (core/evidencia-captura.md).

## v9 — 14 dic 2026
Pedido de la persona auditora: releer la hoja de approaches, actualizar si hay algo nuevo y añadir la captura de evidencia por tipo de issue (solo si se pide y es posible; los issues con lector de pantalla no se pueden capturar).

### Hoja "Wiki - Approaches" (releída en vivo; solo se refleja lo que dice la hoja)
- **U36** (Focus indicator in elements, 2.4.7): pasó de `Approved` a `Under Review`. Se quitó de `core/approaches-aprobados.md` (resumen por cliente incluido) y de `core/approaches-aprobados-debates.md`. Ya no se usa como approach aprobado. Total de aprobados: 48 → **47**.
- **CP4.1** (fila 8, "aria-haspopup = true announces by the SR as Menu button", `Under Review`): fila nueva. No está aprobada, no se añade.
- Esa fila nueva desplazó **+1** los números de fila de todo lo que está por debajo: se actualizaron los `(fila N)` de los 47 aprobados (43 cambiaron) y de los 94 FWCAG (ahora filas 117–210; el título de la sección está en la fila 115).
- Sin cambios en el texto, CP, tipo, plataforma ni columnas de cliente (Team, UTest, Crownspeak, Barcelo, Pros.) de los demás 47 aprobados, ni en sus comentarios, ni en la pestaña LEEME.
- **FWCAG1–FWCAG94**: textos, CP, técnicas y plataformas sin cambios (solo filas desplazadas +1).
- Conteos nuevos: 47 `Approved` + 17 con otro status (6 `Under Review`, 7 `Under discussion`, 4 `Discarded`) + 78 sin status + 94 FWCAG = 236 filas con ID. Sin nuevos clientes (siguen las cinco columnas).
- Nota de la hoja (fila 1, "Nuevo approach agregado!") sobre **i5** Android Dialog role and accessible name: i5 ya estaba aprobado y su texto no cambió.

### Evidencia
- Nuevo `core/evidencia-captura.md`: captura de evidencia por tipo de issue. Regla: el agente solo captura si la persona auditora lo pide de forma explícita **y** es técnicamente posible; no captura nada con lector de pantalla (NVDA, Speech Viewer) ni vídeos (ScreenPal); nunca fabrica evidencia.
- Punteros cortos en `procesos/jira` (Evidencia), `procesos/listing`, `procesos/reporter`, `procesos/triage` (sección 3), `client-guidelines/crownpeak/README.md`, `core/instructions.md` y `core/quality-control.md`; fila nueva en el índice del `README.md`.

### Sin cambios
Todas las demás reglas (Jira en inglés, comillas dobles rectas para nombres de elementos, no inventar HTML/CSS/colores/ratios, preguntar el cliente, sin transiciones en Jira, etc.) se mantienen.

## v8
Añade `client-guidelines/` con las pautas de redacción de Crownpeak y la prioridad entre lo dictado, la guía del cliente y el estilo común.


## v10.0.0 — 14 dic 2026
- Skill maestra portable; workflows modulares. Pre-triage rápido obligatorio y post-triage exhaustivo en Jira/hoja.
- Wiki viva, separación de tipos/veredictos y respaldo histórico.
- Gate por digest, permisos, configuración, scripts offline y evals.
- Se preservan guías y checklist experto de v9; política v10 prevalece ante conflictos.
- Se amplían setup, testing, feedback, entrega y BFV.

## v11 — 16 dic 2026
- Unificación de la base v10 y reglas operativas del loader, manual AI Navigation Score v3.0 incluido.
- Descubrimiento desde carpeta raíz Drive del proyecto: identificación inequívoca de Sheet, subcarpeta SS y fotos por ID exacto; se conservan originales y permisos separados.
- Confirmación del idioma y política OO; post-triage de lectura y corrección autorizada; discrepancias de contraste investigadas y decididas por el auditor.
- Comprobación de actualizaciones portable, sin dependencia de rutas Cursor y sin sobrescribir v11 con una revisión antigua del repo.
