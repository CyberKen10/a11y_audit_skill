# Guías de redacción por cliente

La forma de redactar los issues **cambia según el cliente**. Esta carpeta guarda, por cliente, sus pautas de redacción (título, descripción, evidencia, Why it matters, solución, campos, severidad, OO, etc.) tal como las dio la persona auditora.

## Regla principal
1. **Confirma el cliente al inicio del proyecto**; reutiliza configuración validada hasta que cambie. Es la misma pregunta que ya decide la columna del wiki de approaches.
2. **Carga la guía del cliente** (`client-guidelines/<cliente>/`) y aplica su estilo de redacción. Si ese cliente aún no tiene guía en esta carpeta, díselo a la persona auditora y usa solo el estilo común de `references/core/instructions.md`, sin inventar reglas de ese cliente.
3. **Orden de prioridad cuando hay conflicto:**
   1. Lo que la persona auditora dicte en la tarea.
   2. La guía del cliente (esta carpeta).
   3. El estilo común (`references/core/instructions.md`).
   4. Los principios no negociables de `references/core/instructions.md` (no inventar, solo lo pedido, solo lectura en revisiones, etc.) **nunca** los desplaza una guía de cliente.
4. **Si una pauta del cliente choca con una regla común** y no está confirmado cuál manda, no lo decidas: aplica la regla común, déjalo anotado y pregunta. Cada guía lista esos choques en su sección "Diferencias con el estilo común" con el estado `a confirmar` o `confirmado`.
5. En el **triage**, la redacción se revisa contra la guía del cliente (no solo contra el estilo común). Un campo que cumple el estilo común pero incumple la guía del cliente es un problema de redacción y se comenta.

## Clientes
| Cliente | Carpeta | Estado |
|---|---|---|
| Crownpeak (Titan Mattress usa la columna "Crownspeak" del wiki; relación a confirmar) | `crownpeak/` | Pautas recibidas (hoja "Ilumino issues report's requirement") |
| Titan Mattress | — | Pendiente de que la persona auditora envíe sus pautas propias, si las hay |
| eMerge Americas | — | Pendiente |
| IberoJet | — | Pendiente |

## Cómo añadir un cliente nuevo
1. Copia `_plantilla-cliente.md` a `<cliente>/README.md` (carpeta nueva en minúsculas).
2. Rellena **solo** con lo que diga la fuente que dé la persona auditora; lo que falte se marca `a confirmar`. No copies credenciales ni contraseñas a la biblioteca.
3. Anota la fuente (enlace, pestaña y fecha de lectura).
4. Lista en "Diferencias con el estilo común" cada punto en que la guía se aparte de `references/core/instructions.md`.
5. Añade el cliente a la tabla de arriba.
