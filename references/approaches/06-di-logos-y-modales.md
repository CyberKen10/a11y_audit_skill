# Diálogos y modales

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

### CP11 (fila 15) — The modal opens without a dialog role, so the screen reader only announces the dialog's name.
- CP: 4.1.2 · Tipo: Voiceover · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Native App - Only alert is announced by default when the native component is used.

### CP13 (fila 17) — The container of the 'Destinazioni' dialog is focused and announced when the button to change the destination is opened, which moves the focus to the entire dialog instead of the first interactive element.
- CP: 2.4.3 · Tipo: KB · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Placing focus on the dialog container or the first interactive element is acceptable, as long as the focus order is not disrupted when the dialog is displayed.
- Referencias:
  - https://scottaohara.github.io/accessible_modal_window/

### U40 (fila 108) — Missing dialog accessible name
- CP: 4.1.2 · Tipo: — · Plataforma: —
- Por cliente: Team: `Valid Bug (Low)` · UTest: `N/A` · Crownspeak: `Valid Bug (Low)` · Barcelo: `Valid Bug (Low)` · Pros.: `Valid Bug (Low)`
- Approach (Approach to be followed):
> Treat missing dialog names as best practice / recommendation, not a default WCAG failure, unless a client standard says otherwise.

### i5 (fila 236) — Android Dialog role and accessible name
- CP: 4.1.2 · Tipo: — · Plataforma: Android
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Debido a las limitaciones de la plataforma Android, no se considera obligatorio que los diálogos expongan programáticamente un rol y un nombre accesible. Aunque el título puede anunciarse mediante PaneTitle, esto no siempre es posible cuando se utilizan componentes que no admiten dicha propiedad. Por este motivo, la ausencia del rol o del nombre accesible del diálogo no se reporta como una incidencia normativa.


---
