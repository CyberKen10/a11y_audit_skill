# A11y Audit v12
Una Agent Skill maestra, con workflows bajo references. Instalar carpeta `a11y-audit` completa donde la plataforma descubra Skills; para plataformas con importación ZIP usar el archivo completo según instrucciones del producto. Si solo acepta instrucciones/archivos, cargar SKILL.md y referencias preservando rutas. No instalar workflows como Skills independientes: son módulos de la Skill maestra.

## Inicio
Pedir carpeta Drive del proyecto, localizar hoja de auditoría y SS, confirmar idiomas y política OO con `assets/project-config.json`; confirmar acceso autorizado a Sheets, Wiki, Reporter, navegador/AT y Jira. Solicitar la fase o el flujo completo. Ejemplo: «Usa a11y-audit para las filas 12–20 del proyecto confirmado. Ejecuta pre-triage y dame el resumen; no subas todavía.» Para subida: autorizar explícitamente IDs, destino y acción; el post-triage se ejecuta después en lectura, comentarios y estados solo con permisos independientes.

## Testing de una URL (v12)
`cd scripts && npm i` (axe-core; requiere Playwright con Chromium). Luego `node scan.js "<URL>" --out <trabajo> [--exclude "header, footer"] [--click-selector "<cookies>"]` para obtener los candidatos (`summary.md`, árbol de accesibilidad y capturas de trabajo), y `node inspect_element.js "<URL>" --red "<selector>" [...]` para el HTML y el CSS reales de un elemento en un estado concreto. Procedimiento completo en `references/workflows/testing.md`; checkpoints en `references/checkpoints/`; pautas y ejemplos del training en `references/training/`.

## Validación local
`python -m unittest discover -s evals -v` desde la raíz. `python scripts/validate.py review.json --issue issue.json --ticket ticket.json` (ticket opcional en PRE); no sustituye verificación de herramientas y criterio experto. `python scripts/contrast.py '#000000' '#ffffff'`. El digest es SHA-256 de JSON UTF-8 canónico (claves ordenadas y separadores compactos); incluir todo contenido relevante, evidencia/links, configuración y fuente Wiki aplicable en el snapshot. No hay integración API ejecutable empaquetada: los workflows requieren conectores/herramientas de la plataforma, autorización y pruebas en sandbox. Los casos de eval son escenarios para pruebas de agente, no ejecuciones reales.

## Wiki y mantenimiento
Fuente viva: `references/core/wiki-approaches.md`. Los snapshots de v9 se conservan íntegros bajo `references/historical/` y se ofrecen índices parciales por categoría/criterio. No cargarlos todos por defecto ni tratarlos como aprobaciones actuales. Guardar biblioteca privada; no incluir credenciales ni datos de auditoría ajenos. La guía Crownpeak y sus ejemplos se conservan; confirmar cambios con cliente.
