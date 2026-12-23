# Checkpoints: Keyboard, Contrast, Zoom (distilled reference)

Format of issue ids: `(issue-id, type, severity)`. Mobile-native-only items (switch control, Voice Control, OS accessibility text settings) dropped.

---

# KEYBOARD

## 2.1.1.a Keyboard
- **SC / level:** 2.1.1 Keyboard, A
- **What it covers:** All page functionality must be available using the keyboard, unless it cannot be accomplished in any known way using a keyboard.
- **How to test** (MUST test with screen reader OFF and ALSO ON):
  1. Visually explore the screen to find all functionality available to a mouse user.
  2. Verify equivalent functionality with keyboard only:
     - TAB through buttons, links, form inputs, menu items, tab panels, accordions, other interactive elements; SHIFT+TAB in reverse.
     - UP/DOWN/LEFT/RIGHT arrows inside radio groups, selects, menus, tabs, accordions.
     - Every interactive element must be focusable and ENTER or SPACEBAR must activate/select it.
  3. A non-keyboard-accessible element can still pass if: equivalent keyboard-accessible functionality exists on the same screen, OR a conforming alternate version exists on another screen AND the link to it is clearly identified on the current screen.
- **Issue descriptions:**
  - There is no way to perform the function using only the keyboard on the same screen or on a qualifying conforming alternate version. (keyboard-inaccessible, issue, critical)
  - In page links are not keyboard operable. (keyboard-inpage-link-not-accessible, issue, moderate)
  - Action cannot be performed with a screen reader turned on. (keyboard-not-touch-accessible, issue, critical)
  - The method to dismiss/close the modal/alert without submitting data is not keyboard accessible. (modal-forces-submission, issue, critical)
  - The modal dialog is missing a close button and there is no way to close the modal with a keyboard. (modal-unclosable, issue, critical)
  - Best practices:
    - Instructions should be provided to explain non-standard keyboard interaction used to access an element. (keyboard-nonstandard-no-instructions, best-practice, critical)
    - Modals or layers that appear should close on ESC. (modal-no-esc, best-practice, minor)
    - A modal or layer should have a button to close it other than just the ESC key. (modal-only-esc, best-practice, minor)
- **Pass / not-an-issue / exceptions / notes:**
  - Exception (rare): function requires input depending on the path of movement, not just endpoints (freehand drawing, watercolor painting, flying a helicopter through an obstacle course).
  - ESC to dismiss a modal is a **Best Practice**, not a requirement.
  - Mouse activities that CAN and MUST be keyboard accessible: drag and drop, resizing windows, drawing a straight line, drawing preset shapes (circle, square, triangle, star, spiral).
  - A conforming alternate version must "provide all of the same information and functionality".
  - Passes: map with mouse-only zoom/drag, but keyboard-accessible [+]/[-] and arrow buttons provide the same functions.
  - Passes: carousel with mouse-only dots, but keyboard-accessible next/previous arrows give the same navigation.
  - Fails: calendar picker not keyboard accessible; keyboard users only get an edit field and cannot see the calendar (information includes visual relationships, grouping, structure, not just text).

## 2.1.1.b Shortcut Keys — Deprecated.

## 2.1.1.c Custom Gestures — (mobile) Custom gesture is not accessible when the screen reader is turned on. (keyboard-custom-gestures-not-accessible, issue, critical). No best practices.

## 2.1.2.a Keyboard Trap
- **SC / level:** 2.1.2 No Keyboard Trap, A
- **What it covers:** Keyboard (or equivalent device) focus must not be locked/trapped in an element; user must be able to navigate to and from all navigable elements using only that device.
- **How to test** (MUST test with screen reader OFF and ALSO ON):
  1. Navigate the whole page with keyboard only (TAB / SHIFT+TAB); verify focus never gets stuck on or in a component.
  2. If TAB/SHIFT+TAB do not work, try standard exit keys (Enter, Spacebar, ESC) and arrow keys.
  3. If leaving a component requires anything beyond TAB/SHIFT+TAB, unmodified arrows, Enter, Spacebar or ESC, verify the user is given instructions for moving focus away.
- **Issue descriptions:**
  - There is a keyboard trap. (keyboard-trap, issue, critical)
  - Screen reader focus is trapped in an element. (keyboard-trap-screen-reader, issue, critical)
  - The dialog cannot be dismissed when the screen reader is turned on. (keyboard-trap-screen-reader-dialog, issue, critical)
- **Pass / notes:** Not a trap if non-standard exit keys are needed AND instructions are provided.

## 2.4.3.a Focus Order
- **SC / level:** 2.4.3 Focus Order, A
- **What it covers:** Navigation order of links, form elements, etc. must preserve the meaning and operability of the content.
- **How to test** (manual and/or with AT):
  1. Tab order: put cursor in the browser URL field, Tab into the page, keep tabbing to the end; focus must move in a way that preserves meaning/operability and not jump erratically.
  2. In-page interactions: activate back-to-top, skip-to-main, footnote and other in-page links; when the viewport shifts (visual focus), keyboard focus must also move to the intended target.
  3. Interactive elements: activate buttons/links/tabs that show/hide content (Enter, Space, arrows); navigate through added/removed content (Tab/arrows) and continue past it to confirm order preserves meaning (unless focus is intended to be trapped, e.g. modal). Repeat for nested interactive content.
  - Modal note: to legitimately keep focus inside, a dialog must be truly modal (content outside cannot be interacted with, typically dimmed/obscured). Popups, tooltips and other non-modal overlays are not required to keep keyboard/SR focus inside.
  - Use the Force Focus bookmarklet (pauljadam.com/bookmarklets/focus.html) if focus is hard to see.
- **Issue descriptions:**
  - Keyboard focus is lost or placed on the wrong element during user interaction, content refresh or update, or other reason. (focus-lost, issue, serious)
  - Keyboard focus is not maintained within the modal. It is possible to tab out of the modal. (focus-modal-moves-outside, issue, serious)
  - When the modal dialog is activated, keyboard focus is not placed on/in it. (focus-modal-none, issue, serious)
  - When the modal dialog or similar element is closed, keyboard focus is not returned to the triggering element. (focus-modal-not-returned, issue, serious)
  - Keyboard focus does not follow visual focus or move to the intended target, such as with a "return to top" link. (focus-not-moved, issue, moderate)
  - Keyboard focus or touch screen swiping falls on an element that is hidden or empty. (focus-on-hidden-item, issue, serious)
  - The use of positive tabindex value(s) is not logical and has created a tab order that does not preserve the meaning of the content. (tab-order-bad-index, issue, serious)
  - Keyboard focus order is not logical in such a way that it affects the meaning or operability of the content. (tab-order-illogical, issue, serious)
  - Best practices:
    - When a form error is returned, move focus to the error message or the first field with an error. (focus-errors-elsewhere, best-practice, serious)
    - When a form error is returned, move focus to the error message. (focus-errors-none, best-practice, serious)
    - Be careful setting focus on load to something other than the first interactive element (SR confusion). (focus-order-first, best-practice, moderate)
    - Avoid focusing static (non-interactive) elements; reduce keystrokes. (static-focus, best-practice, moderate)
    - Focus order and DOM order should match. (structure-dom-visual-mismatch, best-practice, moderate)
- **Pass / not-an-issue / notes:**
  - Focus need NOT follow exact visual left-to-right/top-to-bottom order; only log if it harms meaning or operability.
  - NOT a failure if non-interactive content receives focus.
  - NOT a failure if initial focus is set inside the page (e.g. search field on google.com, login field on a bank site).
  - Common failures: focus not moved into modal on open; not returned to trigger/logical place on close; not kept inside modal while open; button that removes itself does not move focus to a logical place; JS frameworks injecting content at DOM end (positioned via CSS) and focusing it — Tab/Shift+Tab away reveals order problems.

## 2.4.7.a Focus Visible
- **SC / level:** 2.4.7 Focus Visible, AA
- **What it covers:** It must be visually apparent which interactive element has keyboard focus.
- **How to test:** Keyboard only, navigate to and interact with all interactive elements/widgets; verify each has a visible focus indicator. Typical indicators: caret/highlight in text field, border, background change, added icon (e.g. arrow), thick line under/next to element, bold/underline text change.
- **Issue descriptions:**
  - The visual focus indicator is missing altogether. (focus-indicator-missing, issue, critical)
  - The focus indicator (e.g. border or dotted underline / background etc.) is not visible as one tabs through the page. (focus-not-clearly-visible, issue, serious)
  - Best practices:
    - Focus indicator should have at least 3:1 contrast (1.4.11 requires 3:1 for visual focus). (contrast-focus-3-1, best-practice, moderate)
    - Ideally focus indicator 4.5:1; WCAG minimum is any visible focus incl. default 1px dotted outline, which may be hard to see. (contrast-focus-4.5-1, best-practice, moderate)
    - Mouse hover indicator should be the same as keyboard focus indicator. (focus-different-device, best-practice, minor)
- **Pass / notes:**
  - "Visible" standard: passes if a person with 20/20 (6/6) vision, corrected or not, and no color blindness can see it.
  - Indicator IS required when a non-interactive element receives focus via Tab.
  - Indicator NOT required when a non-interactive element receives programmatic focus (skip/in-page link target, modal heading on open, new SPA view heading).
  - Mouse hover rendering is not specified by WCAG.
  - Reality check: navigating by keyboard, I never have to guess where focus is.
  - Browser-default focus that is invisible is still a 2.4.7 issue (see 1.4.11.b).

## 2.4.11 Focus Not Obscured (Minimum)
- **SC / level:** 2.4.11 Focus Not Obscured (Minimum), AA
- **What it covers:** A focused component must not be entirely hidden by author-created content. Requires sight.
- **How to test:**
  1. Initial state: Tab to the last focusable element, then Shift+Tab back. For each, ensure some part (however small) is visible — not covered by sticky headers/footers, popups, menus. If element and background colors match, use mouse hover/hit area to determine the element boundary (e.g. link hit area beyond text).
  2. Interactive states: open submenus, chat widgets, message panels, toggletips; Tab/Shift+Tab around them to see if any focusable element is fully obscured. If so, check whether the overlay can be closed while focus stays on the obscured element (ESC, arrow-key scrolling, key to toggle between page and overlay).
- **Issue descriptions:**
  - The focused element is completely covered by other author-created content. (focus-fully-obscured, issue, moderate)
  - Best practice: No part of an element's focus indicator is hidden by author-created content. (focus-fully-visible, best-practice, minor)
- **Pass / notes:** Partial obscuring passes (only fully hidden fails). Passes if the user can dismiss the obscuring content without moving focus.

---

# CONTRAST

Tools: CSS panel / design docs for hex codes; else screenshot and Deque Color Contrast Analyzer (dequeuniversity.com/color-contrast). When eyedropping, pick a representative pixel, NOT an anti-aliasing/smoothing pixel. To tell if a color is the browser default: open in other browsers (Chrome/Firefox/Safari differ in default focus, checkbox, radio, input outline colors); if it changes, it's likely default.

## 1.4.3.a Color Contrast (regular text)
- **SC / level:** 1.4.3 Contrast (Minimum), AA
- **What it covers:** Regular text (and images of text) must have at least **4.5:1** contrast with its background, including on hover/focus, text over images, placeholders.
- **How to test:** (the source lists no steps; these were written for this skill from its issue list, 23 Dec 2026)
  1. Go through all visible text on the page, including header, footer, cookie banner, dialogs, badges, counters and visible iframes. Automated tools cover only part of it.
  2. Text on a solid color: take text and background colors from the CSS that actually applies and compute the ratio. With transparency or opacity, use the resulting color.
  3. Text over an image, video or gradient: automated tools do not measure it (axe reports it as "needs review"). Hide the text, sample the pixels behind it and compute the ratio against the lightest and darkest areas the text covers. On carousels, repeat for each slide.
  4. Placeholders: measure the `::placeholder` color against the field background.
  5. States: repeat on hover and on focus, and with menus, tabs and accordions open.
  6. Check font size and weight: large text goes to 1.4.3.b. Review every item the tool left as "needs review"; none stays unassessed.
  7. Measure the text of selected and current states too: a selected date range, the checked option, the active tab, the current page.
- **Issue descriptions:**
  - The contrast ratio between a control's text and its background is not at least 4.5:1 on hover and/or on focus. (contrast-link-infocus-4.5-1, issue, serious)
  - The contrast ratio between text and its background is not at least 4.5:1. (contrast-text-4.5-1, issue, serious)
  - All or portions of text over an image do not meet the minimum 4.5:1 contrast requirement. (contrast-text-4.5-1-over-image, issue, serious)
  - The contrast ratio between placeholder text and its background is not at least 4.5:1. (contrast-text-4.5-1-placeholder, issue, serious)
  - Best practices: focus indicator ideally 4.5:1 (contrast-focus-4.5-1, moderate); icons 3:1 (contrast-icon-3-1, moderate); icons 4.5:1 (contrast-icon-4.5-1, moderate). (1.4.11 requires 3:1 for icon parts needed for understanding.)
- **Not an issue:**
  - Text/images of text in an inactive (disabled) UI component have no contrast requirement. (contrast-optional-disabled-controls, not an issue)
  - Text in a logo or brand name has no minimum contrast. (contrast-optional-logotype, not an issue)

## 1.4.3.b Color Contrast (large text)
- **SC / level:** 1.4.3 Contrast (Minimum), AA
- **What it covers:** Large text must have at least **3:1** contrast. Large = at least **18pt**, OR **14pt and bold**. px ≠ pt: 14pt = 19px = 1.2em = 120%; 18pt = 24px = 1.5em = 150%.
- **How to test:** Determine computed font size/weight, classify as large, then measure as in 1.4.3.a against 3:1 (default, hover, focus, selected, over images).
- **Issue descriptions:**
  - The contrast ratio between a control's large text and its background is not at least 3:1 on hover and/or on focus. (contrast-link-infocus-3-1, issue, serious)
  - The contrast ratio between large text and its background is not at least 3:1. (contrast-text-3-1, issue, serious)
  - All or portions of large text over an image do not meet the minimum 3:1 contrast requirement. (contrast-text-3-1-over-image, issue, serious)
  - Best practices: focus indicator 3:1 (contrast-focus-3-1, moderate); icons 3:1 (contrast-icon-3-1, moderate).
- **Exceptions / not an issue:**
  - Regular (non-large) text → 4.5:1, log under 1.4.3.a.
  - Logotype: no requirement (contrast-optional-logotype).
  - Disabled form controls ("inactive UI component"): no requirement (contrast-optional-disabled-controls).
  - Incidental text: purely decorative, photo/graphic of a real object, invisible to everyone, or part of a picture with significant other visual content — no requirement. Text is only decorative if words could be rearranged/substituted without changing purpose (e.g. random light words on a dictionary cover).

## 1.4.11.a Non-Text Contrast — UI Components (default state)
- **SC / level:** 1.4.11 Non-text Contrast, AA
- **What it covers:** Visual indicators needed to identify active UI components in their DEFAULT state (not checked/selected/focused/hovered/pressed) need **3:1** against adjacent colors. Non-default states → 1.4.11.b.
- **How to test:**
  1. Identify all active (not disabled) components: form elements, buttons, sliders, other controls.
  2. For each, identify the visual characteristics indicating its purpose/type (checkbox, text field, slider, switch…).
  3. If a component relies on its boundary to be identified and the boundary is NOT the browser default color: get hex codes (CSS/design docs) or screenshot + Deque CCA; pick a representative pixel of the visual edge and of the primary surrounding color(s).
  4. Confirm ≥ 3:1.
- **Issue descriptions:**
  - The visual boundary of an active user interface component lacks 3 to 1 contrast ratio. (contrast-uic-active-3-1, issue, serious)
  - Best practices: icons 4.5:1 (contrast-icon-4.5-1, moderate); 3:1 with both inner and outer adjacent colors (contrast-uic-active-both-3-1, minor); improve browser default <3:1 with author style (contrast-uic-active-browser-default, moderate); default component color ≥3:1 vs author background (contrast-uic-active-browser-default-back, moderate); active vs inactive components 3:1 (contrast-uic-active-inactive, moderate); active component should have a visual boundary (contrast-uic-active-no-visual, minor); inactive components visible to low vision (contrast-uic-inactive-3-1, moderate).
- **Not an issue / do NOT test:**
  - SC does not require a visible boundary/hit area; only if the boundary is the ONLY way to identify the component must it have contrast.
  - Disabled components.
  - Boundary of a button that has text or an icon inside.
  - Boundary of a text input that has text (≥4.5:1) inside.
  - Boundaries in the browser default color.
  - Understanding 1.4.11: if a button with text also has a colored border, the border is not the only indication → no requirement beyond text contrast (1.4.3).

## 1.4.11.b Non-Text Contrast — UI Component States
- **SC / level:** 1.4.11 Non-text Contrast, AA
- **What it covers:** Components NOT in default state (checked, selected, focused, hovered, pressed).
- **How to test:**
  1. Identify active components (form elements, buttons, links, sliders, tabs, other controls) and all their visual states.
  2. If appearance is NOT browser default, verify: (a) images/icons/boundaries needed to understand purpose keep ≥3:1 in all states; (b) the visual info indicating the state has ≥3:1.
  3. Focus indicators: outside the component → contrast with background the component is on; inside → contrast with adjacent color(s) inside; as the border (inside and adjacent outside) → contrast with both; partly inside/partly outside → either part may provide contrast.
  4. Measure with CSS/hex or screenshot + Deque CCA (edge pixel of the state vs surrounding color); confirm ≥3:1.
- **Issue descriptions:**
  - Focus indicator lacks 3 to 1 contrast ratio. (contrast-focus-indicator, issue, serious)
  - The state of an active component lacks 3 to 1 contrast ratio. (contrast-uic-active-3-1-state, issue, serious)
  - Best practices: focus ideally 4.5:1 (contrast-focus-4.5-1, moderate); state 3:1 vs both inner/outer colors (contrast-uic-active-both-3-1-state, minor); default state color ≥3:1 vs author background (contrast-uic-active-browser-default-back-state, moderate); improve browser-default state <3:1 (contrast-uic-active-browser-default-state, moderate); state 3:1 without anti-aliasing (contrast-uic-state-anti-aliasing, minor); 3:1 between states (contrast-uic-states, moderate).
- **Not an issue / notes:**
  - Do NOT test disabled components.
  - Do NOT test contrast of browser-default state colors — BUT focus MUST be visible under 2.4.7: report under 2.4.7.a if focus can't be seen, even if browser default.
  - Do NOT test contrast of the hover indicator itself; DO test that boundaries and icons needed to understand the control still meet 1.4.11 while hovered. Text dropping below text contrast on hover → log under 1.4.3.
  - Focus indicators may include link underline on focus and the caret in a text input, not just focus rings.
  - If a state is indicated ONLY by a background color change and the difference vs default state is < 3:1, log ONE issue under **1.4.1.a Use of Color** (not here).
  - Commonly missed: the indicator of the currently selected/focused option in a select or combobox.

## 1.4.11.c Non-Text Contrast — Graphical Objects
- **SC / level:** 1.4.11 Non-text Contrast, AA
- **What it covers:** Parts of graphics required to understand content (charts, informative icons, infographics, button icons) need **3:1** against adjacent color(s).
- **How to test:**
  1. Identify graphics conveying information needed for understanding (exclude graphics with visible text giving the same info, and decorative ones).
  2. Break each graphic into its smallest meaningful pieces (graphical objects).
  3. Check each against adjacent color(s); with multiple colors/gradients test the least contrasting area (CSS/hex or screenshot + Deque CCA).
  4. Confirm ≥3:1. If the least-contrasting area is < 3:1, treat it as invisible: if enough of the object remains with sufficient contrast to be understood, pass; else fail. Gestalt (e.g. law of continuity) can be used to ignore minor overlaps.
- **Issue descriptions:**
  - Parts of graphics (required to understand the content) do not have a contrast ratio of 3 to 1 against adjacent color(s). (contrast-graphical-objects-3-1, issue, serious)
  - Parts of an icon (with no text) do not have a contrast ratio of 3 to 1 against adjacent color(s). These icon parts are required for understanding. (contrast-graphical-objects-icon-3-1, issue, serious)
  - Best practices: graphic with same-info text still 3:1 (contrast-graphical-objects-3-1-plus-text, moderate); no anti-aliasing (…-anti-aliasing, minor); 3:1 with both inner/outer colors (…-both-3-1, moderate); flags 3:1 (…-flag, minor); crossing data lines 3:1 (…-line-cross, moderate); logos 3:1 (…-logo, moderate); icons 4.5:1 (contrast-icon-4.5-1, moderate).
- **Not an issue:** Logos are exempt. Decorative graphics and graphics whose info is also given in visible text are not required (best practice only).

## 1.4.1.a Use of Color (reference only)
Not detailed in this doc. Referenced rule: when a control state is shown ONLY by background color change with < 3:1 vs default state, log one issue under 1.4.1.a.

---

# ZOOM

Viewport sizing (all three checkpoints): Chrome/Edge DevTools — dock Inspect panel (dock right if width < 500px needed), zoom 100%, drag window, read size in top-right, verify with `window.innerWidth` / `window.innerHeight` in console. Or Web Developer extension: Resize > Resize Window sets WINDOW (incl. toolbars/scrollbars), not viewport — use Resize > Display Window Size and adjust until VIEWPORT matches. Screen reader testing not applicable to any Zoom checkpoint. Requires sight.

## 1.4.4.a Resize (200%)
- **SC / level:** 1.4.4 Resize Text, AA
- **What it covers:** Screen must be readable and functional when zoomed to 200%.
- **How to test:**
  1. Two different browsers (not two windows of the same browser), viewport **1366×768**.
  2. Browser 1: 100% zoom. Browser 2: 100%, then zoom to **200%**.
  3. Compare: text resizes to 200%, and all content and functionality remain available.
  4. If something fails: Browser 2 back to 100%, chrome://settings/fonts, Font size **16 → 32**, compare again.
  5. If EITHER test passes, the checkpoint passes.
  6. Repeat with every dropdown, menu, date picker, popup and dialog open. Scroll each one to the end and confirm that its last control and its close button can be reached.
- **Issue descriptions:**
  - The ability to pinch the screen to zoom has been disabled. (resize-pinch-to-zoom-disabled, issue, serious)
  - Content is lost, clipped, or obscured when the page is zoomed to 200%. (resize-text-content-lost, issue, serious)
  - Text cannot be resized by 200% by browser zoom or increasing default font size. (resize-text-does-not-respond, issue, serious)
  - Functionality is lost when the page is zoomed to 200%. (resize-text-function-lost, issue, serious)
  - Best practices: avoid horizontal scrolling at 200% (content-too-wide, moderate); no content lost when only text is resized to 200% (resize-text-only, moderate).
- **Pass / exceptions / notes:**
  - Exception: media captions and images of text.
  - Responsive testing of tablet/phone breakpoints on desktop: this methodology does not apply (real devices use pinch-to-zoom).
  - Responsive changes (hamburger menus, collapsed sections) pass as long as all content/functionality remain available: on screen, via accessible controls on the same screen, via direct links, or via clear instructions.
  - Horizontal scrolling when zoomed is acceptable (not desirable) — not a failure.

## 1.4.10.a Reflow
- **SC / level:** 1.4.10 Reflow, AA
- **What it covers:** Content presented without loss of information/functionality and without scrolling in two directions at the equivalent of **320 CSS px wide × 256 px high**.
- **How to test:**
  1. Chrome, actual size with site CSS (no zoom, magnification or user CSS).
  2. Set viewport to one of: 320×256 at 100%; OR 640×512 then zoom 200%; OR 1280×1024 then zoom 400%. Resize at 100% BEFORE zooming.
  3. Confirm each piece of "content" can be read without scrolling in more than one direction at a time.
  4. Repeat with every dropdown, menu, date picker, popup and dialog open. Scroll each one to the end and confirm that its last control and its close button can be reached.
- **Issue descriptions:**
  - Content does not reflow to fit horizontally within the viewport when the page is adjusted to an equivalent width of 320px. (content-horizontal-scroll, issue, serious)
  - Information or functionality is lost due to overlapping content when the page is adjusted to an equivalent width of 320px. (content-reflow-content-lost, issue, serious)
  - Information or functionality is unavailable when the page is adjusted to an equivalent width of 320px. (content-reflow-content-missing, issue, serious)
  - No best practices.
- **Pass / exceptions / notes:**
  - Exceptions (may scroll horizontally): maps, diagrams, video, games, presentations, data tables (not individual cells), interfaces needing toolbars in view while manipulating content.
  - Not cumulative with 1.4.4 (SCs are not cumulative).
  - A horizontal scrollbar alone is NOT automatically a failure (e.g. from padding/decorative elements) if all text fits the viewport width.
  - "Content" = self-contained portions, each evaluated separately: carousels/sliders may scroll horizontally but each panel/card must fit horizontally (may scroll vertically); horizontal nav bars may scroll but each item must fit.
  - Responsive collapse (hamburger, toggles) passes if all info/functionality remains available (on screen, accessible controls, direct links, or clear instructions).
  - Responsive breakpoint testing: no need to retest for tablet/phone if done for desktop breakpoint.

## 1.4.12.a Text Spacing
- **SC / level:** 1.4.12 Text Spacing, AA
- **What it covers:** Letter, word, line and paragraph spacing must be adjustable to the specified values without loss of content or functionality.
- **How to test:**
  1. Browser 1: viewport 1366×768, zoom 100%. Browser 2: same, then run **Dylan Barrell's 1.4.12 Text Spacing bookmarklet** (dylanb.github.io/bookmarklets.html).
  2. Visually confirm spacing responds: line height **1.5×** font size; spacing after paragraphs **≥2×**; letter spacing **≥0.12×**; word spacing **≥0.16×**.
  3. If spacing already met those values before, no further increase is expected.
  4. Compare both browsers; no loss of content or functionality in Browser 2.
  5. iframes: bookmarklet may not work inside; copy the iframe `src` URL into a new tab and run the bookmarklet there.
- **Issue descriptions:**
  - When text spacing is adjusted, some content cannot be seen because it is cut off. (text-spacing-cut-off, issue, serious)
  - The spacing between letters, words, lines of text and/or paragraphs cannot be adjusted. (text-spacing-not-adjusted, issue, serious)
  - When text spacing is adjusted, some content is unclear because it overlaps with other content. (text-spacing-overlap, issue, serious)
  - No best practices.
- **Exceptions:** video captions burned into the frame; PDF; images of text; options in HTML select/datalist dropdowns; Canvas text; (rare) languages/scripts lacking some of these properties may conform using only the existing ones.
