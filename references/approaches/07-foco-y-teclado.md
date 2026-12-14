# Foco y teclado

Snapshot histórico v9: consultar primero [wiki](../core/wiki-approaches.md). No aplicar como política vigente sin validación.

### CP3 (fila 6) — The 'Clear' button in the 'Cerca offerte' combobox is not operable via keyboard.
- CP: 2.1.1 · Tipo: KB · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `BP / UX` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> The issue is not valid unless the functionality of a clear button is not available using the Backspace keyboard key
- Referencias:
  - https://support.auth0.com/center/s/article/Accessibility-clear-button-is-not-focusable

### CP9 (fila 13) — When the user activates the 'Advisement Name' link, and the new page opens, the focus is lost on the body of the page, instead of placed on the first interactive element.
- CP: 2.4.3 · Tipo: SR · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `N/A` · Barcelo: `N/A` · Pros.: `N/A`
- Approach (Approach to be followed):
> When a new page is loaded, the focus is lost and placed on the body by default.

### CP24 (fila 28) — The container of the content in each tab receives focus.
- CP: 2.4.3 · Tipo: KB · Plataforma: —
- Por cliente: Team: `N/A` · UTest: `N/A` · Crownspeak: `BP / UX` · Barcelo: `N/A` · Pros.: `BP / UX`
- Approach (Approach to be followed):
> No interactive elements placed on the navigation order are no violation
>
> Mientras el orden de tabulación sea lógico no es un fallo, sería una BP
- Referencias:
  - https://github.com/w3c/wcag/issues/4634
  - https://github.com/w3c/wcag/pull/1643
  - https://github.com/w3c/wcag/issues/4634#issuecomment-3323259008


### i10 (fila 241) — Keyboard trap when navigating backward or forward (both ways)
- CP: 2.1.2 · Tipo: KB · Plataforma: Any
- Por cliente: Team: *(vacía)* · UTest: *(vacía)* · Crownspeak: *(vacía)* · Barcelo: *(vacía)* · Pros.: *(vacía)*
- Approach (Approach to be followed):
> Do not evaluate a keyboard trap based on Tab and Shift+Tab as two independent pass/fail directions. Evaluate whether the user has a standard keyboard method or an advised method available to move focus away from the component.
- Referencias:
  - https://www.w3.org/WAI/standards-guidelines/act/rules/a1b64e/proposed/#standard-keyboard-navigation
  - https://www.w3.org/WAI/standards-guidelines/act/rules/a1b64e/proposed/


---
