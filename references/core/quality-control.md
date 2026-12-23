# Core: control de calidad general

Pasa esta lista antes de entregar **cualquier** trabajo (listado, redacción, subida o triage).

## Exactitud
- [ ] No hay HTML, CSS, colores, ratios ni anuncios inventados; cada dato tiene su origen (DevTools, WebAIM, NVDA Speech Viewer, la persona auditora).
- [ ] Los números que dio la persona auditora se preservan como fuente; discrepancias investigadas, decisión final del auditor y edición autorizada antes de cambiar el reporte.
- [ ] El hex del texto coincide con el del SS. En colores con transparencia, se explica que es el color resultante y se muestra el CSS.
- [ ] El CSS citado es el que realmente se aplica: no está tachado y pertenece al elemento que falla.
- [ ] El HTML es del elemento que falla (p. ej. del diálogo, no del control que lo abre).

## Testing
- [ ] Se leyó la entrada completa de cada checkpoint del alcance, no solo el índice, y se siguieron sus pasos.
- [ ] Cada PASS indica los pasos hechos; lo que no se siguió está como NOT_TESTED o UNVERIFIED.
- [ ] Se probaron los iframes visibles o se marcaron como NOT_TESTED.
- [ ] Todo candidato descartado está anotado con su motivo.

## Redacción
- [ ] Se confirmó cliente, idioma del reporte y del sitio, política de evidencia OO, y se aplicó su guía de `references/client-guidelines/<cliente>/` (o se dijo que no existe y se usó el estilo común).
- [ ] Comillas dobles rectas en todos los nombres de elementos.
- [ ] Título sin hex ni ratios y con colores en palabras; la ruta es la real (Header/Footer, PLP/PDP).
- [ ] OO con prefijo `- ` (hoja) o numeradas (Jira), y con punto final.
- [ ] Sin el párrafo genérico final de WCAG y sin marcas de terceros irrelevantes.
- [ ] "User impact" / "Why it matters" está completo, es específico y es general para cubrir las OO.

## Coherencia
- [ ] El CP de Jira coincide con el de la hoja.
- [ ] El número de OO coincide en la hoja y en Jira.
- [ ] La solución de la hoja y la de Jira dicen lo mismo, y la más completa gana.
- [ ] No contradice otro issue: si un issue dice que el foco no entra al diálogo, otro no puede decir "when focus moves into it".

## Approaches
- [ ] Se consultó la Wiki viva y se registraron ID, estado, columna, veredicto, fecha y enlace de cada coincidencia; se aplicó la política de `references/core/wiki-approaches.md`.
- [ ] Se diferenciaron conformidad normativa, política de cliente, severidad y evidencia. FWCAG solo se confirma si se cumplen las condiciones de prueba.
- [ ] Se registraron conflictos, incertidumbres y limitaciones; no se aprobó un bloqueo.

## Alcance
- [ ] Solo se tocaron las filas o tickets pedidos.
- [ ] No se cambió ningún status, color ni evidencia sin indicación.
- [ ] Si se tocó evidencia: se autorizó, era posible y no se inventó nada; el agente nunca genera NVDA ni vídeo, pero puede incorporar evidencia humana autorizada (`references/core/evidencia-captura.md`).
- [ ] No se hizo ninguna transición en Jira ni ninguna subida sin orden explícita.
- [ ] Los cambios concurrentes de otras personas se respetaron y se informaron.
