# Checkpoints — Web, other SCs (distilled)

Source: `Checkpoints_Web_SC_other.docx`. Issue format: `(issue-id, "issue"|"best-practice", severity)`. Best practices are NOT WCAG failures; log them as best practice only. "Sight / hearing assist" = what the tester needs. Screen reader (SR) steps refer to NVDA + Chrome on desktop unless stated.

Shared definition (3.2.1.a / 3.2.2.a) — **change of context** = change of user agent, viewport, focus, or content that changes the meaning of the current screen. A change of CONTENT (expanding outline, datepicker, dynamic menu, tab control) is NOT a change of context unless it also changes one of those (e.g. focus).

---

## 1.4.1.a Use of Color (color as sole method)
- **SC / level:** 1.4.1 Use of Color — A. Needs sight.
- **What it covers:** Color must not be the only means of conveying content or distinguishing visual elements.
- **How to test:**
  1. Look for any item where color conveys information.
  2. Check the information is also conveyed without color (symbol, text, font weight, pattern…) for color-blind users AND via accessible text / programmatic alternative for SR users.
- **Issue descriptions:**
  - Color is used as the sole method to identify error(s) on form field(s). (form-errors-color-only, "issue", serious)
  - Color is used to convey information that is not conveyed in any other way. (information-color, "issue", serious)
  - A change in color is used to visually convey the state of a control, and the contrast difference between the states is less than 3:1. (state-color-only, "issue", serious)
- **Notes:**
  - If contrast between elements distinguished by color is ≥3:1, it is not color-alone, AS LONG AS the colors carry no meaning in themselves (e.g. green = good, red = bad).
  - Use this checkpoint when a button's focus state is only a background-color change with <3:1 difference between default and focused states. If focus is shown by text/icon contrast changes ≥3:1 → passes 1.4.1.
  - Use it when a link's focus state is only a text-color change with <3:1 difference.
  - Reality checks: printed in black & white, all info is still available; usable with SR and no vision.
  - Example: "most popular speaker shown in purple" fails; add text "(most popular)".

## 1.4.1.b Link Color Contrast vs Surrounding Text
- **SC / level:** 1.4.1 Use of Color — A. Needs sight.
- **What it covers:** Color alone must not distinguish links from surrounding text unless link vs surrounding text contrast is ≥3:1.
- **How to test:**
  1. Find text links inside paragraphs / blocks of text (sentences, lists).
  2. Check whether the link is differentiated by something other than color (underline, bold, italics, font family change, chevron, arrow, outline, other visual indicator). If yes → pass.
  3. If not: inspect the link color hex and the surrounding non-link text color hex (DevTools), compute contrast (e.g. Deque color contrast analyzer). ≥3:1 → pass.
- **Issue descriptions:**
  - Link text and static text are differentiated only by color. The contrast ratio between default link text and surrounding text is not at least 3:1. (link-insufficient-contrast, "issue", serious)
- **Best practice:** Provide additional link indicator on hover — links should be differentiated by both ≥3:1 color ratio and an additional indicator (e.g. underline) on hover. (link-no-mark, "best-practice", moderate)
- **Not an issue / notes:**
  - Links in obvious navigation areas (header, main nav, side nav, footer) do NOT need to meet this.
  - Applies even if the link has another role (e.g. role="button").
  - Links that are the SAME color as surrounding text are not using color to distinguish → do not fail, with or without other differentiation.

---

## 2.4.1.a Skip Navigation, Headings or Landmarks
- **SC / level:** 2.4.1 Bypass Blocks — A.
- **What it covers:** A method must exist to skip blocks of content repeated on multiple pages.
- **How to test:** ONLY ONE of the options needs to be present to pass. Test in order, stop at the first found; if none present → fail.
  - **Option 1 – Skip link:** Tab into page; one of the first focusable items (ideally 1st–3rd; need not be the very first) is a skip link ("Skip to main content"). Activate it — focus must move to main content (if no vertical scrollbar, shrink browser height to verify). Optional extra skip links ("Skip to search/navigation"): if missing/broken, do NOT fail; report as best practice.
  - **Option 2 – Headings:** a semantic heading at the top of the main content (often the h1).
  - **Option 3 – Landmarks:** a `<main>` element or `role="main"` wrapping the main content.
  - Tools: ANDI, Paul Adam headings/landmarks bookmarklets, Web Developer extension (Outline headings).
  - SR (optional): NVDA+F7 Elements List → Links (skip link in first few, works) / Headings (heading near top of main) / Landmarks ("main" landmark exists).
- **Issue descriptions:**
  - The page does not have at least one of: a skip link, proper heading structure, HTML5 sectioning elements, or ARIA landmarks. (structure-major-problems, "issue", serious)
  - The set of software programs do not have a mechanism to move past repeated content. (structure-no-bypass-software, "issue", serious)
  - The skip link provided does not function as expected / is broken. (structure-skiplink-broken, "issue", serious)
  - The skip link does not become visible when it receives focus. Sighted keyboard-only users are unable to use the link. (structure-skiplink-invisible, "issue", serious)
- **Best practices:**
  - ARIA landmarks should be used. (aria-landmark-not-used, "best-practice", moderate)
  - All sections of the page should be within ARIA landmarks. (aria-landmark-outside, "best-practice", moderate)
  - When multiple navigation regions exist, provide aria-labels to distinguish them. (nav-sections-not-identified, "best-practice", moderate)
  - Skip link only when needed — no skip link when there is no repetitive block; an unneeded one is confusing. (structure-confusing-skiplink, "best-practice", minor)
  - Skip nav link should be available to SR and keyboard-only users; 2.4.1 can be passed with landmarks/headings but those are less accessible to keyboard-only users. (structure-no-nav-bypass-skiplink, "best-practice", moderate)
  - Skip link to main content should be the first link on the page. (structure-skiplink-not-first, "best-practice", minor)
  - Skip nav link should work in webkit browsers (webkit bug = browser bug, not WCAG failure). (structure-skiplink-webkit-incompatible, "best-practice", minor)
## 2.4.1.b Frames Titles — Deprecated.

---

## 1.4.13.a Content on Hover or Focus
- **SC / level:** 1.4.13 — AA. Needs sight.
- **What it covers:** Additional content triggered by pointer hover or keyboard focus must be dismissible, hoverable and persistent.
- **How to test:**
  1. Find all content appearing on focus (Tab through default state) and on hover (mouse): custom tooltips, sub-menus, non-modal popups.
  2. For each, all 3 must be true:
     - **Dismissible:** a mechanism (clicking trigger, Esc, Enter…) dismisses it without moving hover/focus, UNLESS it communicates an input error or does not obscure/replace other content.
     - **Hoverable:** if hover triggers it, pointer can move over the additional content without it disappearing.
     - **Persistent:** stays visible until trigger removed, user dismisses, or info no longer valid.
  - SR testing not applicable.
- **Issue descriptions:**
  - Additional content does not remain visible until dismissed or invalid. (content-does-not-remain-visible, "issue", serious)
  - Additional content that becomes available on hover does not allow the user to move the pointer over that same additional content without the additional content disappearing. (content-hover-disappears, "issue", serious)
  - Failure to make additional content dismissible without moving pointer hover or keyboard focus. (content-not-dismissible, "issue", serious)
- **Out of scope / use other checkpoint:**
  - Out of scope: content fully controlled by the user agent (browser tooltip from `title` / data-title).
  - Content that only makes the trigger itself visible (e.g. a skip link appearing on focus) is not in scope.
  - Content triggered only on hover (not by keyboard) → fail 2.1.1 Keyboard.
  - Something on hover/focus that takes focus away from the trigger (e.g. modal opened on hover/focus) → 3.2.1.a Context Changes (On Focus).

## 1.4.5.a Images of Text
- **SC / level:** 1.4.5 — AA. Needs sight.
- **What it covers:** If the same visual presentation can be made with text, an image must not be used to present text.
- **How to test:** Find elements that look like images of text, then:
  - Option 1: try to select/highlight the text with the mouse (HTML text selects, image text doesn't — not perfect); confirm by inspecting code.
  - Option 2: Web Developer > Images > Outline All Images; check no image contains meaningful text.
  - Option 3: Firefox View > Zoom > Zoom Text Only, zoom in; text that does not enlarge is probably an image.
  - SR testing not applicable.
- **Issue descriptions:**
  - The image contains embedded text. (image-of-text, "issue", serious)
- **Rules / exceptions:**
  - If the embedded text info is also available in real text on the page → pass.
  - Fail if info is not available elsewhere AND the effect is producible in HTML/CSS with a reasonably similar font ("practically producible" = reasonably possible to position text and maintain contrast across responsive breakpoints).
  - `<canvas>` text = image of text. SVG: `<text>` element is NOT an image of text; text drawn with `<path>` IS; text in a .svg image source file IS.
  - Exceptions: **Essential** (logotypes, branding, font samples; graphs, screenshots, diagrams conveying info through more than text; photo/representation of a real object). **Incidental** (name tag in a conference photo, stop sign in background). These still need proper text alternatives under 1.1.1.

---

## 3.3.1.b Errors Identification
- **SC / level:** 3.3.1 Error Identification — A.
- **What it covers:** When input errors are detected, error messages must be in text and indicate which field has the error.
- **How to test (manual and/or SR):**
  1. Locate forms; submit with deliberate mistakes (wrong format/values, blank required fields), several attempts to trigger different errors.
  2. Verify BOTH: (a) error message is in text (visible text, or alt text on an image); (b) the field in error is identified — field name included in the message ("First name is required.") OR message programmatically associated with the field (typically aria-describedby; also via `<label>` or aria-label). With SR, verify the same is announced.
- **Issue descriptions:**
  - The form field with an error is not identified in text, or text alternative, or via programmatic association. (form-error-field-not-identified, "issue", critical)
  - Error message cannot be read by screen readers. (form-error-unreadable, "issue", critical)
  - Input validation failures are not described in text or a text alternative. (form-error-validation-not-described, "issue", critical)
- **Best practices:**
  - Mark fields in error with aria-invalid="true". (aria-invalid-missing, "best-practice", moderate)
  - Programmatically associate errors with the field. (form-error-not-associated, "best-practice", serious)
  - Error message automatically announced by SR. (form-error-not-auto-announced, "best-practice", serious)
  - Error message should describe precisely why validation failed. (form-error-not-descriptive, "best-practice", serious)
  - Position error message near the field (zoom/magnification). (form-error-positioned-improperly, "best-practice", serious)

## 3.3.3.a Error Suggestion
- **SC / level:** 3.3.3 — AA.
- **What it covers:** When input errors are detected, suggestions for fixing must be provided unless this jeopardizes security or purpose.
- **How to test (manual and/or SR):**
  1. Submit forms with input outside required format/values (several attempts).
  2. If an error is detected automatically, verify the message suggests a fix: indicates a required field was left blank, OR the required format, OR the valid range of values. With SR, verify it is announced.
- **Issue descriptions:**
  - The error message does not indicate expected data format. (form-error-format, "issue", serious)
  - The error message does not indicate expected range of data values. (form-error-range, "issue", serious)
  - There is no suggestion for how to fix a validation failure. (form-error-unhelpful, "issue", serious)
- **Exceptions / notes:**
  - If a suggestion would jeopardize security/purpose, not required (e.g. login/password fields).
  - 3.3.1 covers identifying the error and field; 3.3.3 covers how to fix it.
  - Reality check: incorrect submission tells me which fields, why, and a clue how to fix.

## 3.3.4.a Error Prevention (Legal, Financial, Data)
- **SC / level:** 3.3.4 — AA.
- **What it covers:** Actions causing legal, financial, test/exam, or unrecoverable user-data transactions must be reversible, checked, or confirmed.
- **How to test:** Find actions causing legal commitment, financial transaction, test submission, or modification/deletion of user-controlled data. Verify AT LEAST ONE: **Reversible**; **Checked** (input errors checked and user can correct); **Confirmed** (mechanism to review, confirm and correct before finalizing). SR optional.
- **Issue descriptions:**
  - The "Delete"/"Cancel" button immediately triggers the deletion of the legal, financial, or data transaction on the database. Users do not have the ability to recover from an accidental deletion. (form-accidental-submission-recovery, "issue", serious)
  - Users are not given the opportunity to review and edit information before the data is submitted. (form-review, "issue", serious)
  - User does not get an opportunity to review and confirm the transaction before committing it. Nor is the action reversible. (form-review-recovery, "issue", serious)
- **Notes:**
  - Applies to significant transactions/submissions/deletions only — not every save, nor simple creation/editing of documents/records.
  - Covered examples: buying airline tickets, stock orders, deleting a travel profile, deleting past invoices, submitting exam answers, signing a rental contract.
  - Valid solutions: stated time window to amend/cancel; review & correct before submit; "I have reviewed" checkbox; recover deleted info; confirmation request.

---

## 3.2.1.a Context Changes (on Focus)
- **SC / level:** 3.2.1 On Focus — A. Needs sight.
- **What it covers:** Receiving focus must not cause a substantial page change, pop-up window, additional focus change, or other disorienting change.
- **How to test:** Tab/navigate through all UI components with keyboard (and with SR focus); ensure no unexpected change of context (see shared definition) as components receive focus.
- **Issue descriptions:**
  - Loading the page causes another window to open up unexpectedly and gain focus. (focus-moves-on-load, "issue", serious)
  - Form is automatically submitted when a component receives focus. (focus-submits-form, "issue", critical)
  - When a component receives keyboard focus, focus is automatically removed or redirected. (focus-visual-affects-keyboard, "issue", critical)
  - When screen reader focus falls on a component, focus is automatically removed or redirected. (focus-visual-affects-screen-reader, "issue", critical)
  - New window launched when a component receives focus. (focus-window-launches, "issue", serious)
  - When a component receives keyboard focus there is a significant change of content in the page (above the user's point of regard) that changes the meaning of the page. (unexpected-change-on-focus, "issue", critical)
  - When a component receives screen reader focus there is a significant change of content in the page (above the user's point of regard) that changes the meaning of the page. (unexpected-change-on-focus-screen-reader, "issue", critical)
  - (switch-control variants: focus-visual-affects-switch, unexpected-change-on-focus-switch — critical)
- **Notes:** Content changes (expanding outline, datepicker, menu, tabs) are not context changes unless focus etc. also changes. Modal opened on hover/focus → log here (per 1.4.13.a).

## 3.2.2.a Context Changes (on Input)
- **SC / level:** 3.2.2 On Input — A. Needs sight.
- **What it covers:** Entering data or changing a setting must not trigger a change of context unless the user is warned beforehand.
- **How to test (manual and/or SR):**
  1. With keyboard only, go to every form control / element where data can be entered or a setting changed. Type in text fields, check checkboxes, arrow through radio buttons and select options, toggle switches — no context change should occur. Leaving the last field must not submit the form.
  2. If a context change occurs, check visible, accessible text instructions explaining the behavior are given BEFORE the control.
- **Issue descriptions:**
  - A change of context occurs without warning when the user changes the setting of a user interface control. (unexpected-change-on-interaction, "issue", critical)
  - A change of context occurs without warning while a user is using the keyboard to navigate a dropdown control, before actually selecting an option. (unexpected-change-select, "issue", critical)
  - A window is automatically launched without warning when the user inputs a value in a text field or selects a checkbox or radio button. (unexpected-window-launch, "issue", serious)
- **Best practices:**
  - Provide a submit button on forms even if implicitly submittable. (form-implicit-submit, "best-practice", moderate)
  - Links opening a new window should indicate it in the link text — not an AA requirement (AAA, SC 3.2.5). (link-target-not-indicated, "best-practice", moderate)
- **Not applicable:** results of activating a button, link, or tabs in a tab control.

---

## 3.1.1.a Default Page Language
- **SC / level:** 3.1.1 Language of Page — A.
- **What it covers:** The page language must be identified for AT.
- **How to test:** axe-core flags missing/invalid lang automatically. Manually check source: `lang` on `<html>` is valid AND matches the content language. SR optional.
- **Issue descriptions:**
  - The value of the lang attribute used to indicate the primary language of the page is not a valid language code. (lang-invalid, "issue", serious)
  - The value of the lang attribute used to indicate the primary language of the page is for the wrong language. (lang-not-accurate, "issue", serious)
  - The lang attribute used to indicate the primary language of the page is missing from the HTML element. (lang-not-defined, "issue", serious)

## 3.1.2.a Language of Parts
- **SC / level:** 3.1.2 — AA.
- **What it covers:** Passages in a language different from the page default must be identified for AT.
- **How to test:**
  1. Read the page for passages/phrases in another language.
  2. Inspect code: changes marked with `lang` (block or inline elements: div, h1, p, table, span, a, strong…). Prefer two-letter codes; avoid region/script subtags unless useful. SR optional.
- **Issue descriptions:**
  - The change in language for a portion of content is not coded. (lang-change-not-marked, "issue", serious)
  - The change in language for a portion of content is not correct. (lang-change-not-valid, "issue", serious)
- **Exceptions / notes:** Proper names, technical terms, words of indeterminate language, and words/phrases that are part of the surrounding vernacular. If pronunciation is acceptable without markup (e.g. check single word in Google Translate) it need not be marked; if you cannot determine the original language/pronunciation, log an issue.

---

## SC 2.5.8 Target Size (Minimum) — (Spanish section, no checkpoint ID/issue list in doc)
- **SC / level:** 2.5.8 — AA.
- **What it covers:** Pointer targets (buttons, links, interactive areas) must be at least **24×24 CSS px** (visible area plus any extra space not interfering with other elements). Benefits motor-impaired, touch, and low-vision users.
- **Exceptions (as stated in doc):** equivalent target of adequate size elsewhere on the page; size determined by the user; limited space (e.g. toolbar) allowed smaller if an accessible alternative exists.
- **Spacing:** if targets are closer than 24px apart, a mechanism to avoid selection errors should be provided (e.g. magnification or confirmation).

---

## 2.2.2.a Pause, Stop, or Hide Content
- **SC / level:** 2.2.2 Pause, Stop, Hide — A. Needs sight.
- **What it covers:** Auto moving/blinking/scrolling content presented in parallel with other content and lasting >5 s must be pausable/stoppable/hideable.
- **How to test:** Find moving/blinking/scrolling content lasting >5 s (carousels, animations, auto-playing media); verify a mechanism to stop, pause or hide it.
- **Issue descriptions:**
  - Auto-playing media or animation has no mechanism to pause, stop, or hide the content. (content-auto-play, "issue", serious)
  - The element uses a BLINK element or text-decoration: blink. (content-blink, "issue", serious)
  - A MARQUEE element is present. (content-marquee, "issue", serious)
  - Moving or blinking content that lasts more than 5 seconds does not have a mechanism to pause, stop or hide it. (content-motion-uninterruptible, "issue", serious)
- **Exceptions:** not presented in parallel with other content (e.g. page loading indicator); movement essential to the activity.

## 2.2.2.b Automatically Updating Content
- **SC / level:** 2.2.2 — A. Needs sight. SR testing required.
- **What it covers:** Auto-updating content presented in parallel with other content must be pausable/stoppable/hideable or user-controllable in update timing.
- **How to test:** Identify all auto-updating content; verify a mechanism to control the update frequency (or pause/stop/hide).
- **Issue descriptions:** none listed in doc.
- **Exceptions:** not in parallel with other content (e.g. mandatory 15 s ad before free content); auto-updating essential to the activity.

## 2.2.1.a Timing Adjustable
- **SC / level:** 2.2.1 — A. SR testing required.
- **What it covers:** Time limits must be turn-off-able, adjustable, or extendable.
- **How to test:**
  1. Identify time limits: session timeouts, time to fill a form/activity, messages that appear then disappear (toasts).
  2. Verify at least one: user can **turn off** the limit beforehand; can **adjust** it beforehand to ≥10× default; is **warned** before expiry with ≥**20 s** to extend via a simple action (e.g. "press Space"), extendable ≥**10 times**.
  3. Keyboard alone: turn-off/adjust/extend mechanisms are keyboard accessible. Repeat with SR (warning announced, mechanism operable).
- **Issue descriptions:**
  - Content visually appears for a short time and then disappears. The user has no way to adjust when the content visually appears or disappears. Examples of content include error messages, success messages, and updating headlines. (content-disappears, "issue", serious)
  - The mechanism to extend the session is not accessible by keyboard alone. (keyboard-cannot-extend-session, "issue", critical)
  - The content time out warning does not give the user at least 20 seconds to extend the session with a simple action (for example, "press the spacebar"). (timeout-extension-grace, "issue", serious)
  - Content times out without providing any warning to the user. (timeout-no-warning, "issue", critical)
  - Screen reader users are not made aware of the presence of the time out warning. (timeout-not-announced, "issue", critical)
  - The timeout warning does not provide a way to turn off the time limit or to adjust or extend the limit at least 10 times. (timeout-not-extensible, "issue", critical)
  - The mechanism to extend the session is not accessible by a screen reader. (timeout-screenreader, "issue", critical)
- **Exceptions / notes:**
  - Real-time (e.g. live auction); Essential (OTP time limit in MFA; ticket hold of 2 min before release); limit >20 hours.
  - Toasts: FAIL if the temporary message requires interaction or is a warning the user needs AND it isn't available on the same page or 1 page away after it disappears. NOT a failure if it's a confirmation/notification whose info is available on the same page or 1 page away.

---

## 3.3.2.a Visible Labels
- **SC / level:** 3.3.2 Labels or Instructions — A. Needs sight. SR not applicable.
- **What it covers:** Fields taking user input must have visible labels.
- **How to test:** Check data-entry/submission controls (text boxes, radios, checkboxes, submit buttons…) have a visible label. Special cases:
  - Label inside input: type data; label must stay visible (floating label or other).
  - Group of fields for one data point (phone, SSN, date): visible group text label.
  - Search input with no label/placeholder only: passes if a submit button/icon indicates purpose ("Search" button, magnifier icon).
  - Chat/IM input: passes if a submit button ("Send", airplane icon) indicates purpose.
  - Single-select picker: first option may act as label if not itself an option ("State" passes, "Alabama" does not).
  - Labels appearing only on hover AND focus are permissible (e.g. Gmail "Select all" checkbox); may not work on mobile web.
  - A pulldown that limits search scope is an exception.
- **Issue descriptions:**
  - No visual group label is present and the purpose of this group is not clear without a visual label. (label-group-not-present, "issue", serious)
  - No persistent visual label is present for a select or dropdown control and the purpose of this field is not clear without a visual label. (label-is-missing-select, "issue", moderate)
  - Label is not persistent. For example: placeholder is being used as the only visual label for a text field. (label-is-placeholder, "issue", serious)
  - Chat or IM input label is not persistent. (label-is-placeholder-chat, "issue", minor)
  - No visual label is present and the purpose of this field is not clear without a visual label. (label-not-present, "issue", serious)
- **Best practices:** label in close proximity to field (label-position-bad, "best-practice", serious); single-select label always visible even after selection (label-select-placeholder, "best-practice", moderate).
- **Notes:**
  - Not for links or non-data-entry controls (expand/collapse etc.).
  - Clarity of labels → 2.4.6.b Descriptive Labels.
  - Icons MAY be visible labels (magnifier, hamburger, gear, trash, airplane).
  - When suggesting a label, keep 2.5.3 Label in Name in mind.
  - Common failures: placeholder as only label (except single-select persistent first option); login/password fields with placeholders only.

## 3.3.2.b Missing Instructions
- **SC / level:** 3.3.2 — A.
- **What it covers:** Sufficient labels/instructions must be provided so users know what input is expected.
- **How to test (manual and/or SR):**
  1. For data-entry fields, essential labels/instructions are available in text or as a visible component with a text alternative.
  2. At least one: essential text labels/instructions exist for form/set/field; non-text instructions (image) have accurate alt; a text error message helps complete the form correctly.
  3. SR can read the instructions/error, consistent for sighted and SR users.
- **Issue descriptions:**
  - Additional instructions are only provided for the input field to people who do not have disabilities. For a person with disabilities, the instructions are incomplete, inaccurate, or misleading. (instructions-not-accurate, "issue", serious)
  - Additional instructions are needed for the input field but are not provided for people with disabilities. People without disabilities have access to additional instructions. (instructions-not-included, "issue", serious)
- **Best practices:** format instructions (input-format-clarification, moderate); range of valid values (input-range-clarification, moderate); programmatically associate instructions (instructions-not-associated, serious); descriptive instructions (instructions-not-descriptive, moderate); position near element (instructions-positioned-improperly, serious) — all "best-practice".
- **Not required by 3.3.2:** programmatic association of essential instructions; field-level instructions for formats or valid ranges. Not for links/non-data-entry controls.

## 3.3.2.c Required Form Fields
- **SC / level:** 3.3.2 — A. Needs sight.
- **What it covers:** Required fields must be indicated by label, instructions, or error message.
- **How to test (manual and/or SR):** Submit leaving required fields blank. For each required field, at least one: label/group label (legend) indicates required; instructions at form start say which are required (or optional); error message identifies the uncompleted required field(s).
- **Issue descriptions:**
  - The required field is not identified by any of the following means: its label or form-level instructions or an error message. (form-error-required-unclear, "issue", serious)
- **Best practices:** aria-required="true" (aria-required-missing, moderate); instruction "Fields marked with * are required" when using asterisk (asterisk-instruction-missing, moderate); don't mark optional fields as required (optional-marked-required, moderate).
- **Notes:**
  - Asterisk alone minimally passes (instruction note is better).
  - Single field with no required indication + submit disabled until filled → PASSES (single field implies required).
  - Multiple fields with no required indication + submit disabled until all filled → FAILS (error message can't be triggered).

---

## 1.3.5.a Identify Input Purpose
- **SC / level:** 1.3.5 — AA. SR optional.
- **What it covers:** Inputs collecting the user's own personal data must have a programmatically defined purpose (autocomplete) per the 53 WCAG Input Purposes.
- **How to test:** Identify fields accepting the individual's personal data; if it matches one of the 53 input purposes (WCAG §7), confirm `autocomplete` is set with the correct value.
- **Issue descriptions:**
  - Autocomplete attribute to identify the purpose of this form element is not accurate. (id-input-purpose-inaccurate, "issue", serious)
  - Autocomplete attribute to identify the purpose of this form element is missing. (id-input-purpose-missing, "issue", serious)
- **Notes:** autocomplete applies to input type date, email, hidden, month, number, password, search, tel, text, url; textarea; select. ARIA equivalents (role="combobox") do not require autocomplete.
- **53 purposes:** name, honorific-prefix, given-name, additional-name, family-name, honorific-suffix, nickname, username, new-password, current-password, organization-title, organization, street-address, address-line1/2/3, address-level4/3/2/1, country, country-name, postal-code, cc-name, cc-given-name, cc-additional-name, cc-family-name, cc-number, cc-exp, cc-exp-month, cc-exp-year, cc-csc, cc-type, transaction-currency, transaction-amount, language, bday, bday-day, bday-month, bday-year, sex, url, photo, tel, tel-country-code, tel-national, tel-area-code, tel-local, tel-local-prefix, tel-local-suffix, tel-extension, email, impp.

## 1.3.3.a Visual Cues
- **SC / level:** 1.3.3 Sensory Characteristics — A. Needs sight. SR optional.
- **What it covers:** Instructions must not rely only on shape, color, size, visual location, or orientation.
- **How to test:** Find instructions for understanding/operating content; if they reference visual characteristics, check they also reference a non-visual one (e.g. text label readable by SR/color-blind users). Example pass: "to advance, press the round button labeled go".
- **Issue descriptions:**
  - Instructions are presented in a way that requires the ability to see shape, color, size, visual location, or orientation. (information-requires-vision, "issue", serious)
- **Note:** In languages where "above"/"below" mean before/after in content, "choose one of the links below" / "all of the above" pass if the referenced content is in proper reading order and unambiguous.

## 1.3.3.b Sound Cues
- **SC / level:** 1.3.3 — A. Needs hearing. SR optional.
- **What it covers:** Instructions must not rely only on sound/auditory cues.
- **How to test:** Find instructions referencing sound prompts; check they also reference a non-sound characteristic (e.g. visual text indication).
- **Issue descriptions:**
  - Instructions are presented in a way that requires the ability to hear sound, and there is no alternate method to convey the information. (information-requires-hearing, "issue", serious)

---

## 2.5.1.a Pointer Gestures
- **SC / level:** 2.5.1 — A.
- **What it covers:** Functionality using path-based or multipoint gestures must also work with single-pointer, non-path-based actions.
- **How to test:**
  1. Identify functionality triggered by path-based gestures (where an intermediate point matters, e.g. swipe in a specific direction) or multipoint gestures (pinch zoom, split tap, 2-/3-finger tap or swipe).
  2. Verify it can also be done with single-pointer non-path actions (tap, double tap, long press, click, click-and-hold, double click, non-path-based drag).
- **Issue descriptions:** none listed in doc.
- **Notes / exceptions:**
  - Does NOT apply to gestures of the OS, user agent or AT. Does not require all functionality be pointer-operable — only that complex-gesture functionality also has a simple single-pointer alternative.
  - Essential exception: e.g. entering a signature (but acknowledging/confirming identity is not essential).
  - Movement where direction between start and end is non-prescriptive is not path-based.
  - In scope examples: swipe for more forecast hours, swipe product carousel, pinch-zoom a map.
  - Dragging (slider thumb, reorder lists, kanban, resize shapes, draw lines between points) → **2.5.7.a Dragging Movements** (WCAG 2.2 AA), not here.

## 1.3.4.a Device Orientation
- **SC / level:** 1.3.4 Orientation — AA. Needs sight.
- **What it covers:** Content must not be locked to portrait or landscape unless essential.
- **How to test:** (simulation; not 100% accurate vs real device)
  1. Browser zoom 100%. Chrome DevTools > Toggle device toolbar > Responsive.
  2. Set 1366×768 (landscape); rotate to 768×1366 (portrait) — zoom auto-changing is OK.
  3. Ensure display adjusts to the new orientation AND all content/functionality is still available somewhere in the site (not necessarily same screen).
  4. Repeat starting from portrait. Optional: real mobile device with OS orientation unlocked.
- **Issue descriptions:** none listed in doc.
- **Notes:** Essential exception (e.g. piano keyboard app) only if no other way. Responsive collapse (hamburger menu, toggled sections) passes as long as content/function is available on screen, via accessible controls on the same screen, via direct links, or via clear instructions.

---

## 3.2.3.a Consistent Navigation Patterns
- **SC / level:** 3.2.3 Consistent Navigation — AA.
- **What it covers:** Navigation repeated across pages must appear in the same relative order.
- **How to test:** Across pages of a site/section/app: find repeated navigation components (menus, search, TOC); verify main nav links are in the same relative order; multiple nav components in the same relative place and order.
- **Issue descriptions:**
  - Navigational elements that occur across multiple pages or screens are not presented in the same relative order. (inconsistent-nav, "issue", serious)

## 3.2.4.a Consistent Identification
- **SC / level:** 3.2.4 — AA.
- **What it covers:** Components with the same function across pages must be identified consistently.
- **How to test (manual and/or SR):** Find repeated UI elements (links, buttons, active/informational icons); check accessible name (Chrome DevTools > Elements > Accessibility > Computed Properties) or listen with SR; same function → consistent label/name/text alternative.
- **Issue descriptions:**
  - Components are labeled differently on different pages or screens, though they have the same function. (inconsistent-component-id, "issue", serious)
  - The form control is identified differently on different pages or screens, though it has the same function. (inconsistent-form-id, "issue", serious)
  - The link/image link is identified differently on different pages, though it has the same target. (inconsistent-link, "issue", serious)

## 3.2.6.a Consistent Help
- **SC / level:** 3.2.6 — A (WCAG 2.2).
- **What it covers:** A help mechanism repeated across a set of pages must be in the same relative order, unless the user changes it.
- **How to test:**
  1. Identify IF help exists: human contact details (phone, email), human contact mechanism (live chat), self-help (FAQ), fully automated contact (chatbot) — or links to them. None → Not Applicable.
  2. If present, check whether it appears on other pages of the set. Only on the assessed page → N/A. Dropping one or all help mechanisms from a page does NOT fail.
  3. If on multiple pages, each mechanism is in the same relative **programmatic** order (e.g. header, footer) on each page.
- **Issue descriptions:**
  - Help mechanism is not in a programmatically consistent location. (help-not-consistent, "issue", moderate)
- **Best practices:** same help on all pages (help-all-always-available, moderate); help on every page (help-always-available, moderate); consistent across whole site (help-consistent-every-page, minor); availability hours described (help-time-described, moderate); same visual AND programmatic location (help-visually-consistent, moderate).
- **Notes:** Help not required. "Set of pages" = pages sharing purpose and author (workflow such as job application/cart/insurance; "Investor Relations", "Newsroom" sections). Visual location may vary if programmatic location is the same. Programmatic location may change with viewport but must be consistent across pages at the same viewport size.

## 2.4.5.a Multiple Ways
- **SC / level:** 2.4.5 — AA.
- **What it covers:** At least two ways to find pages in a set.
- **How to test:** N/A if page not in a set of related pages, or page is a result of / step in a process. Otherwise verify ≥2 ways: links between pages, navigation menus, site search, site map, TOC, list of related pages.
- **Issue descriptions:**
  - Fewer than two ways to find other pages on the site are provided. (structure-finding-pages-difficult, "issue", moderate)
- **Note:** For a 3–4 page site with all pages linked from home, links to/from home may suffice.

---

## 3.3.7.a Redundant Entry
- **SC / level:** 3.3.7 — A (WCAG 2.2).
- **What it covers:** In a multi-step process, users must not re-enter info already entered or provided, with exceptions.
- **How to test:**
  1. Identify processes requiring data entry; walk the whole process.
  2. If same data requested twice, check for support: auto-populated, or available to select (dropdown/radio/checkbox, copy-paste from same screen, "billing same as shipping" checkbox).
  3. Otherwise check exceptions: re-entry essential (memory game); security (confirm new password); info no longer valid.
- **Issue descriptions:**
  - Process requires a user to re-enter information. (redundant-entry-required, "issue", moderate)
- **Best practice:** show/hide password feature (auth-show-password, "best-practice", moderate).
- **Notes:** Single process only; no requirement to remember data across sessions or after navigating away. Process can span domains (3rd-party payment in scope). Doesn't apply if data was provided by a different method (e.g. uploading a résumé).

## 3.3.8.a Accessible Authentication (Minimum)
- **SC / level:** 3.3.8 — AA (WCAG 2.2).
- **What it covers:** Authentication must not rely on a cognitive function test unless an alternative method or assisting mechanism exists; recognition of common objects / user-provided content is exempt.
- **How to test:** For each step of each authentication flow (per client questionnaire), ONE of: a method/path with no cognitive function test; OR a mechanism to assist (allow password managers/browser autofill — don't block; allow copy-paste for transcription).
- **Issue descriptions:**
  - Authentication process requires the completion of a non-exempted cognitive function test and no mechanism is available to assist the user in completing the cognitive function test. (auth-requires-cognitive-function, "issue", critical)
- **Notes:**
  - Applies to all steps incl. MFA, account recovery, username/password change.
  - Cognitive function tests: memorizing (username, password, characters, images, patterns), transcription (typing OTP), correct spelling, calculations, puzzles, CAPTCHAs.
  - Not cognitive tests: name, email, phone number.
  - CAPTCHAs: only in scope during authentication. Typing letters/numbers seen → fail. "Select all pictures with [common object]" → pass.

---

## 2.3.1.a Flashing Content
- **SC / level:** 2.3.1 Three Flashes or Below Threshold — A. Needs sight.
- **What it covers:** No content flashing >3 times/second unless small, low-contrast and below general flash thresholds.
- **How to test:**
  1. Find flashing/blinking content (page or video); count flashes in 1 s (or in 10 s ÷ 10).
  2. ≤3/s → pass.
  3. >3/s → test the size exception (flashing area <25% of 10° visual field) with PEAT (Windows, free; must use Firefox: Capture → replay → Analyze Video → review results) or HardingFPA (paid).
- **Issue descriptions:**
  - Content flashes more than 3 times per second and exceeds 25% of 10 degrees of visual field in area. (content-flashing-big, "issue", blocker)
- **Best practice:** avoid flashing content at all (content-flashing, "best-practice", serious).

## 2.1.4.a Character Key Shortcuts
- **SC / level:** 2.1.4 — A.
- **What it covers:** Single-character key shortcuts must be turn-off-able, remappable, or active only on focus.
- **How to test:**
  1. Ask the developer (in writing) whether single-character shortcuts exist; document Q&A.
  2. Check Help docs; try Shift+? and Ctrl+? to show a shortcut list. Check every page (don't assume same shortcuts).
  3. Find shortcuts triggered by one printable character (letter, number, punctuation, symbol).
  4. If any, one must hold: **Turn off**; **Remap** to include non-printable keys (Ctrl, Alt, Cmd); **Active only on focus** of the relevant component.
- **Issue descriptions:**
  - Single character key shortcuts exist and do not have at least one of these required options: ability to turn off single character key shortcuts, ability to remap to a non-singular key shortcut, OR are only active when the appropriate user interface component has focus. (keyboard-character-key-shortcuts, "issue", serious)
- **Reality check:** a speech-input (Dragon) user focused on a text field can speak any single character without triggering shortcuts. Example: Gmail shortcuts can be turned off.

## 2.5.2.a Pointer Cancellation
- **SC / level:** 2.5.2 — A.
- **What it covers:** Single-pointer functionality: no down-event, abort/undo, up reversal, or essential.
- **How to test:** Find controls with actions that cannot be undone; if triggerable by single pointer, at least one: **No down-event** (not triggered on down); **Abort/Undo** (fires on up, with abort before completion or undo after); **Up reversal** (up-event reverses down-event outcome).
- **Issue descriptions:**
  - Control submits an irreversible action on the down event. (touch-down-event, "issue", serious)
- **Exception (essential):** must fire on pointer down — on-screen piano, on-screen keyboard emulator, timing games (skeet shooting).

## 2.5.4.a Motion Actuation
- **SC / level:** 2.5.4 — A. Needs sight; requires a tablet/mobile with motion sensors.
- **What it covers:** Functionality triggered by device motion (shake, tilt) or user gestures detected by sensors/camera must be disableable and operable without motion.
- **How to test:**
  1. On a device with motion sensors, identify functionality triggered by device motion or user motion detected by the device.
  2. For each: motion actuation can be disabled AND function works without motion.
  3. Double-check by asking developers in writing; document.
- **Issue descriptions:**
  - Motion actuation cannot be disabled. (motion-actuation-cannot-disable, "issue", serious)
  - Motion actuation disrupts or disables system level features. (motion-actuation-disrupts-system, "issue", serious)
  - Functionality can only be activated via motion actuation (such as shaking or tilting the device). (motion-actuation-required, "issue", serious)
- **Not covered / exceptions:** user movement via geolocation/beacons; events not intentional user gestures; indirect motion from operating keyboard/pointer/AT. Essential (pedometer). Supported interface (AT using head/eye tracking).

---

## 1.2.1.a Text Transcript (Prerecorded Audio Only)
- **SC / level:** 1.2.1 — A. Needs hearing.
- **What it covers:** Prerecorded audio-only (mp3, podcasts) needs a descriptive text transcript.
- **How to test:** Find audio-only media; ensure a transcript exists that is available to all users, includes all essential dialogue, identifies speakers, describes essential sound effects. Representative testing: listen 15–30 s to confirm the transcript.
- **Issue descriptions:**
  - A text transcript is provided, but it is incorrect or inadequate. (text-transcript-inadequate, "issue", serious)
  - A text transcript is provided but some of the dialogue is missing. (text-transcript-incomplete, "issue", serious)
  - No text transcript is provided. (text-transcript-missing, "issue", critical)
  - A text transcript is provided but it doesn't describe all important sound effects. (text-transcript-undescribed-effects, "issue", serious)
  - A text transcript is provided but it doesn't identify all the speakers. (text-transcript-unidentified-speakers, "issue", moderate)
- **Best practice:** transcript easy to find, next to the media (text-transcript-hard-to-find, "best-practice", moderate).
- (Video-only = 1.2.1.b, referenced but not detailed in this doc.)

## 1.2.2.a Captions (Prerecorded)
- **SC / level:** 1.2.2 — A. Needs sight and hearing.
- **What it covers:** Prerecorded video with audio needs synchronized captions.
- **How to test:** Find video-with-audio (audio/video-only → 1.2.1.a/b). Captions closed or open. Verify: visible, synchronized, identify speakers not apparent visually, full dialogue, important music/sound effects. Representative: watch 30–60 s.
- **Issue descriptions:**
  - Captions are provided for recorded media, but they are incorrect or inadequate. (captions-inadequate, "issue", serious)
  - Captions are provided for recorded media, but some of the dialogue is missing. (captions-incomplete, "issue", serious)
  - Captions are not provided for the recorded multimedia content. (captions-missing, "issue", critical)
  - Captions are provided for recorded multimedia, but they are difficult to read due to poor contrast between the captions and their background. (captions-not-clearly-visible, "issue", serious)
  - Captions are provided for recorded multimedia, but they are not synchronized with the multimedia. (captions-not-synchronized, "issue", serious)
  - Captions are provided for recorded multimedia, but they do not describe all important sound effects. (captions-undescribed-effects, "issue", serious)
  - Captions are provided for recorded multimedia, but they do not identify all the speakers. (captions-unidentified-speakers, "issue", moderate)
- **Best practice:** full transcript including caption + description content (video-transcript-missing, "best-practice", serious).
- **Exception:** not required when the media is an alternate presentation of info already in text on the page (e.g. video for dyslexic users repeating page text).

## 1.2.4.a Captions (Live)
- **SC / level:** 1.2.4 — AA. Needs sight and hearing.
- **What it covers:** Live video with audio needs synchronized captions.
- **How to test:** Same criteria as 1.2.2.a for LIVE content (prerecorded → 1.2.2.a); representative 30–60 s.
- **Issue descriptions:** same set with `-live` suffix:
  - Captions are provided for live media, but they are incorrect or inadequate. (captions-inadequate-live, "issue", serious)
  - Captions are provided for live media, but some of the dialogue is missing. (captions-incomplete-live, "issue", serious)
  - Captions are not provided for the live multimedia content. (captions-missing-live, "issue", critical)
  - Captions are provided for live multimedia, but they are difficult to read due to poor contrast between the captions and their background. (captions-not-clearly-visible-live, "issue", serious)
  - Captions are provided for live multimedia, but they are not synchronized with the multimedia. (captions-not-synchronized-live, "issue", serious)
  - Captions are provided for live multimedia, but they do not describe all important sound effects. (captions-undescribed-effects-live, "issue", serious)
  - Captions are provided for live multimedia, but they do not identify all the speakers. (captions-unidentified-speakers-live, "issue", moderate)

## 1.2.5.a Audio Descriptions (Prerecorded)
- **SC / level:** 1.2.5 — AA. Needs sight and hearing.
- **What it covers:** Prerecorded video with visual-only essential info needs a synchronized audio description track.
- **How to test:** Find video with audio. If visuals add no info beyond audio (reporter reading news) → not required. Otherwise verify an audio description conveys essential visual content. Representative: watch a typical portion.
- **Issue descriptions:**
  - The audio description provided is not correct or is inadequate. (audio-description-inadequate-aa, "issue", serious)
  - An audio description is not provided. (audio-description-missing, "issue", critical)
- **Best practice:** AD easy to find next to the video (audio-description-hard-to-find, "best-practice", moderate).
- **Notes:** Visual text in the video (title, speaker name) also present as real page text counts as accessible. Relationship with 1.2.3.a:
  - No AD and no text description → 1.2.3.a FAIL, 1.2.5.a FAIL.
  - Only text description → 1.2.3.a PASS, 1.2.5.a FAIL.
  - Only AD → both PASS. Both → both PASS.

## 1.2.3.a Text or Audio Description (Prerecorded Video – with Dialogue)
- **SC / level:** 1.2.3 Audio Description or Media Alternative — A. Needs sight and hearing.
- **What it covers:** Prerecorded video with visual-only essential info needs a full text description OR an audio description.
- **How to test:** Find video with audio. If visuals add nothing beyond audio → not required. Otherwise verify one: synchronized audio description, OR full text description of scene changes, expressions, essential visual info. Representative portion.
- **Issue descriptions:**
  - The audio description provided is not correct or is inadequate. (audio-description-inadequate, "issue", serious)
  - Neither a text description nor audio description is available for multimedia content. (nonvisual-description-missing-multimedia, "issue", serious)
  - The text description provided is not correct or is inadequate. (text-alternative-inadequate, "issue", serious)
- **Best practices:** audio-description-hard-to-find; text-transcript-hard-to-find (both "best-practice", moderate).
- **Notes:** same embedded-text rule and 1.2.3/1.2.5 pass/fail matrix as above. Ideally AD is a separate toggleable track.

## 1.4.2.a Audio Control
- **SC / level:** 1.4.2 — A. Needs hearing.
- **What it covers:** Audio that auto-plays >3 s must be stoppable, pausable, mutable, or volume-adjustable.
- **How to test:** If media auto-plays audio lasting >3 s, verify it can easily be stopped/paused/muted or volume adjusted by keyboard alone, and the control is independent of overall system volume.
- **Issue descriptions:**
  - Audio starts playing automatically, lasts more than 3 seconds, and does not have an accessible mechanism to stop, pause, mute or adjust the volume of the audio. (audio-autoplay, "issue", critical)
