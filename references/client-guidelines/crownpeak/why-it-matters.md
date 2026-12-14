# Crownpeak: catálogo "Why it matters"

**Fuente:** pestaña `Why it matters` de la hoja "Ilumino issues report's requirement". Textos **literales** (en inglés). Columnas de la hoja: tipo de issue → título genérico del issue → Why it matters → CP (la cabecera dice "Failed WCAG 2.2 CP").

**Cómo usarlo:** es una base. La guía exige que el Why it matters quede **aterrizado en el issue concreto**, sin más ni menos, evitando "confused"/"frustrated" cuando haya otra forma de explicarlo (ver `README.md`, 1.7). No copies un texto que no encaje con el issue.

Notas de la hoja: algunas filas tienen etiquetas de quién las añadió o de variantes (p. ej. una variante del mismo Why it matters para "Controls are not implemented as interactive elements"); se indican abajo. Títulos con erratas de la hoja se dejan tal cual (`Imagen`, `color iconos`, `etiquetas sin label visible`, `Disabled' state…`): **no los copies a un issue**; sirven solo como tema.


## Keyboard Navigation

### Control is not keyboard-operable
- **CP:** 2.1.1
- **Why it matters:** Keyboard operability is essential for users who cannot use a mouse, such as individuals with motor disabilities. Ensuring controls are accessible via keyboard promotes inclusivity and allows all users to interact with the interface effectively.

### The focus is lost
- **CP:** 2.4.3
- **Why it matters:** When the focus is lost, users relying on keyboards or assistive technologies may struggle to continue navigation. By placing the focus in a logical location, the user does not need to decide where to continue, simplifying their interaction and improving navigation flow.
- col. F: 2

### The focus does not return to the trigger element
- **CP:** 2.4.3
- **Why it matters:** Ensures a seamless user experience by maintaining a logical focus order, allowing users to continue their interaction without confusion or interruption.

### Form elements are not focus in a logical order
- **CP:** 2.4.3
- **Why it matters:** A focus order that doesn’t match the visual order can confuse keyboard and assistive technology users, making the form difficult to navigate. Consistent focus and visual order ensure a seamless and intuitive user experience.

### Controls are not implemented as interactive elements
- **CP:** 2.1.1
- **Why it matters:** Implementing the control as native elements allows keyboard users and assistive technology to access it effectively. Ensuring keyboard access is crucial for users who rely on assistive technologies or cannot use a mouse.
- col. H: 4

### (variante de la fila anterior)
- **CP:** (no indicado)
- **Why it matters:** Implementing the control as a native button allows keyboard users and assistive technology to access the control effectively. Ensuring keyboard access is crucial for users who rely on assistive technologies or cannot use a mouse.
- nota de la hoja: Yunetsy

### Tooltip is not available for keyboard users
- **CP:** 2.1.1
- **Why it matters:** Implementing the control as a native button allows keyboard users and assistive technology to access the control effectively and have access to the tooltip information. Ensuring keyboard access is crucial for users who rely on assistive technologies or cannot use a mouse.

### Controls do not have a visible focus
- **CP:** 2.4.7
- **Why it matters:** Visible focus indicators are essential for users navigating with a keyboard, as they show which element is currently active. Without them, users may struggle to track their position on the interface, impacting usability and accessibility.

### Focus is not trapped within the dialog
- **CP:** 2.4.3
- **Why it matters:** When the focus moves to background elements instead of staying within the dialog, users relying on keyboards or assistive technologies may lose context. Proper focus containment ensures a seamless and accessible interaction.

### Non-interactive elements receive focus
- **CP:** 2.4.3
- **Why it matters:** Allowing non-interactive elements to receive focus can confuse keyboard users and disrupt navigation. Proper focus management ensures a seamless and intuitive user experience.

### Disabled controls are included in the navigation order
- **CP:** 2.4.3
- **Why it matters:** Non-functional controls create confusion and inefficiency for users, especially those relying on assistive technologies. Ensuring that controls are dynamically updated or hidden based on context provides a clear and intuitive navigation experience.

### A hidden element is focused when navigating with the Tab key
- **CP:** 2.4.3
- **Why it matters:** Ensuring only interactive elements receive keyboard focus allows users to navigate efficiently and interact meaningfully with its content.

### Focus obstructed on controls behind popup
- **CP:** 2.4.11
- **Why it matters:** Ensures keyboard users can see the focus of background elements without being obstructed by the popup and know where they are on the page.


## Screen Reader

### Control is not announced descriptively
- **CP:** 2.4.6
- **Why it matters:** Non-descriptive labels can confuse screen reader users. Short, clear labels make navigation easier and improve understanding of the field’s purpose.

### Dialog is not implemented as such
- **CP:** 4.1.2
- **Why it matters:** Properly implemented dialogs ensure that screen reader users are notified of and can focus on the dialog content without interference from the rest of the interface. This helps maintain context, enabling seamless interaction for users with disabilities.

### Loading animation is not announced 
- **CP:** 4.1.3
- **Why it matters:** Providing a clear announcement that an action is in progress ensures that blind or visually impaired users understand what is happening in the system. Users who do not receive feedback might assume their interaction was unsuccessful and attempt the action again. 

### Control is announced without an accessible name
- **CP:** 4.1.2
- **Why it matters:** An accessible name ensures that screen reader users can identify and understand the purpose of a control. Without it, users with visual impairments may struggle to navigate or interact with the interface effectively.

### Visual heading is not announced as such
- **CP:** 1.3.1
- **Why it matters:** Without headings, screen reader users may struggle to identify the page's structure, making navigation and understanding more difficult. Suitable heading structures make it easy for people to quickly scan a web document and understand its structure, much like they might scan a printed document. Headings also let screen-reader users and other assistive-technology users navigate within webpages and screens.

### There is no feedback when performing an action
- **CP:** 4.1.3
- **Why it matters:** Providing feedback ensures users understand the results of their actions, which is essential for building confidence and avoiding confusion. This is particularly crucial for users with cognitive or visual impairments who may rely on explicit indicators to confirm their actions.

### Message not announced when a search is performed and there are no results
- **CP:** 4.1.3
- **Why it matters:** Screen reader users may not know they do not exist results if no feedback. Providing these announcements ensures that users relying on screen readers can be aware of the filtering results.

### Decorative separator is focused and announced
- **CP:** 1.3.2
- **Why it matters:** Focusing and announcing decorative elements can confuse screen reader users by presenting irrelevant information. Ensuring these elements are properly marked as decorative helps users navigate content more efficiently and without distraction.

### Collapsed/Expanded state is not announced
- **CP:** 4.1.2
- **Why it matters:** Announcing the expanded or collapsed state of control provides critical feedback to users relying on screen readers. This ensures they can understand the current state of the interface and interact with it effectively, improving navigation and usability.

### Checkbox is not announced as such
- **CP:** 4.1.2
- **Why it matters:** Ensures users relying on assistive technologies can understand and interact with the checkbox controls accurately by perceiving the correct roles and states.

### The control visual label does not match its accessible name
- **CP:** 2.5.3
- **Why it matters:** Ensures that the visual label is part of the accessible name, allowing users who rely on voice control to accurately identify and activate the control by speaking its label.

### Disabled' state of the control is not announced
- **CP:** 4.1.2
- **Why it matters:** Announcing the disabled state of controls and ensuring they are non-functional ensures consistency between visual and auditory feedback. This is essential for screen reader users, as activating non-functional controls can lead to disrupted task completion.

### The visually selected state is not announced
- **CP:** 4.1.2
- **Why it matters:** Announcing the currently selected option ensures that screen reader users receive the same feedback as sighted users, enabling them to understand their selection and navigate effectively. Without this, users with visual impairments may make unintended selections.

### Information message not announced when displayed 
- **CP:** 4.1.3
- **Why it matters:** Announcing information messages ensures that screen reader users are made aware of important updates or changes in the interface. This promotes equal access to information and prevents users from missing key context.

### Datepicker is not implemented in an accessible way
- **CP:** 4.1.2
- **Why it matters:** An accessible datepicker allows users of assistive technologies, such as screen readers and keyboard navigation, to select dates easily. Without proper implementation, users with disabilities may struggle to understand or interact with the date selection process.

### Combobox is not implemented as such
- **CP:** 4.1.2
- **Why it matters:** Proper implementation of a combobox ensures that screen reader users and those relying on keyboard navigation can perceive and operate its functionality effectively. This enables all users to select options smoothly.

### Tabs are implemented as links
- **CP:** 4.1.2
- **Why it matters:** The tabs implementation allows the use of accessible roles like tab, tab panel, and tablist to improve screen reader support. This ensures users can easily navigate tabs, identify the selected one, and understand the associated content.

### The error message is not announced
- **CP:** 4.1.3
- **Why it matters:** Announcing error messages ensures the screen reader users are informed of issues requiring their attention. This supports an equitable user experience by enabling all users to correct errors and proceed successfully.

### Imagen elements without alt text
- **CP:** 1.1.1
- **Why it matters:** Alt text provides essential context for users who rely on screen readers to interpret images. Without it, the information conveyed through images may be inaccessible, excluding users with visual impairments from understanding the content.

### Page title is not descriptive enough
- **CP:** 2.4.2
- **Why it matters:** A descriptive page title helps users quickly understand the page's purpose and identify the site, especially when navigating multiple tabs or using screen readers. Including the site name enhances brand recognition and context.

### Control is announced with two roles
- **CP:** 4.1.2
- **Why it matters:** Ensures that screen reader users receive clear and consistent information about the control's function, improving their ability to interact with it. This enhances accessibility by providing a single, accurate role that accurately conveys the control's purpose.

### The visual label is not associated with the controls.
- **CP:** 1.3.1
- **Why it matters:** Ensures that the information and relationships implied by visual formatting are conveyed to users of assistive technologies, providing them with the necessary context to make informed decisions

### Some heading levels are skipped
- **CP:** 1.3.1
- **Why it matters:** A poorly implemented heading structure can confuse screen reader users, making it difficult to navigate and understand the page content. A well-structured heading hierarchy allows screen readers and assistive technology users to navigate web pages efficiently.

### Logo is not focused and announced
- **CP:** 1.1.1
- **Why it matters:** Ensures that users relying on screen readers receive the necessary information about the logo, improving their understanding of the content and context.

### Non-headings announced as semantic headings
- **CP:** 1.3.1
- **Why it matters:** A poorly implemented heading structure can confuse screen reader users, making it difficult to navigate and understand the page content. A well-structured heading hierarchy allows screen readers and assistive technology users to efficiently navigate webpages.

### Suggestion items are not announced once displayed
- **CP:** 4.1.3
- **Why it matters:** Screen reader users may not know they exist if suggestions aren't announced. Announcing them ensures everyone can access and use the feature.

### Visual table is not implemented as such
- **CP:** 1.3.1
- **Why it matters:** Ensuring table semantics are correctly conveyed allows screen reader users to understand the relationships between headers and row content. This improves navigation and comprehension of tabular data, enabling equal access to information.

### Visual list not implemented as such
- **CP:** 1.3.1
- **Why it matters:** Properly implementing list semantics ensures that assistive technologies convey the structure and organization of content. Without it, users may miss the relationship between items, leading to confusion and a less efficient navigation experience.

### Decorative imagen is focused and announced
- **CP:** 1.1.1
- **Why it matters:** Focusing on and announcing decorative elements can confuse users and interrupt navigation, especially for those relying on assistive technologies. Excluding such elements from focus ensures a smoother user experience.

### A hidden element is focused when navigating with the arrow keys
- **CP:** 1.3.2
- **Why it matters:** Focusing on and announcing a hidden element confuses users relying on assistive technologies, as it provides no meaningful information or functionality. Ensuring only relevant elements are focusable enhances clarity and user experience.

### Visual radio buttons are not implemented as such
- **CP:** 4.1.2
- **Why it matters:** Properly identifying radio buttons and announcing their checked/unchecked state allows screen reader users to understand their role and status, enabling accurate selection and interaction.


## Color Contrast

### Text color fails contrast ratio against its background
- **CP:** 1.4.3
- **Why it matters:** Low-contrast texts can be difficult for users with visual impairments to read. Ensuring sufficient contrast improves readability and accessibility for all users.

### Placeholder text fails contrast against the background
- **CP:** 1.4.3
- **Why it matters:** Adequate contrast for placeholder text ensures that users with visual impairments or low vision can read the input guidance. This enhances usability and prevents users from missing critical instructions.

### Text color fails contrast ratio against its background in a hover state
- **CP:** 1.4.3
- **Why it matters:** Insufficient contrast in the hover state makes it challenging for users with visual impairments to identify which element they are hovering over. Adequate contrast ensures better visibility and accessibility for all users.

### Text color fails contrast ratio against its background in a focus state
- **CP:** 1.4.3
- **Why it matters:** Sufficient contrast in a focus state ensures that users with visual impairments or low vision can identify and interact with focused elements. This enhances accessibility by making navigation and interaction more intuitive for all users.

### The item color in the selected state fails contrast requirements
- **CP:** 1.4.11
- **Why it matters:** Sufficient color contrast between selected items and the background is essential for users with visual impairments to perceive and distinguish the selection. Inadequate contrast can make navigation difficult, reducing accessibility for people with low vision or color blindness.

### focus indicator
- **CP:** 1.4.11
- **Why it matters:** Insufficient contrast on the focus indicator makes it difficult for users with visual impairments to identify which control is focused. Adequate contrast ensures accessibility and improves navigation clarity.

### color iconos
- **CP:** 1.4.11
- **Why it matters:** Insufficient color contrast makes graphical elements difficult to perceive, especially for users with visual impairments. Ensuring adequate contrast improves readability and accessibility, allowing all users to interpret the information effectively.


## Zoom

### Content does not reflow correctly at 320px or its desktop equivalent
- **CP:** 1.4.10
- **Why it matters:** Ensures users can access content and functionality without encountering barriers caused by improper content reflow at high zoom levels and small viewport sizes.

### Content is not available when the page reflows
- **CP:** 1.4.10
- **Why it matters:** If the content is not available during reflows, users relying on responsive layouts or assistive technologies may miss critical information. Proper reflow ensures that users who rely on magnification (e.g., individuals with low vision) can zoom in on the content without losing functionality or readability.

### Some content elements are cut off or lost at 200% zoom
- **CP:** 1.4.4
- **Why it matters:** When content is cut off or disappears at high zoom levels, users with low vision or those relying on Zoom to navigate cannot access essential features. Responsive design ensures accessibility and usability for all users.
- nota de la hoja: Ensuring a responsive design preserves content visibility and functionality, making the interface accessible and usable for all.

### Applying text spacing the content is cut off
- **CP:** 1.4.12
- **Why it matters:** Ensures content remains readable and functional when users apply custom text spacing, supporting accessibility for individuals with visual or cognitive disabilities.


## Other A11y

### The meaning of asterisk is not explained
- **CP:** 3.3.2
- **Why it matters:** Ensures all users, including those unfamiliar with common visual conventions, can understand that the field is required, reducing confusion and improving form completion accuracy.

### The autocomplete attribute of the field is set to 'off'
- **CP:** 1.3.5
- **Why it matters:** Enabling the autocomplete attribute enhances usability by allowing users to quickly and accurately fill out fields using stored information. This is particularly important for users with motor impairments or those seeking a faster and more error-free form completion experience.

### Pagination controls fails target size
- **CP:** 2.5.8
- **Why it matters:** Providing sufficiently sized clickable targets is essential for users with limited dexterity or those using touch devices. Meeting the minimum target size requirements reduces errors and ensures a more accessible and user-friendly experience.

### Toast message is not persistent nor announced. 
- **CP:** 2.2.1
- **Why it matters:** Ensuring toast messages are announced and persist long enough for users to perceive them is crucial for screen reader users. Without this, important updates or confirmations may be missed, hindering their ability to interact effectively with the interface.

### Tooltip content is not persistent on mouse hover
- **CP:** 1.4.13
- **Why it matters:** Ensures the user who needs to hover over the tooltip or copy the tooltip content can do so.

### etiquetas sin label visible
- **CP:** 3.3.2
- **Why it matters:** Without a visible label, users may not understand the purpose of the controls, especially those relying on assistive technologies. Clear labels improve usability and accessibility.
- nota de la hoja: adicionado Yunetsy

###  The purpose of the links is not clear. They download a PDF
- **CP:** 2.4.4
- **Why it matters:** Users need to understand the purpose and behavior of links clearly. If a link triggers a file download without prior indication, it can cause confusion, especially for screen reader users and those navigating without visual cues. Providing a clear label helps users make informed decisions and improves accessibility.
- nota de la hoja: adicionado susana

### The PDF title is not descriptive
- **CP:** 2.4.2
- **Why it matters:** A descriptive title helps users quickly understand the purpose of the document, especially for screen reader users who rely on document metadata for navigation. It also improves usability when multiple documents are open simultaneously, reducing confusion and enhancing accessibility.
- nota de la hoja: adicionado susana
