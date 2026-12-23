# Changelog de la biblioteca de skills de auditoría

## v12.2 — actualización del 23 dic 2026
- Testing: el zoom, el reflow y el contraste se prueban también con los componentes abiertos y con elementos seleccionados (fechas, opciones, pestañas). Añadido en workflows/testing.md (paso 1d) y en 1.4.3, 1.4.4 y 1.4.10 de checkpoints/keyboard-contrast-zoom.md.
- Sneak peek: solo se comprueban los checkpoints que más issues High o Highest dan (2.1.1, 2.1.2, 2.4.3, 2.4.7, 4.1.2, 1.3.1, 1.3.2, 1.1.1, 2.4.6, 1.4.3, 1.4.4, 1.4.10, 2.2.2 y 3.3.1). Una auditoría completa los comprueba todos. Añadido en workflows/testing.md (paso 0b) y core/standing-rules.md.
- Testing: es obligatorio leer la entrada completa de cada checkpoint y seguir sus pasos. No se marca PASS sin anotar los pasos hechos; lo demás queda como NOT_TESTED o UNVERIFIED. Cambiado en workflows/testing.md (paso 1b), checkpoints/index.md y core/quality-control.md.
- Testing: los iframes visibles se prueban igual que la página, también los de terceros. Añadido en workflows/testing.md (paso 1c).
- 1.4.3.a: añadidos los pasos de prueba que faltaban, con texto sobre imágenes, placeholders y estados. Cambiado en checkpoints/keyboard-contrast-zoom.md.
- Sneak peek: el auditor ya no tiene que extraer los issues. El agente prueba el sitio, elige los issues High o críticos, los lista, los redacta y hace el pre-triage. Cambiado en core/standing-rules.md y workflows/testing.md.
- Pre-triage sin capturas: la falta de captura o vídeo no bloquea el PASS; se exigen los datos que sustentan el fallo. Cambiado en workflows/pre-triage.md y core/standing-rules.md.

## v12.2 — actualización del 22 dic 2026
- Los commits del repositorio se firman siempre con el usuario de GitHub del propietario (Kendry), nunca con el de Claude. Añadida en la sección "Mantener GitHub al día" de SKILL.md.
- Mensaje de resumen de la auditoría: formato fijo en inglés, saludo "Hi Svea and Team", la palabra EPIC enlazada al epic del Tracker y desglose solo con las prioridades que tienen issues. Añadida en SKILL.md.
- Cada cambio de la skill se publica también en el repositorio de GitHub. Añadida en SKILL.md.
- Severidad: valores permitidos, BP siempre Informative y guía por relación de contraste; en un sneak peek, los issues de contraste solo entran por debajo de 3.0:1. Añadida en SKILL.md.
- El issue habla solo del problema principal: las otras ocurrencias aparecen únicamente en su lista al final del Resultado actual. Añadida en SKILL.md.
- La Descripción, el Resultado esperado y el texto que abre el Resultado actual no incluyen detalles de código (etiquetas, roles, atributos). Añadida en SKILL.md.

## v12.2 — 21 dic 2026
- Regla del propietario: después de hacer la evidencia, subir siempre las imágenes terminadas a la carpeta SS del proyecto en Drive (sin tocar los originales, sin duplicar copias del agente, verificando y reportando el enlace). Añadida en core/standing-rules.md, core/evidencia-captura.md (secciones 5 y 7) y en la tabla de SKILL.md.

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

## v12 — 18 dic 2026
Pedido del propietario: integrar en a11y-audit la skill de auditoría de una URL construida a partir del material de training (checkpoints web, plantilla del ejercicio integrador, análisis de feedback y taller).
- `references/workflows/testing.md`: se conserva el texto v11 y se añade el procedimiento detallado para una URL: setup, escaneo, exploración dirigida, triage por checkpoint con Wiki viva y salida (matriz de cobertura + candidatos para listing). No escribe en hojas ni captura evidencia final.
- Nuevo `references/checkpoints/`: índice y tres referencias destiladas de los documentos de checkpoints (Keyboard/Contrast/Zoom, Screen Readers, Other). Cada una con pasos de prueba, lista canónica de issues `(id, tipo, severidad)` y lo que no es issue. Solo web; mobile nativo fuera.
- Nuevo `references/training/pautas-training.md`: reglas del análisis de feedback y del taller (separar KB/SR y macroissue Critical, macroimplementaciones, 2.4.3 sin romper el sentido no es issue, pestaña nueva/PDF es BP, no medir contraste en disabled, foco solo por background → 1.4.1, landmarks BP, no registrar known issues del SR, aria-labelledby antes que aria-label, no aria-errormessage, nunca "you"). Precedencia explícita por debajo de WCAG, Wiki Approved, core y guía del cliente.
- Nuevo `references/training/issue-examples.md`: columnas del ejercicio, convenciones, 14 issues de ejemplo, textos de impacto de usuario por SC y snippets de solución web. Credenciales de cuentas de prueba excluidas y redactadas.
- Nuevos `scripts/scan.js`, `scripts/inspect_element.js` y `scripts/package.json`: axe-core 4 + Playwright. Generan candidatos, árbol de accesibilidad, recorrido con Tab, 320px, 200% y text spacing, más HTML/CSS reales. Sus capturas son de trabajo, no evidencia (`core/evidencia-captura.md`), y el árbol de accesibilidad no es un anuncio de NVDA.
- SKILL.md y README: filas nuevas en la tabla de procedimientos y sección de testing de URL. Evals E29–E31.
- Sin cambios en las reglas v11 (standing rules, gates, Jira, evidencia, Wiki, AI Navigation Score).

## v12.1 — 18 dic 2026
- `references/workflows/testing.md`: nueva sección «Ejecución con subagentes por área». Tras un único escaneo, cinco subagentes en paralelo (Keyboard, Screen Readers, Contraste y color, Zoom, Other A11y) con sus CP y referencias, en solo lectura y sin Wiki ni escrituras. El agente principal consolida matrices, separa KB y SR o crea el macroissue, agrupa OO, consulta la Wiki y resuelve contradicciones. Si no hay subagentes, las mismas áreas en secuencia. Eval E32.
