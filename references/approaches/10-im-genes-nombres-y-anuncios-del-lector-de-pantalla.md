# Imágenes, nombres y anuncios del lector de pantalla

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

### U2 (fila 69) — Voice recognition announces the calculated alt text on images
- CP: 1.1.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `Valid Bug` · UTest: `Valid Bug` · Crownspeak: `Valid Bug` · Barcelo: `Valid Bug` · Pros.: `Valid Bug`
- Approach (Approach to be followed):
> Report issues where the alt text is announced by SR calculation.
> Before the annoucement of the calculated alt text:
> - Voiceover announced a 'Beep' 
> - Talkback announces 'Detected text'

### U37 (fila 105) — Functional images
- CP: 1.1.1 · Tipo: — · Plataforma: —
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Functional images are used to initiate actions rather than to convey information. The alternative text for the image should convey the action not the image description itself

### CP43 (fila 47) — The name of the months is not announced accurately in the bar chart of the "Your Monthly Challenge" section; it only announces "Feb", "Mar", etc., instead of "February", "March", etc.
- CP: 2.4.6 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `N/A` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> When labels are announced as displayed, there is no issue; there should be a BP / UX to make it more descriptive than displayed. i.e. JUN for June, etc.


---
