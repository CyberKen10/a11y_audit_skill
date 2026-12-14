# Formularios, etiquetas y mensajes de error

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

### CP1 (fila 4) — The email field is required, but is not announced as such.
- CP: 4.1.2 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> Only one field in the form does not need to be announced/identified as required.

### CP21 (fila 25) — The instruction "Use the same identity and code as when you log into your Demo Bank mobile bank" is visually displayed above the fields, but it is not referenced by the inputs or by a semantic grouping container. Screen readers do not announce this instruction when entering the fields.
- CP: 1.3.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> instructions above the fields do not need to be announced as they are navigated before reaching the fields

### CP49 (fila 53) — The radio group for selecting languages does not have an accessible name, making it difficult for screen reader users to understand its purpose.
- CP: 1.3.1 · Tipo: SR · Plataforma: —
- Por cliente: Team: `Valid Bug (Medium)` · UTest: `Valid Bug (Medium)` · Crownspeak: `Valid Bug (Medium)` · Barcelo: `Valid Bug (Medium)` · Pros.: `Valid Bug (Medium)`
- Approach (Approach to be followed):
> Group label for radio buttons is required programmatically, so the group label is required to be programmatically associated with the group of controls.
> The radio button group lacks a visual label, so the context will be based on the dialog title and the dialog's purpose. The radio buttons are self-explanatory about their purpose.

### U35 (fila 103) — Error messages association
- CP: 1.3.1 · Tipo: — · Plataforma: Mobile Web
- Por cliente: Team: `Valid Bug (Medium)` · UTest: `Valid Bug (Medium)` · Crownspeak: `Valid Bug (Medium)` · Barcelo: `Valid Bug (Medium)` · Pros.: `Valid Bug (Medium)`
- Approach (Approach to be followed):
> Error messages below the field must be associated with the field in error at least using aria-describedby

### U38 (fila 106) — Asterisk used for footnotes.
- CP: 1.3.1 · Tipo: — · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When double asterisks (**) are used to reference a footnote, any related observations in that context should not be reported as standalone issues.

### UT14 (fila 226) — An asterisk is used to show that a field is required, but the meaning of the asterisk is not provided
- CP: 3.3.2 · Tipo: — · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> This is not a failure as the label is provided (asterisk). See 4791

### U45 (fila 113) — Separating Visual vs Programmatic labels
- CP: 3.3.2, 4.1.2 · Tipo: — · Plataforma: —
- Por cliente: Team: `TBD` · UTest: `Valid Bug (Medium)` · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> 3.3.2 - no visible labels for the controls (design change)
> 4.1.2 - no accessible names for the controls (dev update)

### i11 (fila 242) — Accessible names using placeholders and title
- CP: 4.1.2 · Tipo: SR · Plataforma: Web Desktop /Mobile
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Providing an accessible name through the placeholder or title attribute is not, by itself, an accessibility violation. Even when the browser uses these attributes as a fallback, they can still provide a valid accessible name for the control.
- Referencias:
  - https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/#naming_rule_avoid_fallback

### i14 (fila 245) — Radio buttons group and focus pattern
- CP: 2.4.3 · Tipo: KB · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> For a group of related radio button controls, whether implemented using native HTML radio buttons or an ARIA-based radio group, do not report an issue solely because all radio button options are included in the Tab sequence or because arrow-key navigation is not supported. Report the issue only when the observed group semantic is affected, mostly addressed under 1.3.1.

### i12 (fila 243) — New screen loaded when typing code
- CP: 3.2.2 · Tipo: Other A11y · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Cuando un formulario utiliza varios campos para introducir los dígitos de un código y la introducción del último dígito provoca automáticamente el envío del formulario y la carga de una nueva página, existe un issue de accesibilidad si el usuario no recibe una advertencia previa sobre este cambio de contexto.
- Referencias:
  - https://www.loom.com/share/de6b9fcf3f844d39a2381b70e81b516a


---
