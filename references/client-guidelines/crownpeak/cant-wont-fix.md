# Crownpeak: casos "Can't/Won't fix"

**Fuente:** pestaña `Can't/Won't fix`. Casos en que el equipo de desarrollo del cliente justificó que no corregirá el issue. Textos **literales**. Todos los ejemplos son de un mismo producto (Mastercard Connect, claves `MCCCRI-`).

**Cómo usarlo:** son **precedentes de ese proyecto**, no reglas generales del cliente. En el triage, un caso así se cita como contexto; no justifica por sí solo descartar un issue de otro proyecto. **a confirmar** con la persona auditora si alguno se debe tratar como regla.

### Forgot Password - The autocomplete attribute of the 'User ID' field is set to 'off'
- **Justification of the Development Team:** We will not fix this because of PCI compliance, we cannot set autocomplete to on.
- **Status:** Canceled
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-195

### Global - Session is closed without allowing the user to Turn off, Extend or Adjust the sign out
- **Justification of the Development Team:** Session time out is 2 hours in the app.  After that they do get a modal that asks if they want to remain. Will not change this due to PCI standards.
- **Status:** Canceled
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-210

### Terms of use - Content does not reflow correctly at 320px or its equivalent
- **Justification of the Development Team:** Mastercard Connect will not have a mobile-friendly layout due to the lack of demand by our B2B customers, who are heavily operational in nature. We have implemented horizontal scroll bars which seem to accommodate up to 200% zoom. However, at 400% zoom, many components & information will be cut off due to the layout. This is will not fix
- **Status:** Can’t/Won’t Fix
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-189

### Secure Message - New Message - User added - The user button is not announced meaningfully
- **Justification of the Development Team:** We will not fix this further.  This component as seen in Secure Message is separate from other selectors in Connect and is one of our legacy pieces.   We will leave it as is until we are able to revamp the experience in the future.
- **Status:** Can’t/Won’t Fix
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-75

### Secure Message - New Message - The 'To' field container in included in the navigation order, and it is announced as 'searchbox'
- **Justification of the Development Team:** We will not fix this further.  This component as seen in Secure Message is separate from other selectors in Connect and is one of our legacy pieces.   We will leave it as is until we are able to revamp the experience in the future.
- **Status:** Can’t/Won’t Fix
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-88

### Secure Message - New Message - User added - Screen reader users receive no indication when the 'To' field is removed from the DOM after adding 20 users
- **Justification of the Development Team:** We will not fix this further.  This component as seen in Secure Message is separate from other selectors in Connect and is one of our legacy pieces.   We will leave it as is until we are able to revamp the experience in the future.
- **Status:** Can’t/Won’t Fix
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-207

### Terms of use - The visual headings are not announced as such
- **Justification of the Development Team:** The “Support phone numbers” is a shared component that is on multiple pages.   We will not give International / Toll-Free / Spanish language support / Europe / United Kingdom a heading designation because it may be different (h3 vs h4 vs h5) on different pages.  This section will be “will not fix”
- **Status:** Can’t/Won’t Fix
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-190

### User menu - Visual definition list not identified as such
- **Justification of the Development Team:** Talked to the team and we have different perspectives. We are in agreement that the recommendation to use a definition list is not a great solution, though. I think its your call as to how you want to proceed. I would not have created this issue. 
- **Status:** Can’t/Won’t Fix
- **Sample ticket:** https://ilumino.atlassian.net/browse/MCCCRI-157
