# Contraste y uso del color

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

### CP22 (fila 26) — Insufficient color contrast between the gray progress bar and the white background. In addition, the gray progress bar does not meet contrast requirements against the adjacent green color.
- CP: 1.4.11 · Tipo: CC · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When the information presented on a progress bar or graphic is available in text, the contrast between the colors is not required, as somehow the info is not missed.

### CP48 (fila 52) — The color contrast is insufficient between the grey chevron icon in the language button and the white background.
- CP: 1.4.11 · Tipo: CC · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Icons indicating further actions, such as chevrons ( > ), should not fail CC unless they are the only way to identify the control. This will only apply to expandable controls, such as ↓ icons on dropdowns or accordion buttons, because they visually convey the control's expandable state beyond the visible label.

### U28 (fila 96) — Hover indicator contrast
- CP: 1.4.11 · Tipo: CC · Plataforma: Web
- Por cliente: Team: `-` · UTest: `-` · Crownspeak: `-` · Barcelo: `-` · Pros.: `-`
- Approach (Approach to be followed):
> The hover indicator color contrast issue is valid only when there is no other visual indicator i.e. hand poniter. If there is a visual indicator on the mouse pointer, it is not required to flag the hover issue.
>
> El hover visual no necesita cumplir 3:1 pues es solo decorativo o suplementario, porque el puntero ya indica el hover. Pero el hover no puede reducir el contraste necesario del componente ni interferir con otros estados importantes como foco o selección.
- Referencias:
  - https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast#hover-states

### U43 (fila 111) — Uso del color para el diferenciar entre el estado por default y focused
- CP: 1.4.1 · Tipo: Other A11y · Plataforma: Any
- Por cliente: Team: `Valid Bug` · UTest: `Valid Bug` · Crownspeak: `Valid Bug` · Barcelo: `Valid Bug` · Pros.: `Valid Bug`
- Approach (Approach to be followed):
> Reportar como issue cuando el foco se indique solo mediante un cambio de color y el contraste entre el estado default y focused sea menor de 3:1, sin otro indicador visual claro. Ajustar severity a la relacion de contraste.
- Referencias:
  - https://github.com/w3c/wcag/discussions/3018


---
