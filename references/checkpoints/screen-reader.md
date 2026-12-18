# Checkpoints — Screen Readers Basics (Web)

Distilled from the training doc "Checkpoints Web SC – Screen Readers Basics". Web only (Android/iOS-native items dropped).
Issue format: `(issue-id, "issue", severity)`; best practices: `(id, "best-practice", severity)`. Items typed "best-practice" in the source are not issues (not WCAG failures).

Checkpoints covered: 4.1.2.a, 4.1.2.b, 4.1.2.c, 1.3.2.a, 1.3.1.a, 1.3.1.b, 1.3.1.c (deprecated), 1.3.1.d, 1.3.1.e, 1.3.1.f, 1.1.1.a, 1.1.1.b, 1.1.1.c, 1.1.1.d, 1.1.1.e/f (deprecated), 1.1.1.g, 1.1.1.h, 2.4.4.a, 2.4.6.a, 2.4.6.b, 2.5.3.a, 4.1.3.a, 2.4.2.a.

## Choosing between 4.1.2.a / 4.1.2.b / 4.1.2.c

- **4.1.2.a Name, Role, Value** — name/role/state/value issues on HTML elements or custom components that have an HTML equivalent: links, buttons, checkboxes, radio buttons, selects.
- **4.1.2.b Custom Controls** — name/role/state/value issues on more complex widgets, especially ones matching existing ARIA authoring patterns: tabpanels, dialogs, listboxes, sliders, carousels, etc.
- **4.1.2.c Compatibility** — complex interactions that do NOT have HTML or ARIA widget equivalents and are so broken that breaking them down into individual issues is not effective or productive.

**Shared NOTE (4.1.2.a/b):** ARIA authoring patterns (ARIA attributes and keyboard patterns) are not normative (not required for WCAG conformance). Elements and widgets can meet 4.1.2 without following an ARIA pattern exactly AS LONG AS they provide the needed name, role, values and states for a screen reader user. These may be provided via HTML or ARIA.

**Shared screen reader procedure (4.1.2.a/b/c — screen reader testing REQUIRED):**
1. Sequentially go through all the content in the page.
2. Access all UI components one by one, relying only on the screen reader.
3. Make sure the screen reader correctly conveys for each component:
   - **Role:** button, link, checkbox, radio button, text field, tab, slider, switch, combobox, etc.
   - **Name:** label of a form control or button, name of the tab, label of a checkbox, etc.
   - **Value/state (if applicable):** selected, pressed, disabled, expanded/collapsed, on/off, text field value, slider value, etc.

---

## 4.1.2.a Name, Role, Value

- **SC / level:** 4.1.2 Name, Role, Value — A
- **What it covers:** The name, role and value of UI components (controls) must be programmatically determinable by assistive technologies. Use for HTML elements / custom components with an HTML equivalent (see selector above).
- **How to test:** Manual = same as AT procedure. Screen reader testing required: run the shared procedure above.
- **Issue descriptions:**
  - An AREA element has no text alternative. (alt-text-area-missing, "issue", critical)
  - Nesting an anchor or button inside another anchor or button fails validation and may cause troubles for keyboard and screen reader users. (button-link-nested, "issue", moderate)
  - The button does not have a role. (button-missing-role, "issue", serious)
  - The button is missing an accessible name/label. As a result its functionality or purpose is not conveyed to screen reader users. (button-name-inaccessible, "issue", critical)
  - The button is missing both a role and an accessible name/label. (button-role-name-missing, "issue", critical)
  - The disabled state of an element is not conveyed to screen reader users. (button-state-disabled, "issue", serious)
  - The pressed state of a button is not conveyed to screen reader users. (button-state-pressed, "issue", serious)
  - The selected state of a button is not conveyed to screen reader users. (button-state-selected, "issue", serious)
  - The custom checkbox element is missing a role and/or checked state. (checkbox-missing-role-state, "issue", critical)
  - The control has an incorrect role. (control-incorrect-role, "issue", serious)
  - The control has an incorrect state. (control-incorrect-state, "issue", serious)
  - The control is missing a role. (control-missing-role, "issue", critical)
  - The control is missing a necessary state. (control-missing-state, "issue", serious)
  - The control is missing an accessible name/label. (control-name-inaccessible, "issue", critical)
  - The control is missing both a role and an accessible name/label. (control-role-name-missing, "issue", critical)
  - The disabled state of a control is not conveyed to screen reader users. (control-state-disabled, "issue", serious)
  - The expand/collapse state of a toggle-type element is missing or is used incorrectly. (expand-collapse-state, "issue", serious)
  - Form control is not programmatically associated with its visible label. (form-field-missing-label, "issue", critical)
  - The group of form elements grouped using ARIA role="group" or "radiogroup" has no group-level label (similar to an HTML legend). (form-group-not-labeled, "issue", serious)
  - The form field does not have an explicit or implicit LABEL relationship, nor a title, aria-labelledby, aria-label, or placeholder attribute. (form-label-missing, "issue", critical)
  - The link does not have a role. (link-missing-role, "issue", serious)
  - The link is missing accessible link text. As a result its destination or purpose is not conveyed to screen reader users. (link-missing-text, "issue", critical)
  - The custom radio button element is missing a role and/or selected state. (radio-missing-role-state, "issue", critical)
  - The custom select element is missing required roles and/or states or properties. (select-missing-role-state, "issue", critical)
  - The expand/collapse state of a toggle-type element is missing or is used incorrectly. (state-aria-expanded-missing-incorrect, "issue", serious)
  - The selected state of an element is not conveyed to screen reader users. (state-selected-missing-incorrect, "issue", serious)
  - The sorted state (ascending/descending) of table columns is missing or incorrect. (state-table-sort, "issue", serious)
  - The iframe is missing a title. (title-iframe-missing, "issue", moderate)
- **Best practices (not failures):**
  - aria-not-used (moderate): ARIA should indicate name, role and value for tabs, modals or other dynamic widgets.
  - aria-region-not-labeled (moderate): provide aria-labels for sections with role="region".
  - button-acts-like-link (moderate): use a button to activate scripted functionality (form submission, play/pause, etc.).
  - button-looks-like-link (moderate): if it looks like a button it should act like a button and be a button (or role=button).
  - form-title-duplicates-label (minor): avoid a TITLE that duplicates the LABEL.
  - label-implicit (minor): associate label with explicit for/id.
  - label-orphaned (minor): no orphaned LABEL elements.
  - label-redundant-button (minor): avoid label element/title on an input button that already has a name (from type or value).
  - label-title-only (minor): label fields via implicit/explicit label, aria-label or aria-labelledby (accessible name), not title/aria-describedby (accessible description).
  - link-acts-like-button (moderate): use a link to change focus or go to a new URL.
  - link-looks-like-button (moderate): if it looks like a link it should act like a link (change focus/URL) and be a link (or role=link).
  - name-section (moderate): content sections can benefit from an accessible name, e.g. aria-labelledby on a tabpanel pointing to its tab (the tab itself must have a name).

## 4.1.2.b Custom Controls

- **SC / level:** 4.1.2 Name, Role, Value — A
- **What it covers:** Complex components must meet code specifications appropriate for the platform and facilitate accessibility support with AT. Use for complex widgets / ARIA-pattern widgets (tabpanels, dialogs, listboxes, sliders, carousels…). For links, buttons, checkboxes, radios, selects use 4.1.2.a.
- **How to test:** Manual = same as AT procedure. Screen reader testing required: run the shared procedure. ARIA patterns are not normative (see shared NOTE).
- **Issue descriptions:**
  - The element has an invalid ARIA attribute (a misspelled attribute or one that does not exist). (aria-attribute-invalid, "issue", critical)
  - The element is missing an ARIA attribute that is required for its role. (aria-attribute-missing, "issue", critical)
  - The element's ARIA attribute has an invalid value (a misspelled value or one that is not valid for the attribute). (aria-attribute-value-invalid, "issue", critical)
  - The element's accessible name is missing or is not appropriate for the element's purpose. (aria-name-missing-incorrect, "issue", critical)
  - The element's ARIA role requires that other elements with specific roles be contained within it. At least one child role is missing. (aria-required-child-missing, "issue", critical)
  - The element's ARIA role requires that it be contained inside a parent element with a specific role. The parent role is missing. (aria-required-parent-missing, "issue", critical)
  - The element's role attribute has an invalid value (a misspelled value or one that does not exist). (aria-role-invalid, "issue", critical)
  - The element's role is missing or is not appropriate for the element's function. (aria-role-missing, "issue", critical)
  - The element has missing or incorrect states or properties that are necessary for screen reader users to interact with or understand the content conveyed by the element. (aria-state-property-missing, "issue", critical)
  - The element appears and functions like an accordion (show/hide toggles) but is missing required ARIA role(s) and/or attribute(s). (custom-accordion, "issue", serious)
  - The breadcrumb region is missing required ARIA role(s) and/or attribute(s). (custom-breadcrumb, "issue", moderate)
  - The state of the currently displayed carousel slide is indicated visually, but this is not conveyed to screen reader users. (custom-carousel-current, "issue", moderate)
  - The total number of slides in the carousel is indicated visually, but this is not conveyed to screen readers users. (custom-carousel-number, "issue", moderate)
  - The element appears and functions like a combobox but is missing required ARIA role(s) and/or attribute(s). (custom-combobox, "issue", critical)
  - The element appears and functions like a date picker but is missing required ARIA role(s) and/or attribute(s). (custom-date-picker, "issue", critical)
  - The element appears and functions like a modal dialog but is missing required ARIA role(s) and/or attribute(s). (custom-dialog, "issue", moderate)
  - The element appears and functions like a grid widget but is missing required ARIA role(s) and/or attribute(s). (custom-grid, "issue", critical)
  - The element appears and functions like a listbox but is missing required ARIA role(s) and/or attribute(s). (custom-listbox, "issue", critical)
  - Site navigation or application-style menu is missing required roles and/or attributes. (custom-navigation, "issue", critical)
  - The element appears and functions like a progressbar but is missing required ARIA role(s) and/or attribute(s). (custom-progressbar, "issue", critical)
  - role="application" is used inappropriately. (custom-role-application, "issue", critical)
  - The element appears and functions like a slider but is missing required ARIA role(s) and/or attribute(s). (custom-slider, "issue", critical)
  - The element appears and functions like a switch but is missing required ARIA role(s) and/or attribute(s). (custom-switch, "issue", critical)
  - The element appears and functions like a tab/tabpanel interface but is missing required ARIA role(s) and/or attribute(s). (custom-tabs, "issue", moderate)
  - The element appears and functions like a toolbar but is missing required ARIA role(s) and/or attribute(s). (custom-toolbar, "issue", critical)
  - Tooltip content is not accessible to screen readers. (custom-tooltip, "issue", critical)
  - The element appears and functions like a treeview but is missing required ARIA role(s) and/or attribute(s). (custom-treeview, "issue", critical)
  - The element functions as if it has two roles. Elements are allowed to have only one functioning role. (dual-role, "issue", serious)
- **Best practices (not failures):**
  - aria-custom-button-spacebar (serious): a custom role="button" should activate with Enter and Spacebar like a native button.
  - aria-not-used (moderate): use ARIA for name/role/value of tabs, modals and other dynamic widgets.

## 4.1.2.c Compatibility

- **SC / level:** 4.1.2 Name, Role, Value — A
- **What it covers:** Features and components must be compatible with assistive technologies. Only for complex interactions with no HTML/ARIA widget equivalent that are so broken that itemizing individual issues is not effective or productive.
- **How to test:** Manual = same as AT. Screen reader testing required: shared procedure.
- **Issue descriptions:**
  - Custom user interface component is not compatible with AT (see issue Details for more info). (custom-not-compatible, "issue", critical)
- **Best practices:** none.

---

## 1.3.2.a Reading Order

- **SC / level:** 1.3.2 Meaningful Sequence — A
- **What it covers:** When the meaning of content depends on the order in which it is read, the reading order must be programmatically determinable by AT. Also covers screen reader focus management (lost focus, modals, hidden content).
- **How to test (AT):** If dynamic content is present, screen reader testing is REQUIRED; highly recommended in all scenarios.
  1. With NVDA, start at the top of the page (or tested portion) and browse down with the Down Arrow key.
     - Reading order of static content is consistent with the intended meaning.
     - Content meant to be hidden from all users is hidden from the screen reader.
  2. Back at the top, browse to controls that add or delete content; activate each.
     - Reading order of the new content is logical within the workflow of the page interactions.
     - For modals: open the modal and ensure screen reader browsing is kept inside the modal while it is open.
- **Notes / not-an-issue:**
  - To require focus/browsing containment, an element must be truly "modal": while open, users cannot interact with content outside it (outside content typically obscured or dimmed). Popups, tooltips or other overlays often do not meet the definition of "modal", so keyboard and screen reader focus are NOT required to be kept within them when they are not truly modal.
- **Issue descriptions:**
  - Screen reader focus is lost or placed on the wrong element during user interaction, content refresh or update, or other reason. (focus-lost-screen-reader, "issue", serious)
  - When the modal dialog is activated, screen reader focus is not placed on/in it. (focus-modal-none-screen-reader, "issue", serious)
  - When the modal dialog or similar element is closed, screen reader focus is not returned to the triggering element. (focus-modal-not-returned-screen-reader, "issue", serious)
  - Screen reader focus does not follow visual focus or move to the intended target, such as with a "return to top" control. (focus-not-moved-screen-reader, "issue", moderate)
  - Screen reader focus falls on an interactive element that is hidden or empty. (focus-on-hidden-item-screen-reader, "issue", serious)
  - The correct reading order of dynamically changed content is not programmatically determinable by screen readers. (new-content-bad-location, "issue", serious)
  - Screen readers can read content outside the modal dialog. (reading-order-browse-outside-modal, "issue", serious)
  - Static text displayed and screen reader announcement do not match and the intended meaning of the content is changed. (reading-order-content-mismatch, "issue", critical)
  - Informative (static) content is not readable by a screen reader. (reading-order-content-skipped, "issue", critical)
  - The reading order does not make sense when CSS is disabled. (reading-order-css-dependent, "issue", critical)
  - Content that is intended to be hidden from all users is readable with a screen reader. (reading-order-hidden-content, "issue", serious)
  - The reading order of the layout table does not make sense when linearized. (reading-order-layout-table-non-linear, "issue", critical)
  - The screen reader reading order of the content changes the intended meaning of the content. (reading-order-not-logical, "issue", critical)
  - aria-hidden="true" is used on informative content making it inaccessible to assistive technology. (semantic-hidden, "issue", critical)
- **Best practices (not failures):**
  - new-content-modal-not-announced (serious): content in a newly opened modal is automatically announced.
  - new-content-not-announced (serious): new content is automatically announced.
  - reading-order-footnote (moderate): link from footnote reference to footnote content.
  - reading-order-footnote-return (minor): return-to-trigger link from footnote.
  - reading-order-visual-order-mismatch (serious): reading order and visual order should match.

---

## 1.3.1.a Semantics

- **SC / level:** 1.3.1 Info and Relationships — A
- **What it covers:** Information, structure and relationships presented visually must be conveyed programmatically or in text; semantic elements must be used for their meaning, not appearance. Catch-all for 1.3.1 issues NOT covered by the tables (1.3.1.b), group labels (1.3.1.d), headings (1.3.1.e) or lists (1.3.1.f) checkpoints — log those under their own checkpoint.
- **How to test:** Use a screen reader to evaluate these failure scenarios (all relevant to screen reader users):
  - Info/structure/relationship presented visually (visual relationship, color + contrast, other visual cue) but not conveyed programmatically or in text. Examples:
    - Chat UI: who a comment is from is only shown by the shape/color of the chat bubble "pointing" to a participant.
    - Blog comment replies shown only by indentation, with no list markup, heading markup or text conveying the relationship.
    - Difference between two elements conveyed by color with enough contrast to pass 1.4.1 Use of Color, but the difference is not conveyed to screen readers.
  - Text visually shown as deleted or inserted not identified for screen readers programmatically or in text.
  - Incorrect ARIA landmark or HTML sectioning element used.
  - Missing `<blockquote>` for block quotations.
  - Semantic markup used for visual purposes that misrepresents meaning/structure/relationships.
  - role="presentation" on content that conveys semantic information.
  - MAIN NAVIGATION area missing semantics conveying its structure. Acceptable ways: list markup, headings, role="navigation", `<nav>`, menu with menuitem(s), menubar with menuitem(s).
- **Notes:** SC 1.3.1 allows "programmatically determined **or available in text**" — do not forget the "...or in text" part.
- **Issue descriptions:**
  - Information, structure, or relationship is presented visually but is not conveyed programmatically or in text. (info-relationship-visual-only, "issue", critical)
  - The element is a quotation, but is not marked as such. (quotation-not-indicated, "issue", moderate)
  - Text that is shown visually as being deleted or inserted is not identified for screen readers either programmatically or in text. (semantic-del-ins-missing, "issue", serious)
  - Incorrect semantic markup is used. (semantic-incorrect, "issue", serious)
  - Semantic markup has been used inappropriately and misrepresents the meaning, structure, or relationships of the content. (semantic-markup-used-for-presentation, "issue", serious)
  - A visual group of navigation links is not marked up semantically to convey their relationship. Some possible solutions include using list(s), role of navigation, nav element, headings, menu or menubar. (semantic-nav, "issue", moderate)
  - role="presentation" or "none" is used on content that conveys semantic information, so the semantic information is not conveyed. (semantic-role-presentation, "issue", critical)
  - USER AGENT: Use of DEL or INS element is not supported by all screen readers. (user-agent-semantic-del-ins, "issue", serious)
- **Best practices (not failures):**
  - form-error-not-associated (serious): error messages programmatically associated with their field.
  - instructions-not-associated (serious): extra instructions/descriptions programmatically associated with the control.
  - nav-sections-not-identified (moderate): with multiple navigation regions, give each an aria-label.
  - semantic-del-ins-plus-text (moderate): add text (visible or SR-only) in addition to DEL/INS.
  - semantic-strong-or-emphasis-not-used (minor): prefer STRONG/EM over B/I.

## 1.3.1.b Data Tables

- **SC / level:** 1.3.1 Info and Relationships — A
- **What it covers:** Data cells must be explicitly associated with header cells for data tables; descriptive captions/summaries may be provided where appropriate.
- **How to test (manual):**
  1. Find content that visually looks like a table.
  2. Decide: presentation (layout) table or data (tabular) table.
     - **Presentation tables:** ensure no th, caption or summary elements, and no scope or headers attributes.
     - **Data tables:**
       - Most two-dimensional tables with at least three columns need both column and row headers. Ask: reading down a column with a screen reader, would you need the first cell of that row to understand what the cell relates to?
       - Cells acting as headers (USUALLY, but not always, bold, centered, top row and/or first column) are `th`.
       - Complex tables (grouped/merged headers, merged data cells, or more than two levels of headers in a dimension) require additional semantics (headers + id).
  - Tools: ANDI, Paul Adam Tables bookmarklet, Chrome DevTools Accessibility pane, Firefox Accessibility Inspector, Web Developer extension (Outline > Show Element Tag Names / Outline Table Cells — only reveals HTML `<table>`).
- **How to test (AT, optional — useful for complex tables):**
  - NVDA: T cycles tables; Up/Down arrows move through cells; Ctrl+Alt+Arrow keys move cell to cell (same as JAWS).
  - JAWS: T cycles tables; Ctrl+Alt+Arrows move cell to cell; Ctrl+Alt+Numpad 5 reads row/column headers for current cell.
  - VoiceOver: VO+Arrows; column headers announced automatically if correct; does not read row headers (gives row number); VO+C reads column header. Note: VoiceOver has difficulty with spanned row/column headers and when the top-left cell is empty, often reading incorrect headers.
- **Pass / not-an-issue:**
  - role="presentation"/"none" on a layout table is a recommended best practice; NOT a failure if absent.
  - scope is not required for tables with simple row and/or column headers; NOT a failure if absent.
  - Empty table header cells are not a failure.
  - A simple display of name/value pairs (e.g. "Policy Number: AB-782-YZ") is not required to be a data table; divs, spans, a list or a layout table are fine.
- **Issue descriptions:**
  - Data is arranged visually like a data table, but the screen reader does not read the required header cells along with the individual pieces of data content. (data-table-headers, "issue", critical)
  - The content visually appears to be a data table but is not marked up as one. (semantic-data-table, "issue", critical)
  - The data table has missing or incomplete header cell markup. (semantic-data-table-headers, "issue", critical)
  - The headers + id association is not correct. (table-complex-association-incorrect, "issue", serious)
  - A table is complex and does not use the headers + id method to mark up column and row header cells. (table-complex-no-header-associations, "issue", critical)
  - The first row of the table acts more like a caption for the table than an actual header row. (table-data-headers-captiony, "issue", serious)
  - More than one table element is used to create a single table so header and data cell association is not correct and table navigation is broken. (table-data-multiple-combined, "issue", critical)
  - A data cell is inappropriately marked as a table header cell. (table-data-not-header, "issue", serious)
  - Layout table uses data table markup: TH or CAPTION elements or SUMMARY, HEADERS, or SCOPE attributes. (table-layout-header-markup, "issue", serious)
  - The table uses the scope attribute incorrectly. (table-simple-scope-incorrect, "issue", critical)
  - The scope attribute value is not a valid value. Valid values are row, col, rowgroup, or colgroup. (table-simple-scope-invalid, "issue", critical)
  - The scope attribute is used on TD elements. This is obsolete. Use a TH element instead. (table-simple-scope-on-td, "issue", moderate)
- **Best practices (not failures):** table-caption-not-associated (minor, use caption); table-complex-multiple-associations (minor, with headers+id avoid scope); table-complex-simplify (moderate, split complex tables); table-data-nested (moderate, avoid nested tables); table-data-summary-caption (minor, summary ≠ caption); table-layout-improper-role (moderate, role=presentation/none on layout tables); table-layout-use-css (minor, avoid layout tables); table-name-value-pairs (moderate, name/value pairs MAY be a data table); table-simple-headers-unscoped (minor, tables with both row and column headers should use scope on each header).

## 1.3.1.c Programmatic Labels — **Deprecated** (skip).

## 1.3.1.d Group Related Form Elements

- **SC / level:** 1.3.1 Info and Relationships — A
- **What it covers:** For groups of related controls where individual labels don't provide sufficient description, a group label must be provided and programmatically associated.
- **How to test (manual; screen reader optional, same method):**
  1. Locate form controls that visually have a group label (e.g. radio group with a label above).
  2. Determine whether the purpose of individual fields **cannot** be determined without the group label.
     - Most important for related radio buttons and checkboxes. Most commonly the individual label doesn't convey the group context, so the group label must be programmatically associated.
     - Less commonly, individual radio/checkbox labels include clear instructions or distinct selections — then the group label (if present) is NOT required to be associated.
     - Rare for other controls (text fields). Example where required: multiple address groups ("shipping" vs "billing") — group label needed to know which group "street address"/"city" belongs to.
  3. For groups that need it, confirm one of:
     - `<fieldset>` + `<legend>` (DOM inspector or Forms bookmarklet), or
     - container with role="group" OR role="radiogroup" AND aria-labelledby pointing to the group label's ID OR aria-label containing the group label (ARIA bookmarklet).
- **Issue descriptions:**
  - The group label is not programmatically associated with its checkboxes. The purpose of individual checkboxes in the group cannot be understood without the group label. (label-group-checkboxes-not-associated, "issue", serious)
  - The group of form controls is not associated with its group label. The purpose of individual controls in the group cannot be understood without the group label. (label-group-not-associated, "issue", serious)
  - The group label is not associated with its group of radio buttons. The purpose of individual radio buttons in the group cannot be understood without the group label. (label-group-radio-not-associated, "issue", serious)
- **Best practices:** legend-missing (minor): each FIELDSET should have a LEGEND.
- **Related:** an ARIA role="group"/"radiogroup" with no group-level label is logged under 4.1.2.a (form-group-not-labeled).

## 1.3.1.e Headings

- **SC / level:** 1.3.1 Info and Relationships — A
- **What it covers:** Headings used to describe sections of content must be semantically identified as such, with levels conveying hierarchy. (Whether headings are descriptive → 2.4.6.a.)
- **How to test (manual):**
  1. Find text that looks and functions as a heading.
  2. Every element functioning as a heading is marked as a heading.
  3. Heading levels properly convey the structural hierarchy.
  4. Content that does not function as a heading for other content is not marked as a heading.
  - Tools: ANDI, Paul Adam Headings bookmarklet, Chrome/Firefox accessibility inspectors, Web Developer (Outline > Outline Headings).
- **How to test (AT, optional):** NVDA/JAWS: H cycles headings, 1–6 jump by level; NVDA+F7 elements list of headings (JAWS: Insert+F6). VoiceOver: VO+Command+H. Every element functioning as a heading must be spoken as a heading.
- **Pass / not-an-issue:**
  - Headings must function as headings for other content — big bold text isn't always a heading.
  - There does not always have to be content between headings; a nested heading may immediately follow a heading.
  - Skipping heading levels is NOT a failure.
  - Multiple h1s is not necessarily a failure.
  - Although rare, not every screen has to have an h1 — or any headings.
  - To fail, levels must be out of order so the relative hierarchy is misrepresented, e.g.:
    - an h2 follows an h4 where the h2 is clearly meant to be a subheading of the h4;
    - two headings that look/function at the same level, but the second is marked as a subheading of the first;
    - two headings where the second looks/functions as a subheading of the first, but both are the same level.
  - Failure example: h1 My Computer Store → h5 Products → h2 Desktop computers → h2 Laptop computers → h2 Contact Us.
- **Issue descriptions:**
  - Heading levels are out of order in such a way that the structure of the content is not properly conveyed. (heading-level-order, "issue", serious)
  - Text appears and functions like a section heading but is not marked up as such. (semantic-heading, "issue", serious)
  - Text that does not serve as a section heading is inappropriately coded as a heading. (semantic-heading-misused, "issue", serious)
  - (semantic-heading-mobile, "issue", moderate) — same text, mobile variant.
- **Best practices (not failures):** heading-empty (minor, avoid empty headings); heading-level-increase (moderate, don't skip levels); heading-multiple-h1s (minor, one H1); heading-no-h1 (moderate, at least one H1); heading-none (serious, each page should have headings).

## 1.3.1.f Lists

- **SC / level:** 1.3.1 Info and Relationships — A
- **What it covers:** Lists must be semantically identified as such (programmatically or in text), with the correct list type.
- **How to test (manual):**
  1. Find text that visually looks like a list (connected items, typically one below the other, often but not always with bullets/numbers/letters).
  2. List structure MAY be conveyed by text (actual text numbers, or alt text of an image) without `<ul>/<li>` markup.
  3. For lists NOT conveyed by text, check markup (Lists bookmarklet or Inspect): `<ul>/<li>`, `<ol>/<li>`, `<dl>/<dt>`, OR role="list" + role="listitem" (ARIA only has one, unordered, list type).
  4. Correct type: `<ul>` order doesn't impact meaning; `<ol>` order impacts meaning; `<dl>` term + one or more descriptions (terms/definitions, Q&A, categories/topics…).
  5. List markup is not used on text that is not functionally a list.
- **How to test (AT, optional):** with a screen reader, visual lists are read as lists, type is appropriate, non-lists aren't read as lists.
- **Pass / not-an-issue:**
  - Per HTML spec a list may contain zero or more items — a list with zero or one item is acceptable.
  - No list markup required: "I bought 3 things today: 1. bread, 2. butter, 3. eggs." / "…bread, butter, and eggs." / items on separate lines each prefixed with a text number "1. bread / 2. butter / 3. eggs" (numbers in text meet the bare minimum of 1.3.1).
  - List markup REQUIRED: items on separate lines with no text numbers/bullets (only visual presentation indicates the list).
- **Issue descriptions:**
  - The description list is not marked up properly. (semantic-description-list, "issue", serious)
  - Content appears like a list but is not marked up as such. (semantic-list, "issue", serious)
  - The nested list is not marked properly. (semantic-list-nested, "issue", serious)
  - The list or list item is not marked up properly. (semantic-list-or-item, "issue", serious)
  - List element has direct children that are not allowed inside UL or OL elements. Lists must only directly contain LI, SCRIPT, or TEMPLATE elements. (semantic-list-unallowed-children, "issue", moderate)
  - Content is not a list but it is marked as such. (semantic-list-used-for-presentation, "issue", moderate)
- **Best practices:** none.

---

## 1.1.1 Alternative Text — shared notes

- **Automated note:** if an `<img>`, `<svg>` or role="img" element is missing a programmatic text alternative, axe-core rules create an issue under **1.1.1.b** by default. Testers MAY move it to a more relevant 1.1.1 checkpoint depending on the image type, and pick the matching issue description / remediation.
- **alt is not the only way** to give an accessible name: aria-label, aria-labelledby (pointing to ID of descriptive text), CSS clipped text, title. For active images these can be on the image or on the control containing it.
- `<canvas>` used to display images must have role="img" and a text alternative via aria-label or aria-labelledby pointing to text inside the `<canvas>`.
- Screen readers: NVDA **G** cycles graphics; VoiceOver **VO+Command+G**.
- Tools: ANDI, Paul Adam Images bookmarklet, Chrome/Firefox accessibility inspectors, Web Developer (Images > Display Alt Attributes; Information > Display Title Attributes).
- Reference: W3C "A Simple Alt Text Decision Tree".
- Common best practices (not failures): alt-text-image-text-mismatch (minor, alt should include exact embedded text); alt-text-too-long (minor, < 150 characters); alt-text-trademark (minor, represent ™/℠/®/© embedded in image); alt-text-verbose (minor, succinct).

## 1.1.1.a Alternative Text (Active Images)

- **SC / level:** 1.1.1 Non-text Content — A
- **What it covers:** Linked/functional images must have a text alternative serving the same purpose and presenting the same information as the image.
- **How to test:** Locate each image that can be activated: images inside a link, images inside a button, `<area>` elements, `<input type="image">`. Ensure an appropriate text alternative. Screen reader optional (NVDA G / VO+Cmd+G): each image link's text alternative describes the same purpose/information.
- **Notes:**
  - If the image is the only element providing the control's accessible name, its alternative must describe the destination, purpose or function of the control.
  - If the control also contains text, one of: (a) image alt + text content together convey the control's purpose; or (b) the image is redundant with the text and therefore "decorative" → assess under 1.1.1.d instead.
  - Reality Check: replace the active image with its text alternative — you still understand the control's destination/purpose/function.
  - Best practice: if meaningful text is embedded in the active image, the alternative should contain that exact text.
- **Issue descriptions:**
  - The image is changing dynamically but the text alternative doesn't correspond to the active image displayed. (alt-text-dynamic-image-inconsistent-active, "issue", serious)
  - The text alternative does not contain the essential text in the active image, and therefore does not present the same information as the image. (alt-text-essential-image-text-active, "issue", serious)
  - The text alternative does not serve the same purpose as the image. (alt-text-inconsistent, "issue", serious)
  - The text alternative for the active image is missing. (alt-text-missing-active, "issue", critical)
  - A server-side image map is missing an equivalent set of text links and/or text alternative to alert the user that these links are available. (image-map-equivalent, "issue", critical)
- **Best practices:** common set above, plus alt-text-redundancy-adjacent-link (minor, alt shouldn't duplicate adjacent link text for same destination — stutter) and alt-text-redundancy-link-text (minor, alt of image inside link/button shouldn't duplicate its text; alt should be null).
- **Related:** `<area>` with no text alternative → 4.1.2.a (alt-text-area-missing); non-unique image-map area alternatives → 2.4.4.a.

## 1.1.1.b Alternative Text (Informative Images)

- **SC / level:** 1.1.1 Non-text Content — A
- **What it covers:** Images that convey content (non-active/non-functional) must have a text alternative serving the same purpose and presenting the same information. Default bucket for axe missing-alt issues.
- **How to test:** Locate each informative image; ensure an appropriate alternative. Screen reader optional (NVDA G / VO+Cmd+G).
- **Notes:**
  - If the image's information is provided elsewhere on the page in real text, it is permissible to treat it as redundant/decorative → 1.1.1.d.
  - Reality Check: replacing the image with its alternative still gives access to all meaningful information.
  - Best practice: alternative contains exact embedded meaningful text.
- **Issue descriptions:**
  - The text alternative does not present the same information as the image. (alt-text-different, "issue", serious)
  - The image is changing dynamically but the text alternative doesn't correspond to the informative image displayed. (alt-text-dynamic-image-inconsistent, "issue", serious)
  - The text alternative does not contain the essential text in the informative image, and therefore does not present the same information as the image. (alt-text-essential-image-text, "issue", serious)
  - The text alternative for the informative image is missing. (alt-text-missing, "issue", critical)
- **Best practices:** common set.

## 1.1.1.c Alternative Text (Complex Images)

- **SC / level:** 1.1.1 Non-text Content — A
- **What it covers:** Images too complex to describe in a short alternative (~150 characters) need a short alternative AND an extended (long) description.
- **How to test:**
  1. Locate each complex image (cannot be accurately described in ~150 characters or less).
  2. Ensure a short text alternative briefly describes it.
  3. Ensure a full (long) description is provided. Valid options: in the page context itself; a button that expands a collapsed region with it; a button opening a dialog with it; a normal text link to it on another page.
  - Screen reader optional: cycle images (NVDA G / VO+Cmd+G); if the short alt isn't sufficient, ensure a long description exists via one of the options above.
- **Notes / not-an-issue:**
  - Ideally the short alternative references where the full description is; NOT a failure if it doesn't.
  - If the complex image is interactive, you must understand the information provided by the interaction to judge whether the alternative is adequate.
  - Short alternative required (e.g. for `<canvas>`: role="img" with aria-label/aria-labelledby and text within the canvas). Best practice: aria-describedby pointing to the long description for `<canvas>`.
  - Reality Check: replacing the image (and its interactions) with the short alternative + long description still gives all meaningful information.
- **Issue descriptions:**
  - The complex image is missing both short and detailed text alternatives. (alt-text-complex-missing, "issue", critical)
  - The detailed textual description of the complex image is not adequate to convey its full meaning. (alt-text-longdesc-inadequate, "issue", serious)
  - The detailed textual description of the complex image is missing. (alt-text-longdesc-missing, "issue", critical)
  - A short text alternative for a complex image is missing. (alt-text-short-text-missing, "issue", serious)
  - The short text alternative for the complex image is not appropriate or meaningful. (alt-text-short-text-not-meaningful, "issue", serious)
- **Best practices:** alt-text-too-long, alt-text-trademark, alt-text-verbose.

## 1.1.1.d Alternative Text (Decorative Images)

- **SC / level:** 1.1.1 Non-text Content — A
- **What it covers:** Images that do not convey content, are decorative, or whose content is already conveyed in text must be coded to be ignored by AT.
- **How to test:** Locate each decorative/redundant/unimportant image; ensure AT ignores it. Screen reader optional (NVDA G / VO+Cmd+G): decorative images are skipped (empty alt or CSS).
- **Pass (valid ways to hide):**
  - CSS background image.
  - `<img>` with empty alt (alt="") and no title attribute.
  - `<img>` with role="none", role="presentation" or aria-hidden="true".
  - `<svg>` or icon font with aria-hidden="true".
- **Issue descriptions:**
  - The decorative image is not hidden from screen readers. (alt-text-decorative, "issue", moderate)
  - The decorative image is not hidden from screen readers. (alt-text-decorative-inappropriate, "issue", moderate)
- **Best practices:** alt-text-redundancy (minor, alt shouldn't duplicate adjacent text); alt-text-redundancy-adjacent-link (minor); alt-text-redundancy-link-text (minor, alt should be null when duplicating link/button text).

## 1.1.1.e Alternative Text (CSS Images) — **Deprecated** (skip).
## 1.1.1.f Alternative Text (Input Images) — **Deprecated** (skip).

## 1.1.1.g Alternative Text (Captcha)

- **SC / level:** 1.1.1 Non-text Content — A
- **What it covers:** CAPTCHAs must have a text alternative describing the purpose of the CAPTCHA, and an alternate form using a different modality (must not rely on a single sense).
- **How to test:**
  1. Locate the CAPTCHA image.
  2. Ensure an appropriate short text alternative describing the purpose of the CAPTCHA.
  3. Ensure an option to complete it without vision (usually audio CAPTCHA; other modalities acceptable).
  - Screen reader optional (NVDA G / VO+Cmd+G), same checks.
  - Reality Check: eyes closed, using screen reader and keyboard alone, you can complete the CAPTCHA via the non-visual option.
- **Notes:** The text alternative is NOT for each CAPTCHA image (that would make it solvable by robots); it describes the overall purpose of the CAPTCHA.
- **Issue descriptions:**
  - The text alternative for the CAPTCHA image does not describe its purpose. (alt-text-inappropriate-captcha, "issue", serious)
  - The text alternative for the CAPTCHA image is missing. (alt-text-missing-captcha, "issue", serious)
  - There is only one option for the CAPTCHA task and it requires vision to complete it successfully. (captcha-requires-vision, "issue", critical)
- **Best practices:** alt-text-too-long, alt-text-trademark, alt-text-verbose.

## 1.1.1.h Alternative Text (Audio or Video)

- **SC / level:** 1.1.1 Non-text Content — A
- **What it covers:** Text alternatives must identify the purpose/topic of video or audio content.
- **How to test:** Locate the media; ensure a short description (title, heading, sentence or link text) identifies its topic. Screen reader optional: NVDA **O** (objects) / VoiceOver VO+Command+O; each audio/video has a text alternative describing it and/or giving its title.
  - Reality Check: I know (at a high level) the topic of the media before I play it.
- **Issue descriptions:**
  - The text alternative is not appropriate. (alt-text-inappropriate, "issue", serious)
  - There is no text alternative to describe the media file. (alt-text-missing-media-file, "issue", serious)
- **Best practices:** common set.

---

## 2.4.4.a Link Purpose (In Context)

- **SC / level:** 2.4.4 Link Purpose (In Context) — A
- **What it covers:** Each link's purpose must be understandable from the link text alone, or from link text + programmatic context, unless ambiguous to users in general.
- **How to test (manual):**
  1. Identify all links.
  2. Find links that meet NEITHER: (a) visible link text (or alt of image link / image map area) alone describes the purpose; (b) that text plus the text in the same sentence, paragraph, list item, table cell, or the cell's table header describes it.
  3. For those, check the accessible name to see if visible text was supplemented by ARIA, title or screen-reader-only text.
  4. **Exception:** purpose ambiguous to users in general (e.g. intentionally unknown/obscured, as in a game).
- **How to test (AT, optional):**
  1. NVDA (NVDA+F7) or JAWS (Insert+F7) links list: does each link text alone describe its purpose?
  2. For links that don't: Tab to it — contextual info should be announced if title/ARIA is used; otherwise read the immediate context (sentence, paragraph, list item, associated row/column headers) with SR keys.
- **Notes:**
  - Apply 2.4.4.a to controls that FUNCTION as navigation links (navigate within the same page/screen or to another page/screen) even if role is "button" or missing.
  - Apply 2.4.6.b to non-link controls even if they have a link role or are missing a role.
  - Ways to supplement link text: aria-label (on `<a>` or its image; replaces other link text); aria-labelledby (replaces link text); aria-describedby (supplements, does not replace); CSS clipped text inside `<a>`; LEAST PREFERRED: title (supplements, but most screen readers only read it when tabbing, not arrowing — strongly discouraged).
- **Issue descriptions:**
  - The text alternative for each area of the image map is not unique. (alt-text-image-map-nonunique, "issue", serious)
  - The purpose of the link is not clear within its programmatically determined link context. (link-purpose-unclear, "issue", serious)
  - Multiple links with identical link text but different destinations are present, and the purpose of each link is not clear within its programmatically determined link context. (link-purpose-unclear-multiple, "issue", serious)
- **Best practices:** link-purpose-unidentifiable-from-text (moderate): link text should be clear from the text alone (better than relying on context, though context is allowed by 2.4.4).

## 2.4.6.a Descriptive Headings

- **SC / level:** 2.4.6 Headings and Labels — AA
- **What it covers:** Headings must be informative.
- **How to test:** Locate all text functioning as a heading; each must clearly describe its section's content and give an effective overview of the content and its organization. Screen reader optional (same method).
- **Not-an-issue / notes:**
  - Does not require a screen to have headings; only that headings provided are descriptive.
  - Proper heading markup is 1.3.1.e.
  - An empty heading element is NOT a failure of this checkpoint.
- **Failure examples:** Bob's Used Cars H1 "Come on down!" (doesn't convey used car sales); movie review page with multiple "Movie" headings; recruiter page with every job's H3 "Open Position"; restaurant H3s fine visually but accessible names overwritten with aria-label="meal 1", "meal 2"…
- **Issue descriptions:**
  - The heading does not describe the topic or purpose of the content that follows it. (heading-not-descriptive, "issue", moderate)
- **Best practices:** none.

## 2.4.6.b Descriptive Labels

(Appears twice in the source with identical content.)
- **SC / level:** 2.4.6 Headings and Labels — AA
- **What it covers:** Labels identifying components (form controls, interactive components, iframes) must be descriptive.
- **How to test (manual and/or AT, either or both):**
  1. For each form control / interactive component:
     - it has a visible text OR graphic label describing its purpose;
     - its accessible name also describes its purpose;
     - if there is NO visible label, log under **3.3.2.a** (not here).
  2. For controls repeated on the screen (multiple "delete"/"purchase" buttons), confirm the label has additional context about what is deleted/purchased via: the accessible name itself; an accessible description (aria-describedby or title); a programmatically associated table header; a fieldset legend; the accessible name of a semantic grouping (HTML sectioning element or ARIA landmark); the accessible name of a `<video>` element for controls inside it.
  3. For each iframe/frame, the title or aria-label describes its purpose.
  - With a screen reader on, confirm each label has enough context. Tools: Chrome/Firefox accessibility inspectors.
- **Notes:**
  - Apply 2.4.6.b to non-link controls even with link role or no role; apply 2.4.4.a to controls that function as navigation links even if role is "button" or missing.
  - An icon MAY serve as a label (magnifying glass = search, hamburger = menu, gear = settings, trash can = delete/view trash depending on context; just examples).
- **Issue descriptions:**
  - Multiple controls have the same labels/names but perform different actions. This is not conveyed via text associated with individual controls. (buttons-confusing, "issue", serious)
  - The label does not convey the purpose of the control. (label-not-descriptive, "issue", serious)
  - The programmatic label does not convey the purpose of the control. The programmatic label and visual label do not convey consistent information. (label-programmatic-not-descriptive, "issue", serious)
  - The visible label does not convey the purpose of the control. The programmatic label and visual label do not convey consistent information. (label-visible-not-descriptive, "issue", serious)
  - The iframe's title is not unique - another iframe on the same page has the same title. (title-iframe-duplicate, "issue", moderate)
  - The title for the iframe is not meaningful. (title-iframe-not-meaningful, "issue", moderate)
- **Best practices:** button-value-text-mismatch (minor): button's programmatic name and visible text should be identical.
- **Related:** iframe missing title → 4.1.2.a (title-iframe-missing).

## 2.5.3.a Label in Name

- **SC / level:** 2.5.3 Label in Name — A
- **What it covers:** For UI components with a label that includes text or an image of text, the accessible name must match or include the visible label text.
- **How to test (manual; screen reader NOT applicable, speech input testing optional):**
  1. For every control with a visible text / image-of-text label, compare its accessible name with the visible text.
  2. The entire visible label is EITHER an exact match of the accessible name OR contained within it (same order as visually presented, no words inserted in between).
  - Tools: Chrome/Firefox accessibility inspectors.
- **Notes:**
  - Applies ONLY to controls with a visible text or image-of-text label.
  - When a text field's placeholder is its only programmatic label, treat the placeholder as its visible label.
  - If a control with a visible text label fails 4.1.2.a because the label isn't programmatically associated, it ALSO fails 2.5.3.a (no accessible name for the label to be in).
  - Best practice (not requirement): visible label text at the start of the accessible name.
- **Issue descriptions:**
  - Accessible name contains the visible label text, but one or more other words is interspersed in the label. (speech-accessible-name-interspersed, "issue", serious)
  - Accessible name does not contain the visible label text. (speech-accessible-name-mismatch, "issue", serious)
  - The visible label is not in the accessible name because the label is not associated with the control. (speech-accessible-name-missing, "issue", serious)
  - Accessible name contains the visible label text, but the words of the visible label are not in the same order as they are in the accessible name. (speech-accessible-name-order, "issue", serious)
- **Best practices:** speech-accessible-name-other-words-before (moderate): accessible name should begin with the visible label text.

## 4.1.3.a Status Messages

- **SC / level:** 4.1.3 Status Messages — AA
- **What it covers:** Status messages must be programmatically determinable through role or properties so AT can present them without receiving focus.
- **How to test:**
  1. Identify status messages that can appear. A status message is a change in content that:
     - informs on success/results of an action ("Request submitted"), waiting state (loading indicator), progress of a process (download indicator), or existence of errors (error message, failure to load content, process failure); AND
     - does NOT involve a change of focus (moving focus to the message, to another window/tab, or opening a new page). (See W3C Understanding 4.1.3 examples.)
  2. Trigger each status message and confirm NVDA announces the newly added message.
- **Issue descriptions:**
  - Status message is not automatically announced by the screen reader. (status-msg-not-auto-announced, "issue", serious)
- **Best practices:** none.

## 2.4.2.a Titles on Pages

- **SC / level:** 2.4.2 Page Titled — A
- **What it covers:** Pages must have descriptive and informative titles.
- **How to test:**
  - Manual: axe-core flags a missing `<title>` automatically. Ensure the `<title>` value describes the content or purpose of the page (browser tab / hover, DevTools, ANDI, Paul Adam Page Title bookmarklet).
  - AT (optional): with NVDA on, load/reload the page; the spoken title accurately describes the screen's content/purpose.
- **Notes:** Unique page title is a best practice, not a requirement.
- **Issue descriptions:**
  - The TITLE element on this page is empty. (title-empty, "issue", serious)
  - This page is missing a TITLE element. (title-missing, "issue", serious)
  - The TITLE element on this page does not identify the contents or purpose of the page. (title-not-meaningful, "issue", serious)
- **Best practices:** title-not-unique (moderate): each page title should be unique within the site / cohesive context.
