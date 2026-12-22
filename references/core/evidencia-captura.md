# Core: captura de evidencia por tipo de issue

Regla de la persona auditora (Kendry, 14 dic 2026): **el agente solo captura evidencia cuando la persona auditora se lo pide de forma explícita Y es técnicamente posible. Los issues que llevan lector de pantalla (NVDA, Speech Viewer) no los puede capturar el agente.**

Este archivo ordena las convenciones de evidencia que ya tiene la biblioteca (`references/workflows/jira-upload.md`, sección Evidencia; `client-guidelines/crownpeak/README.md`; `references/workflows/post-triage.md`, sección 3) por tipo de issue y marca qué puede capturar el agente y qué no. No cambia ninguna de esas reglas; las aplica.

## 1. Cuándo captura el agente (las dos condiciones a la vez)
1. **Se pidió explícitamente.** Si el encargo no menciona capturar evidencia, el agente **no captura nada** (ni "ya que estoy"), no añade ni sustituye imágenes en la hoja o en Jira, y no cambia la columna Evidence. Ver principio 3 de `references/core/instructions.md` (solo lo pedido).
2. **Es técnicamente posible.** Lo es solo si el agente dispone de una ventana real de Chrome **en incógnito** con la página alcanzable (sin login que solo la persona pueda completar, sin bloqueo del sitio) y puede medir o mostrar lo que el issue afirma. Si no dispone de navegador o no puede llegar a la página, **lo dice** y deja la evidencia a la persona auditora.
3. Si una de las dos falla: no se captura, se informa en una línea (qué issue/fila, qué falta y por qué) y la celda de evidencia queda como estaba.

Las capturas que generan `scripts/scan.js` e `scripts/inspect_element.js` (Chromium headless, sin barra de pestañas ni URL) son **material de trabajo** para el testing, no evidencia de reporte. No se suben a la hoja ni a Jira como evidencia. El HTML y el CSS que extraen sí son datos reales de la página y pueden citarse.

## 2. Convenciones comunes (cuando el agente sí captura)
- Ventana real de Chrome **en incógnito**, con el navegador y la **URL visibles**. Nada de capturas recortadas que oculten la barra, ni de imágenes montadas o generadas.
- **Rectángulo rojo** sobre el componente afectado, **rectángulo rojo** sobre el resultado y **flecha roja** del componente al resultado.
- Se marca solo lo reportado (p. ej. solo los asteriscos, o todos los mensajes de error si el issue es sobre todos). La evidencia separada de OO se exige solo según la política confirmada al inicio (solo main, todas o subconjunto definido). Siempre comprobar técnicamente las OO pertinentes aunque no requieran capturas propias.
- El **hex y el ratio** de la captura tienen que coincidir con los del texto del issue. Si discrepan, investigar y escalar siguiendo la sección 8; no corregir por cuenta propia. Lo ideal es una sola captura con las mediciones sobre ella.
- **Nombre del archivo** = título del issue o línea OO, sin el prefijo inicial ni el punto final, conservando la extensión.
- **Nunca se fabrica evidencia**: no se editan valores en la captura, no se redibuja un resultado, no se compone un anuncio de lector de pantalla. Lo que no se pudo medir o mostrar no se pinta.

## 3. Por tipo de issue

| Tipo de issue | ¿Lo captura el agente? | Qué muestra la captura |
|---|---|---|
| **Contraste de texto** (1.4.3) y **no textual** (1.4.11: iconos, bordes, estados, indicadores) | **Sí**, si se pide y es posible | Componente con rectángulo rojo + resultado del **WebAIM Contrast Checker** (colores y ratio) con rectángulo rojo + flecha del componente al resultado. Cada estado que falla se mide por separado (normal, hover, focus, disabled…) si el issue lo cubre. Los hex y el ratio salen de la página real y coinciden con el texto del issue. |
| **Foco visible** (2.4.7) | **Sí**, si se pide y es posible | Estilo de la persona auditora (ejemplo de Titan): Chrome en incógnito con la **consola de DevTools acoplada a la derecha** mostrando **"Focused element:"** y el **HTML del elemento enfocado**; rectángulo rojo sobre el control enfocado en la página, rectángulo rojo sobre el HTML en la consola y flecha roja del control al HTML. Para imprimir esa línea se pega en la consola el snippet de la sección "Snippet de foco" (abajo) y luego se navega con Tab; si no puede mostrar el HTML real del elemento enfocado, no captura. Si el problema es que **no hay** indicador, la captura muestra el control enfocado sin indicador. |
| **Zoom / reflow / resize** (p. ej. 1.4.4, 1.4.10) | **Sí**, si se pide y es posible | Página real en Chrome incógnito con el zoom o el ancho indicados en los pasos del issue (no se inventa otro nivel), con la URL visible y el componente afectado enmarcado en rojo (texto cortado, solapado, scroll horizontal, contenido que desaparece). Crownpeak: **imagen**; si la afectación es grande o también funcional, un vídeo muestra mejor el problema (el vídeo lo hace la persona auditora, ver más abajo). |
| **Color como único medio** (1.4.1) y otros **visuales** (`Color`, `Other a11y` visual) | **Sí**, si se pide y es posible | Captura del componente real en incógnito con la URL visible; rectángulo rojo sobre lo que se distingue solo por color y, si el issue incluye un valor medido, el resultado con rectángulo y flecha. Crownpeak: **imagen**. |
| **Imagen sin alt / alt incorrecto, estructura sin exponer** (1.1.1, 1.3.1) cuando lo reportado es **lo que hay en el HTML/DevTools** | **Sí**, si se pide y es posible, **solo la parte de DevTools** | Panel Elements de DevTools con el HTML **real** del elemento (p. ej. la `img` sin `alt`), rectángulo rojo sobre el elemento en la página, rectángulo rojo sobre la línea de HTML y flecha. **No** incluye lo que anuncia el lector de pantalla: si el issue lo afirma (p. ej. "NVDA anuncia el nombre del archivo"), esa parte es de la persona auditora. |
| **Cualquier issue con lector de pantalla**: anuncio de NVDA, **Speech Viewer**, nombre/rol/estado anunciado (4.1.2), mensajes de estado (4.1.3), link que anuncia la URL, tecla G con imágenes, orden o estructura tal como la lee el SR | **No** | El agente **no puede** capturar ni reproducir el anuncio. **Lo dice** ("Esta evidencia requiere NVDA y la hace la persona auditora") y **no escribe ni inventa** el texto del anuncio. El resultado marcado en rojo en esa captura sería el NVDA Speech Viewer; solo lo aporta la persona auditora. |
| **Interactivo / dinámico que requiere vídeo**: trampa de teclado, orden de tabulación, menús, modales, carruseles, tooltips, comportamientos con varios pasos | **No** | El agente **no produce vídeo**. Crownpeak: vídeo en **ScreenPal** (herramienta que no necesita permisos para verse) **nombrado como el issue** y grabado por la persona auditora. El agente puede indicar el nombre que debería llevar el vídeo (título del issue sin prefijo ni punto final), pero no graba ni enlaza nada. Las credenciales de ScreenPal no están en la biblioteca: las da la persona auditora si hace falta. |
| **App nativa / móvil** | **No** (a confirmar) | No está cubierto por estas convenciones; el agente lo dice y lo deja a la persona auditora. |

## 4. Resumen por cliente (Crownpeak)
- `Other a11y`, `Zoom`, `Color` y `Color Contrast`: **imagen** (SS), salvo que sea muy complicado demostrarlo así. El agente puede capturar la imagen si se le pide y es posible.
- Casos **interactivos**: vídeo ScreenPal con el nombre del issue. **No lo puede hacer el agente.**
- Contraste: SS con el WebAIM Contrast Checker mostrando los colores y el ratio mencionados.
- Para otros clientes sin guía propia, rigen las convenciones comunes de la sección 2.

## 5. Cómo informar
Cuando el encargo incluya evidencia, el agente entrega una línea por issue o fila: `ID/fila | tipo | capturada (sí/no) | subida a Drive SS (enlace o motivo) | motivo si no`, con el motivo en términos concretos ("lleva NVDA: la hace la persona auditora", "es un caso interactivo: va en vídeo ScreenPal", "no se pidió", "no hay navegador disponible", "la página exige login"). Nunca se marca como hecha una evidencia que no se capturó.

## 6. Límites (para no mezclar)
- La **revisión** de evidencia ajena (triage, sección 3) es otra tarea: comparar una captura con el issue no es capturarla. Si en una revisión hay que comprobar un anuncio con NVDA y el agente no puede, lo dice y no afirma que lo verificó.
- Subir o reemplazar la evidencia en la hoja o en Jira exige además la orden explícita correspondiente (`references/workflows/jira-upload.md`).


## Snippet de foco (consola de DevTools)

Pegar en la consola de DevTools (acoplada a la derecha) antes de navegar con Tab. Cada vez que cambia el foco imprime "Focused element:" seguido del elemento enfocado, que la consola muestra como HTML expandible:

```js
document.addEventListener('focusin', () => {
  console.log('Focused element:', document.activeElement);
});
```

- Se pega una sola vez por carga de página (si la página recarga, hay que pegarlo de nuevo).
- Para la captura, dejar visible en la consola la última línea "Focused element:" que corresponde al control enfocado en la página, con su HTML visible.
- Si el foco está dentro de un iframe, el snippet hay que ejecutarlo en el contexto de ese iframe (selector de contexto de la consola).

## 7. Evidencia A11y Capture: SS → ID → hoja/Jira
- Resolver la carpeta de proyecto, hoja de trabajo y SS con el flujo de project-setup.md. Listar las imágenes de SS sin modificar los originales. Si el agente no tiene lectura de archivos o capacidad real de edición, explicarlo.
- El nombre del archivo de origen (sin extensión) es el ID exacto del issue en Listing/Identified Issues, p. ej. v5.png → v5; v34A.png → v34A. Comparar de forma exacta, no por subcadenas, parecido, número de fila, fecha u orden; no confundir v5 y v50. Si el ID no es único, existen varias fotos candidatas, hay un ID ausente o las OO requieren evidencia con nombres no definidos, pedir aclaración al auditor. Cuando se requieran fotos de OO, confirmar su convención de identificación antes de procesarlas.
- Validar la imagen y su contenido frente a la fila y al proyecto, condiciones, versión, idioma real y política OO. Si es inequívoca, editar una copia aplicando las reglas existentes (recortar, marcas, privacidad, nombre final por título, línea OO cuando corresponda, sin alterar valores). No tocar el PNG original. El ID del archivo original sigue siendo la clave de asociación y debe registrarse en la trazabilidad.
- Con autorización específica, colocar copia editada en la evidencia de la fila/Report y/o en sección Evidence del ticket existente, verificar el archivo y la correspondencia real. No crear un ticket por recibir una foto; se mantiene el gate de pre-triage y autorización de subida. En sneak peek, solo hoja. No eliminar adjuntos ni sobrescribir notas sin autorización. Registrar ID, archivo origen, copia editada, ubicación, clave Jira si aplica, verificación y pendientes.
- Compartir la carpeta raíz no autoriza escribir; pedir permiso de edición/subida por destino y alcance si no existe.
- **Actualizar en Drive (regla del propietario, 21 dic 2026):** después de hacer la evidencia (editar una foto de SS o capturarla), subir siempre cada imagen terminada a la carpeta SS del proyecto en Drive, con el nombre del título del issue. Esta regla fija es la autorización del auditor solo para esa subida a Drive; no autoriza editar la hoja ni Jira. No sobrescribir, renombrar, mover ni borrar las fotos originales (2.png, v34A.png…). Si en SS ya hay una copia editada con el mismo nombre subida antes por el agente, actualizar ese archivo en vez de duplicarlo; si el archivo con ese nombre no lo creó el agente, preguntar. Después volver a listar SS para verificar y reportar por ID el enlace de Drive o el motivo por el que no se pudo subir.
## 8. Discrepancias de contraste (decisión del auditor)
1. Conservar valores originales de la hoja/ticket y captura. Investigar el estado real: foreground/background, transparencia/composición, CSS aplicado, tamaño/peso, estado/zoom y contexto; recalcular con scripts/contrast.py cuando existan datos fiables y comparar con WebAIM o medición observada. No inventar valores.
2. Informar ID, ratio de cada fuente, hex, condición, causas confirmadas o hipótesis, medición reproducible y recomendación. Preguntar al auditor qué ratio y evidencia deben mantenerse o si hay que retestar. La decisión final del ratio reportado es del auditor; si sigue sin evidencia fiable no declarar PASS ni conformidad.
3. No cambiar ni la hoja, ni Jira, ni las imágenes hasta que el auditor decida y autorice explícitamente la edición de destino/campos. No manipular las mediciones de una imagen. Aplicar cambios autorizados, documentar la decisión, verificar readback y repetir review correspondiente. Mientras no se resuelva: PENDING, sin subida cuando la discrepancia sea crítica.
