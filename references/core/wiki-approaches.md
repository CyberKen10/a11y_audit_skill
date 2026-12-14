# Wiki de approaches: protocolo de lectura viva
Fuente principal interna (solo lectura): https://docs.google.com/spreadsheets/d/1Fo30tYAGvp_Ad6oLskl7tNvXiysSayxKik1hw8d_IVc/edit?gid=1067115514
Spreadsheet ID: `1Fo30tYAGvp_Ad6oLskl7tNvXiysSayxKik1hw8d_IVc`. Metadatos y encabezados comprobados el 14-12-2026. No escribir, cambiar status, aprobar ni comentar la Wiki sin una orden independiente. El acceso depende de la plataforma y permisos; no hacer pública la hoja.

## Navegación y tipos de conocimiento
- `LEEME` (gid 695206080): reglas de mantenimiento y BP. Leer al iniciar sesión/proyecto y si cambia la versión.
- `Approaches` (gid 1067115514): fila 2, A:O: ID, Status, CP, Bug Type, Platform, Bug Description / Topic, Approach to be followed, Aproach to be followed (Spanish), Team , UTest, Crownspeak, Barcelo, Pros., Comments, Reference link. Localiza encabezados y secciones nuevamente cada sesión. Las columnas de revisores y mensajes automáticos no son veredictos.
- Secciones con IDs CP (From Crownspeak), U/UT (UTest), i (Not a Bug / Not a Failure): son procedencia, no prueba de aprobación; exige Status exactamente Approved (normaliza espacios/case, no estados ambiguos).
- FWCAG: sección WCAG Documented FAILURES dentro de Approaches, distinta estructura, sin status ni veredicto de cliente. Identifica sus propios encabezados; verifica técnica F# y condiciones en W3C para versión aplicable. No confundir CP como prefijo de ID con CP como checkpoint.
- `PDF's Approaches` (gid 1247391431): usar para PDF, mismos encabezados iniciales comprobados; no trasladar automáticamente a web/native.
- `Grouping` (gid 1147390089): fila 2 A:K, Topic, Where it APPLIES, Where it DOES NOT APPLY, Aproach to be followed (Spanish), Team , UTest, Crownspeak, Barcelo, Pros., Comments, Reference link. `Apply`/`N/A` se refieren a agrupación, no a validez normativa; esta pestaña no tiene Status en los encabezados observados. Si una regla es ambigua o carece de decisión aplicable, escala. Ejemplo observado: imagen de texto con alt nulo tiene reglas distintas según cliente.
- `UTest - Not a Bug Examples`, `Sources`, `Applause Tips`: material de referencia/contexto, no aprobación automática. `Copy of Applause Tips` no es fuente prioritaria.

## Consulta por issue (ambos triages y listing para agrupación)
1. Identifica tipo técnico (CC, SR, KB, HTML, Zoom, Other A11y u otro literal), CP candidato, plataforma y comportamiento. Consulta los encabezados reales. Busca ID si existe, CP y términos/patrones equivalentes, también criterios alternativos. Usa rangos acotados, paginados; conserva filas de sección y no interpretes solo un resultado de búsqueda. No uses búsquedas públicas con contenido confidencial.
2. Lee filas coincidentes completas A:O (o columnas de la sección correspondiente), condición exacta, alcance, veredicto de cliente, referencias, comentarios solo si aclaran. No cargar toda la Wiki por cada issue. Cachear lecturas de un mismo lote con fecha/versión; refrescar antes de subir si cambió. Si no hay coincidencia tras búsqueda suficiente, registrar `NO_MATCH`, no inventar approach.
3. Distingue `Approved` (aplicable si coincide realmente); `Under Review`, `Under discussion`, `Discarded`, vacío o estado desconocido (no vinculantes, sirven para señalar dudas). Un anuncio en fila superior o una casilla de revisor no convierte una fila en Approved. Si traducciones, comentarios y texto principal discrepan, cita y escala; no elijas por conveniencia.
4. Aplica solo columna confirmada: Team, UTest, Crownspeak (literal, Crownpeak), Barcelo, Pros. No heredar una columna distinta. Si no hay guía/columna, registrar y consultar al auditor cuando afecte decisión.

| Veredicto literal | Tratamiento |
|---|---|
| Valid Bug | Política de reporte favorable; validar criterios y evidencia. |
| Valid Bug (Medium), (Low), etc. | Comprobar severidad indicada y contexto. |
| BP / UX | No convertir en fallo WCAG; solo reportar si cliente pide BP; si hay evidencia normativa independiente, escalar contradicción. |
| N/A | No aplicable según política/condición; LEEME no define semántica universal. No descartar incumplimiento normativo por este valor. |
| - / vacío | Sin veredicto específico explícito; leer condición general; si cambia decisión, confirmar. |
| TBD / desconocido | Pendiente; no aprobar ni descartar basándose en esa decisión. |

5. Separar resultado de conformidad (FAIL/NO_FAILURE/UNVERIFIED), reportabilidad (REPORT/BP_ONLY/EXCLUDE/UNDECIDED) y severidad. Una política interna no anula WCAG. WCAG normativa y requisitos contratados gobiernan conformidad; Understanding, Techniques, APG e internal approaches guían interpretación. Un FWCAG es candidato confirmado solo si se cumple la prueba de failure pertinente al estándar; si faltan técnica/descripción (p. ej. snapshot FWCAG49/50), validar fuente oficial y no inferir automáticamente. Ante conflicto Approved vs norma o FWCAG: bloquear, citar ambas fuentes, escalar al experto.
6. Registra `sheet/tab + gid`, ID estable, fila actual, Status literal, CP, tipo, plataforma, columna/veredicto, fecha/hora de consulta, versión/modified time si disponible, condición relevante, resultado y fuente W3C si aplica. Construye enlace a rango actual solo tras resolver fila (`&range=A4:O4`, por ejemplo).

## Si no hay acceso
Usa `references/approaches/index.md`, `references/wcag-failures/index.md` y `references/historical/` exclusivamente como snapshots v9 no verificados en vivo. Solicita al usuario export/filas actuales. Registra `WIKI_UNAVAILABLE`; si la decisión depende de la Wiki, no PASS ni upload. Solo un snapshot vigente verificado por el experto y autorizado explícitamente puede sustituir la consulta para ese lote. No confundir no acceso con no match.
