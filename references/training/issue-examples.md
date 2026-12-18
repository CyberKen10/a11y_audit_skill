> **Uso en a11y-audit v12:** banco de ejemplos del training (ejercicio integrador) para el **contenido**: qué poner en Steps, Expected, Actual, Suggested resolution y User Impact, los textos de impacto por SC y los snippets de solución. El **estilo** no se toma de aquí: lo marcan `core/instructions.md` (comillas dobles rectas, título `Section - Component - Problem`, colores en palabras en títulos y OO) y la guía del cliente. Los ejemplos usan a veces comillas simples o títulos sin ruta, y en eso no se imitan. Las prioridades observadas son orientativas; manda la Wiki o el proyecto. Los nombres de proyectos o clientes de los ejemplos son contexto histórico del training, no datos para otros clientes.

# Accessibility issue format (distilled from the training spreadsheets)

Sources: `Plantilla_para_ejercicio_integrador.xlsx` (sheets "Original", "Issues", "Leyenda"), `Plantilla_para_ejercicio_integrador_-_Kendry.xlsx` (trainee version), `Soluciones_generales.xlsx` (sheets "Solutions", "Solutions Updated", "UTest user impacts" only).

## 1. Issue columns

### 1.1 Column set in the "Original" sheet (expert-written issues)

| # | Column | What goes in it |
|---|--------|-----------------|
| A | Ready to add ? | Status flag (empty in all example rows). |
| B | Title | Short statement of the failure (median ~8 words / ~50 characters). Describes the symptom, not the WCAG number. |
| C | Steps | Optional prerequisites block, then numbered reproduction steps: environment (browser/AT) + URL, how to reach the element, and a final "Note / Verify / Check how ... is announced" step. |
| D | Bug Type | Testing category (values below). |
| E | Priority | Critical / High / Medium / Low (left blank in some examples). |
| F | Expected Result | What a conforming implementation does (usually phrased with "should", or as a present-tense statement of correct behaviour, often with an example announcement). |
| G | Actual Result | What actually happens, often followed by `HTML:` / `CSS:` snippets of the offending code, `Other occurrences:` list and `Note:` lines. |
| H | Suggested resolution(s) | The fix (imperative/"Consider ..." phrasing, attribute/element names, example values), followed by one or more reference links (W3C Understanding / Technique / WAI tutorial / APG / MDN / WebAIM / expert blogs), often introduced by "For more information:". |
| I | Failed checkpoint | WCAG success criterion number only, e.g. `1.3.1`, `4.1.2`. |
| J | User Impact | One or two sentences describing who is affected and how (see section 4 for reusable texts). |

### 1.2 Column set in the "Issues" sheet (the evaluation template students fill)

Columns (A to R): `To review` | `Total` | `Ident.` | `Redac.` | `Sol.` | `SS` | `CP` | `Comments` | `Issue Title [Page section - Title]` | `Bug Type` | `Priority` | `Action Performed [Steps]` | `Expected Result` | `Actual Result` | `Suggested resolution(s)` | `Evidence [SS or Video]` | `Failed checkpoint` | `User Impact`

Notes:
- The title header hints at the pattern `[Page section - Title]`. Some expert titles in "Original" follow the related pattern `<Bug Type>: <Page>: <title>`, e.g. "Screen Reader: Home page: Skip-link focus is not implemented correctly", "Other A11y: Home page: Image of text is used on the YouTube image link", and cross-references to other issues use the same form ("Screen Readers: Help Center: More asked questions link role is not announced").
- `Evidence [SS or Video]` = screenshot or video of the issue (an issue is scored on its screenshot, see legend).
- The sheet also has three extra sections below the issues: "Justificacion de los CPs asignados que no generen issues", "Otros issues de CPs no asignados en el ejercicio (Plus)", "Triage - Missing Issues de los CPs del ejercicio (Experto)".

### 1.3 Legend ("Leyenda" sheet), translated

- Column A: the status of the issue.
- Columns I to R: the issue write-up itself.
- Columns B to G: evaluation of each issue out of 5 points, max 1 point per column:
  - Ident. = score for identifying the issue
  - Redac. = score for the wording/write-up of the issue
  - Sol. = score for the solution
  - SS = score for the screenshot (evidence)
  - CP = score for the checkpoint (correct SC)
  - Total = sum of the 5 columns
- Column H: all comments about the issue.
- Section "Justificacion de los CPs asignados que no generen issues": students must justify each assigned checkpoint that produced no issue (i.e. every checkpoint tested needs either an issue or a pass justification).
- Section "Otros issues de CPs no asignados en el ejercicio": students may add issues for checkpoints not assigned to them, once the assigned ones are covered (a plus in the evaluation).
- Section "Triage - Missing Issues de los CPs del ejercicio (Experto)": the expert lists missing issues found during review (only for assigned checkpoints) so the student knows what they missed.

So the quality bar for each issue is: correct identification, clear wording, a concrete solution, a screenshot, and the correct checkpoint.

### 1.4 Allowed values

**Bug Type** (normalised from the values seen; the sheet has spelling/case variants such as "Screen reader", "Screen Readers", "Other a11y", "OtherA11y"):
- `Screen Readers` (most common; used for name/role/value, structure/semantics, headings, landmarks, lists, tables, alt text, focus management with AT, announcements)
- `Keyboard Navigation` (keyboard operability, focus visible, tab order, skip links)
- `Color Contrast` (1.4.3 text contrast, 1.4.11 non-text contrast; one row uses `Color` for 1.4.1 use of color)
- `Zoom` (1.4.4 resize text, 1.4.10 reflow, 1.4.12 text spacing)
- `Other A11y` (timing, page title, language, visible labels/instructions, error identification/suggestion, autocomplete, orientation, images of text, use of color)
- `HTML Validator` (4.1.1 parsing: duplicate ids, invalid nesting; one row uses `HTML` for invalid list markup under 1.3.1)

**Priority**: `Critical`, `High`, `Medium`, `Low` (blank in ~1/3 of example rows). No definitions are given in the sheets; observed usage:
- Critical: session timeout with no warning that disconnects the user (2.2.1). (Trainee also used Critical for "no keyboard navigation at all" and keyboard trap.)
- High: 2.1.1 non-keyboard-operable controls, 1.4.3 text contrast failures, focus not visible on a key control, tables/lists with no semantics in some cases, dialog buttons not focusable, combobox not accessible, errors not announced, 4.1.1 duplicate ids.
- Medium: most 4.1.2 state/name issues, most 2.4.3 focus management issues, missing instructions/labels (3.3.2), status messages (4.1.3), label in name (2.5.3).
- Low: most 1.3.1 structural issues (landmarks, list semantics, required not announced), decorative/hidden images announced, chevron/radio non-text contrast, autocomplete, asterisk meaning, focus outline barely visible.

**Failed checkpoint**: a WCAG 2.x SC number. Seen in the examples: 1.1.1, 1.3.1, 1.3.2, 1.3.4, 1.3.5, 1.4.1, 1.4.3, 1.4.4, 1.4.5, 1.4.10, 1.4.11, 1.4.12, 2.1.1, 2.2.1, 2.2.2, 2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.6, 2.4.7, 2.5.3, 3.1.1, 3.3.1, 3.3.2, 3.3.3, 4.1.1, 4.1.2, 4.1.3. Most frequent: 1.3.1 (31), 4.1.2 (23), 2.4.3 (15), 1.1.1 (11).

## 2. Writing conventions observed in the expert examples

### Title
- Short, plain statement of the defect from the user's perspective: "Focus is not visible on dropdown", "Accordion items don't announce state", "No main landmark on the page", "Grey placeholder fails contrast on white background", "Session timeout not announced".
- Names the specific component in quotes when useful: "Loading animation on the \"Continuar\" button is not announced", "Focus not trapped in 'Add to cart' dialog".
- Uses "Multiple ..." when the same defect affects several instances ("Multiple buttons have no visible focus outline", "Multiple modals are announced without a dialog role or label") and then lists them under "Other occurrences" in Actual Result.
- Does not contain the SC number. Occasionally a parenthetical qualifier is prepended/appended: "(Text fails against Bg) ...", "(Focused state fails CC ) ...", "... (Keyboard/Screen Readers)", "... in Firefox", "... on mobile".
- Optional prefix pattern `<Bug Type>: <Page/section>: <title>` (see 1.2).

### Steps
- Optional first block: `Prerequisite:` / `Prerequisites:` / `Pre-requisites:` / `Precondition:` with bullet lines (e.g. "- the user is logged in", "- the user is not logged in", "- Viewport is set to 1920x1080", "- resize the browser window to 320 CSS pixels wide", "-Log into the ... VPN").
- Step 1 states the environment and URL. Typical openings:
  - "1. Using any desktop or mobile browser, open the site <url>"
  - "1. Using any desktop browser, open <url>"
  - "1. Using Chrome browser, open the URL: <url>"
  - "1. Using desktop Chrome or Firefox open <url>"
  - "1. Using JAWS+Chrome or NVDA+Firefox, open <url>"
  - "1. Using JAWS+Chrome, NVDA+Firefox, TalkBack+Chrome, or iOS VoiceOver+Safari, open <url>"
  - "1. Using NVDA+Firefox, JAWS+Chrome, or iOS VoiceOver+Safari open <url>"
  (AT+browser pairs are written as `NVDA+Firefox`, `JAWS+Chrome`, `iOS VoiceOver+Safari`, `TalkBack+Chrome`.)
- Middle steps give exact keystrokes/gestures, with desktop and mobile variants in parentheses: "Press the Tab key (desktop) or swipe (mobile) to ...", "press Enter (desktop) or double tap (mobile) to activate", "Press 'D' key (NVDA) 'R' key (JAWS) ... to navigate through the page landmarks", "Press the H key to navigate through the heading on the page", "Press the G key to navigate through the images", "press down arrow (desktop) or swipe (mobile)".
- Final step says what to observe: "Note how the content is displayed", "Note if ... is announced as such", "Verify if ...", "check announcement", "listen to how it is announced", "Measure the ... against its white background", "Zoom the page to 200% and observe if all text can be read", "Inspect the page's code and verify ...".
- Text spacing steps list the four WCAG 1.4.12 values verbatim (line height 1.5, paragraph spacing 2x, letter spacing 0.12, word spacing 0.16).
- Some source rows start at step 2/3 or "…..." because earlier steps were shared/merged in the original tracker; a complete issue should always include the opening "Using ... open <url>" step.

### Expected Result
- States the conforming behaviour, mostly with "should" (93 of ~150 rows) or a present-tense statement: "When 'See perks details' button is focused, it has visible focus outline.", "Focus is trapped inside 'Daily online exclusives' dialog."
- Gives the expected screen reader announcement as an example in quotes, comma-separated in AT order (name, role, state, position): `'Your orders, button, collapsed'`, `'Search, button, disabled'`, `'Payment Methods, group, Visa 1111 Preferred, radio button, checked, 1 of 3'`, `"Sam's Club - Home page"`, `'Do you have any allergies?, dialog'`.
- Re-uses standard wording per SC, e.g. contrast: "The contrast ratio of the text against the background should be at least 4.50:1 for small text and 3.00:1 for large text (14pt bold or 18 pt+)"; non-text contrast: "The boundaries of the inputs must have a sufficient contrast of 3 to 1 with the adjacent background."; reflow: "Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for vertical scrolling content at a width equivalent to 320 CSS pixels."; resize: "All text should be readable and there should be no loss of content at 200% zoom".
- Ends with "or similar" when suggesting example text.

### Actual Result
- Mirrors the Expected Result in negative form ("When focused, the link has no visible focus outline.") then adds evidence.
- Quotes the actual announcement in double quotes: `The link is announced twice: "Sam's Club - Home page, link, SamsClub.com Home".`, `we hear "Bentonville club page"`.
- Contrast: gives size, weight, foreground hex, background hex and ratio: "The placeholder text is small 14px (10.5 pt) with font-weight 400 (No bold), the color is #BFCAD1 and the background color is #FFFFFF which gives an insufficient color contrast of 1.66:1".
- Pastes the offending markup/CSS after `HTML:` / `CSS:` / `HTML Affected:` labels (67 of ~150 rows).
- Lists additional places under `Other occurrences:` / `Other Occurrences:` (numbered or dashed), and caveats under `Note:` / `Note that ...` (e.g. differences per browser/AT or mobile).
- When behaviour differs per environment, lists each: "- Firefox/Chrome keyboard-only: ...", "- NVDA+FF/JAWS+Chrome: ...", "- iOS VO+Safari: ...".

### Suggested resolution(s)
- Starts with an action verb or "Consider ...": most common openings are "Ensure that ...", "Consider using ...", "Consider implementing ...", "Update the ...", "Consider defining ...", "Implement the ...", "Review the ...", "Remove ...", "Add ...".
- Names concrete HTML/ARIA/CSS: `aria-expanded`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-invalid="true"`, `role=status` / `aria-live="polite"`, `disabled` / `aria-disabled`, `<main>`, `<h2>`, `<ul>`, `tabindex=0`, `outline: none` removal, `autocomplete` tokens (`given-name`, `family-name`), `lang="es"`, null `alt`.
- Contrast fixes always propose a passing colour with its ratio: "Consider using a darker color for the text, i.e., #757575, which will give the color contrast ratio of 4.6:1."
- Ends with references, usually after "For more information:" and often as a dashed list. 144 of 151 rows include at least one link. Typical sources: `https://www.w3.org/WAI/WCAG21/Understanding/<sc-slug>` (timing-adjustable, reflow, contrast-minimum, non-text-contrast, text-spacing, page-titled, focus-visible, label-in-name, error-identification, error-suggestion, identify-input-purpose, use-of-color, resize-text), `https://www.w3.org/WAI/WCAG21/Techniques/...` (C28, G195, H57, ARIA1, ARIA8, ARIA14, ARIA17, ARIA21), WAI tutorials (images, headings, forms grouping, tables), WAI-ARIA Authoring Practices examples (accordion, dialog-modal, checkbox, combobox, disclosure), MDN, WebAIM, Deque, TPGi, Scott O'Hara, Adrian Roselli.
- May reference related issues ("This issue is related to ...", "see the following issue for the group label: '...'") and suggest an ideal plus an alternative ("Note that ideally a <button> should be used instead of an <a> element.", "As an alternative might be to ...").

### Failed checkpoint
- Only the SC number (e.g. `2.4.7`).

### User Impact
- One or two sentences naming the affected user group and the consequence, in third person, future/conditional tense: "Keyboard users won't be able to use the control and functionality", "The users of screen readers might not understand how the page is structured.", "The users with low vision won't be able to see the placeholder text."
- Typical subjects: "Screen reader users", "The users of screen readers", "Keyboard users", "Users with low vision", "Speech input users", "Users who rely on using a zoomed in view", "Users with motor disabilities".

### Tone
- Impersonal, factual, English. Mostly "the user", "screen reader users", "we hear" is occasionally used when quoting announcements; one expert row slips into first person ("when i am moving throughout the application") which is not the norm.
- Polite suggestion verbs ("Consider ...", "Ensure ...", "One option could be ...", "or similar").

### Trainee file (Kendry) and reviewer feedback
- The "Original" and "Leyenda" sheets are identical to the base template.
- The "Issues" sheet contains 11 trainee issues (barcelo.com: 2 x 1.4.3 contrast, 1.4.1 use of color, 2.1.1 no keyboard navigation, 2.1.2 keyboard trap, 6 x 4.1.2 name/role/state). Steps use "1-Using Chrome browser, open the URL: ...", "2-Activate a screen reader, such as NVDA."
- No reviewer feedback is present: the `Comments` column is empty, the score columns (Ident./Redac./Sol./SS/CP) are empty and Total is 0; the "Justificacion", "Plus" and "Triage - Missing Issues" sections are empty.
- Compared with the expert rows (observation, not reviewer feedback): the trainee issues mostly lack reference links (only the contrast ones have the Understanding link), have no `HTML:` evidence, no quoted actual announcements, and the Evidence column is empty.

## 3. Example issues (verbatim from the "Original" sheet)

Copied verbatim; only the spreadsheet escape sequences were converted (literal "\n" to line breaks, "\_" to "_"). Blank fields show `NaN` as in the source. Test-account credentials in example 13 were redacted.

### Example 1: Timing adjustable (2.2.1)  (source: Original sheet, issue row 1)

```text
Title: User is not given enough time to interact with dialog
Steps:
1. Using any desktop or mobile browser open https://www.samsclub.com/shockingvalues?xid=hdr_shop-all-savings_shocking-values
2. In 'Today's new arrivals' or 'All Shocking Values' section, press 'Add to cart' button
3. Once 'in cart' overlay appears, interact with it or leave it idle for a few seconds and observe dialog's behaviour
Bug Type: Other A11y
Priority: NaN
Expected Result: The overlay stays on the screen until dismissed by the user.
Actual Result: The overlay disappears quickly after a few seconds.
Suggested resolution(s):
Ensure that the user is given enough time to interact with 'in cart' overlay and the overlay stays on the screen until dismissed by the user.
https://www.w3.org/WAI/WCAG21/Understanding/timing-adjustable
Failed checkpoint: 2.2.1
User Impact: People with disabilities such as blindness, low vision, dexterity impairments, and cognitive limitations may require more time to read content or to perform functions, if functions are time-dependent, it will be difficult for some users to perform the required action before a time limit occurs.
```

### Example 2: Reflow (1.4.10)  (source: Original sheet, issue row 4)

```text
Title: Content does not reflow correctly at 320px
Steps:
Prerequisites:
- resize the browser window to 320 CSS pixels wide

1. Using any desktop browser, open the site https://www.samsclub.com
2. Note how the content is displayed
Bug Type: Zoom
Priority: NaN
Expected Result: Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for vertical scrolling content at a width equivalent to 320 CSS pixels.
Actual Result:
Once the page width is set to 320 CSS pixels:
- a horizontal scrollbar appears – most of the content is within the confines of the 320px viewport but some of it breaks out and the scrollbar must be used to access it
- many of the page elements do not reflow and overlap each other, making it difficult to read or understand the content - this includes item images, names, and ratings
Suggested resolution(s):
Review the CSS classes and container sizes to ensure content can be presented without loss of information or functionality at 320px width. Ensure that the whole content is displayed and accessible for users without requiring to use a horizontal scrollbar.

It’s recommended to call the mobile view when the user zooms the page so that all content is present, actionable and presented in a single column

https://www.w3.org/WAI/WCAG21/Understanding/reflow.html
Failed checkpoint: 1.4.10
User Impact: The user is not able to see or understand much of the page content when using it at this zoom level.
```

### Example 3: Resize text / 200% zoom (1.4.4)  (source: Original sheet, issue row 5)

```text
Title:
Some text is cut off at 200% zoom
Note: The resolution in this issue is not as specified for Dq (1366px by 768 px) use the Dq's for other clients but WM
Steps:
Prerequisites:
- Viewport is set to 1920x1080

1. Using any desktop browser, open https://help.samsclub.com/?xid=hdr_account_help-center
2. Zoom the page to 200% and observe if all text can be read
Bug Type: Zoom
Priority: NaN
Expected Result: All text should be readable and there should be no loss of content at 200% zoom
Actual Result:
Some of the text within the collapsed ‘Sam’s Club Credit’ section is cut off and cannot be read

HTML/CSS:
<div class="samsBoxCont sams-club-credit"> …
<div class="samsBoxSubtxt" tabindex="0">Make a credit card payment. <br> For other credit card related questions please call:<br> (800) 964 - 1917 for personal credit<br> (800) 203 - 5764 for business credit<br></div> …
</div>

.samsBoxCont, .samsAddtnBoxCont {
height: 190px !important;
}
Suggested resolution(s):
The height of the parent container for this section is set in pixels, which does not resize to the correct height to fit in all the zoomed text. Redesign this section to use scale-independent units that will resize correctly.

https://www.w3.org/WAI/WCAG21/Techniques/css/C28
Failed checkpoint: 1.4.4
User Impact: Users who rely on using a zoomed in view will be unable to access some of the page content
```

### Example 4: Text contrast (1.4.3)  (source: Original sheet, issue row 29)

```text
Title: Grey placeholder fails contrast on white background
Steps:
Prerrequisite
-Log into the Openbank VPN

1. Using Chrome browser, open the URL: https://clientes.stg.mb.openbank.es/login
2. Measure the gray placeholder text against the white background on the "Número de documento" input field
Bug Type: Color Contrast
Priority: High
Expected Result: The contrast ratio of the text against the background should be at least 4.50:1 for small text and 3.00:1 for large text (14pt bold or 18 pt+)
Actual Result:
The placeholder text is small 14px (10.5 pt) with font-weight 400 (No bold), the color is #BFCAD1 and the background color is #FFFFFF which gives an insufficient color contrast of  1.66:1


CSS:
.gebCLk::placeholder {
    opacity: 0.5;
    color: rgb(127, 149, 162);
}
Suggested resolution(s):
Consider using a darker color for the text, i.e., #757575, which will give the color contrast ratio of 4.6:1.

For more information:
https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum
Failed checkpoint: 1.4.3
User Impact: The users with low vision won't be able to see the placeholder text.
```

### Example 5: Non-text contrast (1.4.11)  (source: Original sheet, issue row 33)

```text
Title: Fields' grey borders on white background fail contrast requirements (Verify)
Steps:
Prerequisite:
-Log into the Openbank VPN
1. Using Chrome browser, open the URL: https://clientes.stg.mb.openbank.es/login
2. Press the Tab key to navigate through the page until getting to the "Tipo de documento" dropdown and press the Down arrow to expand the options.
3. Press the Down arrow until the NIE option is focused and press the Enter key to selecte it.
4. Press the Tab key to reach the "Numero de documento" and type a valid NIE number (Z6504501Z ).
5. Press the tab key to reach the "Continuar" button and press the Enter key to activate it.
6. Once the new content is loaded, measure the color of the bottom border of the password digit field against its background.
Bug Type: Color Contrast
Priority: Medium
Expected Result: The boundaries of the inputs must have a sufficient contrast of 3 to 1 with the adjacent background.
Actual Result: The grey (#CCD5DA) bottom border of the password digit fields fails with a contrast ratio of  1.48:1 against its white (#FFFFFF) background.
Suggested resolution(s):
Consider defining a darker grey for the bottom border of the fields, for example, #8094A3, having, as a result, a contrast ratio of 3.14:1.

For more information: https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast
Failed checkpoint: 1.4.11
User Impact: Users with low vision have difficulty realizing where the control is due to its boundaries not contrasting with its background.
```

### Example 6: Keyboard operable (2.1.1)  (source: Original sheet, issue row 80)

```text
Title: Actionable image is not keyboard accessible
Steps:
Prerequisite:
-Log into the Openbank VPN
1. Using Chrome browser, open the URL: https://clientes.stg.mb.openbank.es/login
2. Press the Tab key to navigate through the page until getting to the "Tipo de documento" dropdown and press the Down arrow to expand the options.
3. Press the Down arrow until the NIE option is focused and press the Enter key to selecte it.
4. Press the Tab key to reach the "Numero de documento" and type a valid NIE number (Z6504501Z ).
5. Press the tab key to reach the "Continuar" button and press the Enter key to activate it.
6. Once the new content is loaded, try to operate the "Modify NIE" element (Pencil image) using the Keyboard.
Bug Type: Keyboard Navigation
Priority: High
Expected Result: The "Modify NIE" element (Pencil image) should be focused and operable using the Keyboard.
Actual Result: The "Modify NIE" element (Pencil image) is not focused using the Keyboard. This element can only be activated using the mouse click.
Suggested resolution(s):
Consider implementing this element as a button, according to ARIA. Ensure providing a tabindex=0, role button, and Enter/Space keyboard activation. Appraise setting the image as decorative, taking into account that the accessible name for this element will be provided using the aria-label attribute.
For more information:
https://www.deque.com/blog/accessible-aria-buttons/
Failed checkpoint: 2.1.1
User Impact: Keyboard users won't be able to use the control and functionality
```

### Example 7: Focus visible (2.4.7)  (source: Original sheet, issue row 85)

```text
Title: Multiple buttons have no visible focus outline
Steps:
1. Using desktop Chrome or Firefox open https://www.samsclub.com/join?pageName=aboutSams&xid=hdr_account_join-now&redirectURL=%2Fsams%2Fhomepage.jsp

 2. Tab to focus 'See perks details' button under the plan selection table
Bug Type: Keyboard Navigation
Priority: Medium
Expected Result: When 'See perks details' button is focused, it has visible focus outline.
Actual Result:
When 'See perks details' button is focused, it has no visible focus outline.

 HTML:
 <button class="sc-btn sc-jn-toggle" type="button" fakelink="true"><span>See perk details</span></button>

 CSS:
 .sc-btn {
 outline: none;

 Other occurrences:
 1. The same issue with 'Compare memberships' and 'FAQs' buttons.
Suggested resolution(s):
Remove CSS property outline: none and review the other CSS properties of the button, so when focused it has visible focus outline.
 http://www.outlinenone.com/
Failed checkpoint: 2.4.7
User Impact: Keyboard users won't know that the button is focused so will have difficulty working out where they are in the page.
```

### Example 8: Accessible name (4.1.2)  (source: Original sheet, issue row 35)

```text
Title: No accessible name provided for password digit fields
Steps:
Prerequisite:
-Log into the Openbank VPN

1. Using JAWS + Chrome browser, open the URL: https://clientes.stg.mb.openbank.es/login
2. Press the Tab key to navigate through the page until getting to the "Tipo de documento" dropdown and press the Down arrow to expand the options.
3. Press the Down arrow until the NIE option is focused, and press the Enter key to select it.
4. Press the Tab key to reach the "Numero de documento" and type a valid NIE number (Z6504501Z ).
5. Press the tab key to reach the "Continuar" button and press the Enter key to activate it.
6. Once the new content is loaded, press the Tab key until the password edit fields are reached.
7. Verify if they are announced with an accessible name
Bug Type: Screen Readers
Priority: Medium
Expected Result: The password digit fields must have a name, that can be programmatically determinable by assistive technologies.
Actual Result: There are no accessible names provided for the password digit fields. Once the screen reader reaches any of them, they are announced without a name, and the password type is the only announcement.
Suggested resolution(s):
Ensure using the visible label as a Label group for the fields. Consider providing an aria-label attribute with a descriptive value for every field. (i.e. "digit 1","digit 2" and so on)

This issue is related to row 47

For more information:
-https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA14
-https://www.w3.org/WAI/tutorials/forms/grouping/
Failed checkpoint: 4.1.2
User Impact: Screen reader users might not understand the purpose of the control due it is not correctly announced.
```

### Example 9: State announced (4.1.2)  (source: Original sheet, issue row 21)

```text
Title: Search button does not announce disabled state
Steps:
1. Using JAWS+Chrome, NVDA+Firefox, TalkBack+Chrome, or iOS VoiceOver+Safari, open https://help.samsclub.com/?xid=hdr_account_help-center
 2. Tab (desktop) or swipe (mobile) to focus the disabled Search button next to the ‘Search for an article’ input and listen to how it is announced
Bug Type: Screen reader
Priority: Medium
Expected Result:
As the Search button is disabled, it should clearly announce its disabled state, e.g.

 ‘Search, button, disabled’
Actual Result:
The Search button does not announce its disabled state, e.g.

 ‘Search icon, graphic’

 HTML:
 <img src="/euf/assets/themes/standard/images/icons/samsGreySearchIcon.svg" class="samsGreySearchIcon" alt="search icon" tabindex="0" style="">
Suggested resolution(s):
This issue should be fixed in conjunction with correctly implementing the element as a button, as mentioned in issue ‘Screen Readers: Help Center: The search magnifier is not announced as a button’

 Use either the HTML disabled attribute or the aria-disabled attribute in order to announce the disabled state when the element is visually and functionally disabled.

 https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled

 https://www.w3.org/TR/wai-aria-1.1/#aria-disabled
Failed checkpoint: 4.1.2
User Impact: The screen reader user wlll not understand that the button cannot be activated and when trying to activate may not hear any feedback.
```

### Example 10: Alt text (1.1.1)  (source: Original sheet, issue row 148)

```text
Title: Alt text for the image is inaccurate
Steps:
1. Using JAWS+Chrome or NVDA+Firefox or iOS VoiceOver+Safari or TalkBack+Chrome open https://www.samsclub.com/c/members-mark/4710101?xid=hdr_members-mark_see-all-members-mark
2. In the main carousel press down arrow (desktop) or swipe (mobile) to focus the image on the slide and check announcement
Bug Type: Screen Reader
Priority: NaN
Expected Result: The slide image is announced accordingly to the text on the image, i.e. 'Member's Mark TM, Outside for hours? Absolutely. Adventures, pool days and Member's Mark TM everything. Shop now'.
Actual Result: The announcement of the slide image doesn't fully reflect the text on image: "Spend hours outside this summer with Member’s Mark everything. Gear up for adventures, pool days and more. Shop now."
Suggested resolution(s):
Update alt text for the slide image, so it exactly repeats the text on image: 'Member's Mark TM, Outside for hours? Absolutely. Adventures, pool days and Member's Mark TM everything. Shop now'.
This should be repeated for all instances of image/image links that have visible text (if we cannot use real text)
https://www.w3.org/WAI/tutorials/images/informative/
Failed checkpoint: 1.1.1
User Impact: The users of screen readers would miss the exact information provided by the text on the slide.
```

### Example 11: Headings (1.3.1)  (source: Original sheet, issue row 91)

```text
Title: Incorrect heading levels applied
Steps:
2. In 'Payment method' section Tab (desktop) or swipe (mobile) to focus 'Change' button and press Enter (desktop) or double tap (mobile) to activate
3. Due to bug 'Screen Readers: Account/Checkout Preferences: Buttons 'edit'/'remove' incorrectly nested', click 'Edit' button for the preferred credit card
4. Press 'H' key (desktop) or rotate 2 fingers to trigger iOS VoiceOver rotor and select 'headings' mode, then swipe up and down to navigate through the page headings
Bug Type: Screen Readers
Priority: NaN
Expected Result:
The following logical heading structure is applied:
- H2 Subscriptions
- H3 Payment method
- H4 Edit credit card
- H5 Card information
- H5 Billing address
Actual Result:
The heading structure is incorrect, even though 'Edit credit card' is logically subheading of 'Payment method' and 'Card information' and 'Billing address' are subheadings of 'Edit credit card' - all those heading are at the same level 4.

HTML:
<h4 class="sc-account-section sc-account-subscription-edit-form-title">Payment method</h4>
<h4>Edit credit card</h4>
<h4>Card information</h4>
<h4>Billing address</h4>

Other occurrences:
1. The same issue when adding credit card. 'Payment method', 'Add credit card', 'Card information' and 'Billing address' headings are all H4.
2. Also seen in Account / Payment options as the same components are used
Suggested resolution(s):
Update the headings levels to:
- H2 Subscriptions
- H3 Payment method
- H4 Edit credit card
- H5 Card information
- H5 Billing address
https://www.tpgi.com/heading-off-confusion-when-do-headings-fail-wcag/
Failed checkpoint: 1.3.1
User Impact: The users of screen readers might not understand how the page is organised.
```

### Example 12: Status message (4.1.3)  (source: Original sheet, issue row 40)

```text
Title: Loading animation on the "Continuar" button is not announced
Steps:
Prerequisite
-Log into the Openbank VPN

1. Using JAWS+Chrome browser, open the URL: https://clientes.stg.mb.openbank.es/login
2. Press the Tab key to navigate through the page until getting to the "Tipo de documento" dropdown and press the Down arrow to expand the options.
3. Press the Down arrow until the NIE option is focused and press the Enter key to select it.
4. Press the Tab key to reach the "Numero de documento" and type a valid NIE number (Z6504501Z ).
5. Press the tab key to reach the "Continuar" button and press the Enter key to activate it.
6. Verify if the loading animation is getting announced.
Bug Type: Screen Readers
Priority: Low
Expected Result: The loading status message should be announced so that the user knows the page is performing an action, the equivalent of the displayed loading animation.
Actual Result: The screen reader does not announce the loading animation that is displayed in the button.
Suggested resolution(s):
Consider using an off-screen element with the text to announce (i.e. "Loading ...") that uses a status message (role=status ) or just using live regions (aria-live="polite") for the message.

For more information:
-https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions
-https://www.w3.org/TR/wai-aria-1.2/#status
Failed checkpoint: 4.1.3
User Impact: Users won't know that there is activity on the page, particularly if they are on a slow connection.
```

### Example 13: Form errors announced (1.3.1)  (source: Original sheet, issue row 66)

```text
Title: Error not getting announced on the fields
Steps:
1. Using JAWS+Chrome, open the URL: https://www.groupon.com/myprofile
 2. Press the Tab key to navigate through the page until getting to the "Email" and "Password" input fields and type the credentials: [test account credentials redacted]
 3. Press the Tab key to navigate the page until getting to the "Birthday" field
 4. Remove the values of the field using the Delete/Backspace key.
 5. Press the Tab key and verify if the displayed error is announced.
Bug Type: Screen reader
Priority: High
Expected Result: JAWS should announce the error message instantly when the error message has been displayed in the Birthday edit field. Once the field is focused, the error is announced as well.
Actual Result: JAWS does not announce the error message when displayed or when navigating using the tab key, and the field is focused.
Suggested resolution(s):
Consider associating the fields with the error by using an aria-describedby attribute referencing the element with the error. Appraise that once the validation is made, adding an aria-invialid= "true" and sending the focus first field with error to ensure its announcement.

 For more information:
 https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA1
 https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA21
 https://www.geeksforgeeks.org/set-the-focus-to-html-form-element-using-javascript/
Failed checkpoint: 1.3.1
User Impact: Screen reader users might get confused when not identifying errors on the field. They won't know which fields are with errors because no errors are announced when navigating the form.
```

### Example 14: Focus order / dialog focus trap (2.4.3)  (source: Original sheet, issue row 122)

```text
Title: Focus not trapped inside multiple dialogs (Keyboard/Screen Readers)
Steps:
1. Using JAWS+Chrome or NVDA+Firefox, open https://www.samsclub.com/shockingvalues?xid=hdr_shop-all-savings_shocking-values

 2. Tab to focus 'Email me' button and press Enter to activate
 3. Once 'Daily online exclusives' dialog is opened, Tab to navigate through its content
Bug Type: Screen reader
Priority: Medium
Expected Result: Focus is trapped inside 'Daily online exclusives' dialog.
Actual Result:
Focus is not trapped inside 'Daily online exclusives' dialog but escapes to the background elements. Note that the issue occurs for both keyboard-only and screen reader users when using the tab key (desktop and mobile screen readers are trapped within the modal if using sequential navigation, i.e. down arrow or swiping right)

 HTML:
 <div role="button" tabindex="-1"><div class="sc-modal sc-modal-background sc-shocking-values-email-signup-form" aria-modal="true" role="dialog" aria-label="Sign up for Daily online Exclusive modal">

 Other occurrences:
 1. The same issue with 'Get #1-rated protection for your item' dialog (appears when adding the furniture item with protection plan to the cart)
 2. The same issue in 'Thanks, you're all set!' dialog (appears when you enter email in 'Daily online exclusives' dialog and press 'Sign me up' button)
Suggested resolution(s):
Ensure that focus is trapped inside 'Daily online exclusives' dialog. The keyboard and screen reader should not be able to tab to interactive content outside of the modal.

 https://scottaohara.github.io/accessible_modal_window/
Failed checkpoint: 2.4.3
User Impact: The users of screen readers might get lost in page navigation.
```

## 4. Standard user impact statements (verbatim, keyed by SC)

"UTest default" = text from the "UTest user impacts" sheet (default user impact for that checkpoint). Other bullets = User Impact texts used in the "Original" sheet examples for that SC.

**1.1.1**
- UTest default: Users who have difficulty perceiving visual content use assistive technology to read text aloud, present it visually, or convert it to braille. Text alternatives may help some people who have difficulty understanding the meaning of photographs, drawings, and other images (e.g., line drawings, graphic designs, paintings, three-dimensional representations), graphs, charts, animations, etc. People who are deaf-blind can read the text alternatives in braille.
- Screen readers users will hear information that is not relevant and will slow down their ability to access the real information.
- Screen readers will focus the image, and nothing will be announced to the users, and they will slow down accessing the real information.
- Decorative images being announced can make finding the real content more difficult for screen reader users, and can increase the time it takes to browse.
- The users of screen readers will hear information that is not relevant to the page and will slow down their ability to access the real information.
- Screen readers will focus the image, and nothing will be announced to the users, and they will miss the information visually suggested by the information.
- Screen reader users will miss the information visually presented by the image.
- The users of screen readers would miss the exact information provided by the text on the slide.
- The users of screen readers won't be able to perceive the textual information placed on the image.
- Screen reader users might get confused elements that do not convey any information are focused and announced.

**1.3.1**
- UTest default: Users with different disabilities employ assistive technology to adapt content according to their specific needs. For example, users who are blind (using a screen reader) benefit when information conveyed through color is also available in text (including text alternatives for images that use color to convey information), and users who are deaf-blind and use braille (text) refreshable displays may be unable to access color-dependent information.
- The users of screen readers might not understand that controls are related.
- The screen reader user might not understand what the Yes/No buttons mean
- The user might think that there's a footnote content somewhere on the page.
- Screen reader users might get confused when not identifying errors on the field. They won't know which fields are with errors because no errors are announced when navigating the form.
- Screen reader users might not understand the structure of the page.
- The users of screen readers might not understand how the page is structured.
- The users of screen readers might not understand how the page is organised.
- The screen reader users might not understand the structure of page due to the headings not announcing correctly
- The users of screen readers who are navigating through the page in the landmark mode, won't find the main landmark.
- The less experienced users of screen readers, not familiar with 'content info' announcement indicating the footer landmark, who might benefit from 'Footer' heading announcement will miss this opportunity.
- The users of screen readers won't know what kind of navigational link this landmark has.
- The screen reader users won't be able to understand the purpose of each region.
- Screen reader users will not hear the footnote announced, and may be confused by the announcement of the footnote reference number as "1".
- The screen reader users won't understand that the field is required.
- The screen reader user might not understand the number of total radio buttons in the group and that they are related to each other.
- Screen reader users will struggle to understand that the information in each section is related to the benefit mentioned in the heading.
- Screen reader users will not know where they are on the page or what has happened after pressing the 'See All Benefits' button
- The users of screen readers might not understand how the dialog's content is organised.
- The users of screen readers might not understand the exact purpose of each dialog when they are announced in the same way.
- The screen reader user may struggle to understand the relationship between these links.
- The screen reader user might not understand the relationship between the links and the structure of the section
- The screen reader users might not understand the structure of information.
- Screen reader users may not understand the purpose of the table cells when they switch between the columns
- Screen reader users will not be able to understand the information that is presented in the data table since the relations between table cells and row/columns headers is not provided
- The users of screen readers won't understand the tabular relationship between plans and their benefits, therefore they will not be able to understand what any of the information means.

**1.3.2**
- Screen reader users will not receive any feedback after the content changes
- The screen reader user might miss this information before activating the button.
- The users might be confused if the screen reader announces components with no accurate roles.

**1.3.4**
- Users with low-vision will not be able to view content in the orientation that works best for them, for example to increase the text size by viewing content in landscape.

**1.3.5**
- Some users, especially those with cognitive disabilities, would miss the opportunity to fill out the fields easier with the browser's help.
- The user-agent won't recognize the form element's purpose.

**1.4.1**
- Some users might not be able to see that the element is a button or link as it looks just like the adjacent text

**1.4.3**
- The users with low vision won't be able to see the text.
- The users with low vision won't be able to see the placeholder text.
- Users with low vision or color blindness may have difficulty reading the placeholder text and determining the purpose of the field.

**1.4.4**
- Users who rely on using a zoomed in view will be unable to access some of the page content
- The users who rely on enlarged screen won't be able to pinch zoom on devices which are not able to override the website zoom settings.
- The users who rely on increased spacing between lines, words, letters, and paragraphs to improve their reading experience won't be able to see the page content in full.

**1.4.5**
- The users who require a particular visual presentation of text, i.e. the text in a particular font size, foreground and background color, font family, line spacing or alignment, won't be able to adjust the text presentation as needed.
- People with low vision (who may have trouble reading the text with the authored font family, size, and/or color) will be impacted, if the text is defined on the image.

**1.4.10**
- The user is not able to see or understand much of the page content when using it at this zoom level.

**1.4.11**
- Users with low vision have difficulty when an element's selected/hover indicator does not contrast with its background.
- Users with low vision have difficulty realizing where the control is due to its boundaries not contrasting with its background.
- The users with low vision might not being able to see chevrons and so may not know that these are links
- The users with low vision won't be able to see the radio buttons.

**1.4.12**
- The users who rely on increased spacing between lines, words, letters, and paragraphs to improve their reading experience won't be able to see the page content in full.

**2.1.1**
- Keyboard users won't be able to use the control and functionality

**2.2.1**
- People with disabilities such as blindness, low vision, dexterity impairments, and cognitive limitations may require more time to read content or to perform functions, if functions are time-dependent, it will be difficult for some users to perform the required action before a time limit occurs.
- The users will think they are on the page and they will be signed out. Some users which have difficulties navigating and understanding a page will be signed out before they can understand what is going on and they could be completely blocked from the application since this happens when i am moving throughout the application (check iOS video)

**2.4.1**
- Keyboard/screen reader users won't be able to navigate quickly to the footer if they want to bypass the main content of the page.
- The sighted users of screen readers won't see the buttons.
- The users of NVDA won't be aware that skip buttons are focused and might get confused when redirected to Home page.

**2.4.2**
- The user cannot use the page title to understand what page they are currently on
- Screen reader users might be confused when getting the page's information if the title is not implemented descriptively.

**2.4.3**
- UTest default: People with mobility impairments who must rely on keyboard access for operating a page benefit from a logical, usable focus order. People with vision impairments or disabilities that make reading difficult can become disoriented when tabbing takes focus someplace unexpected or when they cannot easily find the content surrounding an interactive element. Only a small portion of the page may be visible to an individual using a screen magnifier at a high level of magnification. Such a user may interpret a field in the wrong context if the focus order is not logical.
- The user will not be informed that they have successfully changed their club, and they must start their navigation from an expected place in the browser
- The users of screen readers would need to navigate from the top of the page to reach the previous focus point.
- Users with motor disabilities might be frustrated by tabulating non-interactive components unnecessarily.
- The user can get confused because the navigation order doesn't logical and intuitive.
- This might be confusing for the screen reader user who might think that focus still is on the navigation button, although upon pressing Space nothing happens.
- The user will be confused if the skip to the main content link does not work as intended.
- The screen reader users will lose focus and will have to start navigation from the very top of the page.
- The users of screen readers might get lost in page navigation.
- The users of keyboard/screen readers might not understand the overlay boundaries when focus escapes the overlay.
- The users of screen readers would need to navigate from the top of the page to reach the content of the dialog.
- The users of mobile screen reader won't know that the dialog is opened as its role and title are not announced, the users might also be lost in page navigation and swipe multiple times to reach the dialog content or the previous focus point.
- The screen reader user will have to navigate backwards in order to focus elements above.
- Screen readers users might get confused when hearing the announcement of other elements when navigating the options.

**2.4.4**
- The screen reader users will not hear the whole displayed text and can miss some information

**2.4.6**
- Screen reader users might not understand the Listbox purpose. Also, if the words and characters in the visible label of control do not match or are contained within the accessible name, speech-input users (i.e., users of speech recognition applications) cannot navigate by speaking the visible text label of the component
- The users of screen reader won't understand which exact slide would be viewed.

**2.4.7**
- Keyboard users won't know that the dropdown is focused, so they will have difficulties working out on the page.
- Keyboard users won't know that the button is focused so will have difficulty working out where they are in the page.
- As the users won't see the focus outline, they won't know that the link is focused.
- The user won't be able to see which element is focused.
- The keyboard users won't be able to see which element is focused.

**2.5.3**
- Speech input users won't be able to speak the name of the component to activate it and screen reader users get a different experience than the sighted user

**3.1.1**
- Users who rely on assistive technologies, such as screen readers, might have trouble understanding the page's content when specified in a different language.

**3.3.1**
- Users who rely on screen magnifiers might see the error message and not realize that they have to scroll down to see the error.
- Screen reader users will get disoriented if the errors are not being announced.

**3.3.2**
- Users might not understand the purpose of the input controls.
- Screen reader users might not understand how to enter the values in the fields.
- Users who can see might be disoriented about the purpose of the field if the instructions are not visible all the time and in close proximity to the input fields for users who have low vision.
- Some users may not understand the meaning of the asterisk next to the field name.
- The users may not understand that the field is required.

**3.3.3**
- Users will feel confused if they don't know how to enter the data correctly

**4.1.1**
- Users who rely on assistive technology might not receive the content in an expected way, due that user agents, including assistive technologies, can't correctly interpreted and parsed it.
- No current end-user impact, however fails validator and may cause issues in the future due to using items outside specification
- Screen reader users will be confused when the menu item is focused and announced twice, and they won't be able to follow the link.
- Screen reader users will not know where they are on the page due to the incorrect link being activated
- Keyboard users would experience the excessive Tab press and the users of screen reader - excessive announcement as well.
- The users of screen readers might not understand that radio buttons for the credit card selection are present on the page.

**4.1.2**
- Screen reader users might feel confused because they won't know the tab element selected
- Screen reader users might feel confused because they won't know the element selected.
- The screen reader user will not know that there is expandable content available from this section and they won't know when its open or closed.
- Screen reader users won't know if the button's region is open or closed, and they won't know what happened after they press the button
- Screen reader users can feel confused if the aria-expanded attribute doesn't work as expected.
- The screen reader user wlll not understand that the button cannot be activated and when trying to activate may not hear any feedback.
- The users of screen readers won't know if button is pressed or not.
- Screen reader users will not hear the link selected state.
- No current end-user impact, however, fails the validator and may cause issues in the future due to using items outside the specification
- Screen reader users might not understand the purpose of the control due it is not correctly announced.
- Screen readers users won't be able to interact with the buttons in an expected way. Keyboard users won't be able to navigate or activate the controls.
- Screen reader users will not know that the element is interactive and therefore won't realize they can be activated.
- The users of screen readers will hear the excessive and repetitive announcement and it will take them longer to read the content on the page.
- The links can be completely missed by users of assistive technology, or if they are focused they are not clearly understood be interactive elements.
- Screen Reader users won't know about the presence of a link element if it is not announced with a link role.
- Users who rely on screen readers may not be aware that the dialog box has opened and may not be able to interact with it.
- Screen readers users might not be able to interact with the element once they land on it. The unexpected behaviors after interactions present in this implementation might also confuse some of them.
- The screen reader users will hear multiple navigation landmarks, redundant text on the current page and decorative elements.

**4.1.3**
- Users won't know that there is activity on the page, particularly if they are on a slow connection.
- Screen reader users might be stuck or confused once a button is activated and there is no perceivable action triggered, due to there is no feedback. They may not know that the phone number is being displayed. On the other hand, users might think this is a call button that opens a dial-pad but it does nothing so is confusing.

## 5. Web fix snippets (from "Solutions" and "Solutions Updated", web rows only; Spanish descriptions translated)

| Topic | Fix | Links |
|-------|-----|-------|
| Focus movement (screen reader and keyboard) | Manage focus programmatically with the JavaScript `element.focus()` function; the element receiving focus must have `tabindex="-1"`. Other listed techniques: roving tabindex, `aria-activedescendant`, keyboard event handling (complementary). | https://www.sitepoint.com/learning-to-focus/ ; events: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events |
| Focus avoiding / allowing | Mostly handled with the `aria-hidden` attribute. General note: an element not exposed to the accessibility API cannot receive focus, so decide per scenario whether it should be exposed. Also applies to non-visible elements that receive AT focus. | https://www.accessibility-developer-guide.com/examples/sensible-aria-usage/hidden/ ; https://www.w3.org/TR/wai-aria-1.1/#aria-hidden ; https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Techniques/Using_the_aria-hidden_attribute ; https://www.sitepoint.com/learning-to-focus/ |
| Focus indicator (web only) | Provide an `a:focus` (`:focus`) CSS rule that changes the appearance of elements when focused. | https://www.w3.org/WAI/WCAG21/Techniques/css/C15 ; https://www.sarasoueidan.com/blog/focus-indicators/ |
| Reading / DOM order | Modify the order of the elements in the DOM so reading order matches visual order. | https://www.w3.org/WAI/WCAG21/Techniques/css/C27 |
| Role | Specify the element's role with an ARIA role (prefer native elements). | https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Techniques |
| States | Provide the corresponding ARIA state (`aria-expanded`, `aria-selected`, `aria-pressed`, `aria-checked`, `aria-disabled`, `aria-current` ...). | https://www.a11yproject.com/posts/aria-states/ |
| Accessible name | Use `aria-label`, `aria-labelledby`, `aria-describedby`, `title` to provide accessible names/descriptions. | aria-label: https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA6 ; aria-label for links: https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA8.html ; aria-labelledby: https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA16 ; aria-describedby: https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA1 |
| Label association | Use the different methods described by the W3C for labelling controls (`<label for>`, wrapping label, aria-labelledby ...). | https://www.w3.org/WAI/tutorials/forms/labels/ |
| Group label | Use `<fieldset>` and `<legend>`, or the ARIA equivalent: `role="group"` on the controls container plus `aria-labelledby` referencing the visible group label element. | https://www.w3.org/WAI/tutorials/forms/grouping/ |
| Headings | Use `<h1>` ... `<h6>` or the ARIA equivalent (`role="heading"` + `aria-level`). | (no link in sheet) |
| Keyboard support | Review the listeners/handlers for the relevant key in the code (event handling). | https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events |

Topic placeholders in "Solutions Updated" with no web content yet: Grouping for focus, KB/SR focus indicator, Headings hierarchy, Page title announcement, Dialogs, Zoom, Announcements, Errors handling, Images, Disabled controls, Hints.

Common web fixes taken from the expert issue resolutions (for quick reuse):
- Custom clickable element (div/img/span) -> implement as a button: `tabindex=0`, `role="button"`, Enter/Space activation (better: native `<button>`). https://www.deque.com/blog/accessible-aria-buttons/
- Link without `href` -> provide a valid `href`. https://webaim.org/techniques/hypertext/
- Accordion / disclosure -> `<button aria-expanded="true|false">` updated on toggle. https://www.w3.org/TR/wai-aria-practices-1.1/examples/accordion/accordion.html
- Selected tab / current link -> `aria-selected="true"` (tabs) or `aria-current` (links). https://www.w3.org/TR/wai-aria-1.2/#aria-selected
- Disabled control -> `disabled` or `aria-disabled="true"`. https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled
- Modal -> `role="dialog"` + `aria-modal="true"` + `aria-labelledby` pointing to the visible title, focus moved in and trapped, background inert. https://scottaohara.github.io/accessible_modal_window/ ; https://www.w3.org/TR/wai-aria-practices-1.1/examples/dialog-modal/dialog.html
- Select-only combobox -> `role="combobox"`, `aria-expanded`, `role="listbox"` / `role="option"`, `aria-activedescendant`. https://www.w3.org/TR/wai-aria-practices-1.2/examples/combobox/combobox-select-only.html
- Status / loading message -> off-screen text in `role="status"` or `aria-live="polite"`. https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions
- Form errors -> error text in visible text, `aria-describedby` to the error, `aria-invalid="true"`, focus first invalid field. https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA21
- Required field -> `required` or `aria-required="true"`; explain asterisk ("Fields marked with * are required"). https://a11y-101.com/development/required
- Decorative image -> null `alt=""`. https://www.w3.org/WAI/tutorials/images/decorative/ ; informative image -> meaningful `alt`. https://www.w3.org/WAI/tutorials/images/informative/
- Hidden content still focusable (height:0 / opacity:0) -> use `visibility:hidden` or `display:none`. https://webaim.org/techniques/css/invisiblecontent/
- Missing focus outline -> remove `outline: none` / give the outline a colour that contrasts with the background. http://www.outlinenone.com/ ; https://www.w3.org/WAI/WCAG21/Techniques/general/G195
- Fixed pixel heights clipping zoomed text -> scale-independent units. https://www.w3.org/WAI/WCAG21/Techniques/css/C28
- Page language -> `<html lang="es">` matching content. https://www.w3.org/WAI/WCAG21/Techniques/html/H57
- Main landmark -> wrap main content in `<main>`. https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/Main_role
- Personal data fields -> `autocomplete` tokens (`given-name`, `family-name`, ...). https://www.w3.org/WAI/WCAG21/Understanding/identify-input-purpose
