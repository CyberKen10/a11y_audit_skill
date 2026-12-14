# Approaches aprobados: debates en el sheet (literal)

Fuente: columna *Comments* de la pestaña Approaches → https://docs.google.com/spreadsheets/d/1Fo30tYAGvp_Ad6oLskl7tNvXiysSayxKik1hw8d_IVc/edit?gid=1067115514
Solo de los approaches `Approved` (47; U36 se quitó en v9 porque pasó a `Under Review`; filas releídas el 14 dic 2026). Texto copiado tal cual, incluido el que está en español. Léelo únicamente cuando tengas dudas sobre el alcance de un approach.


## CP22 (fila 26)
> El issue no sería válido pues ese progreso es decorativo la info está disponible en texto también


## CP48 (fila 52)
> Esto seria un BP pues el > no indica nada mas alla de lo que pueda hacer el Label visible. Si fuera un indicador de expandido / collapsado si seria necesario. Este icono es decorativo por ende no es violation.


## U28 (fila 96)
> Ernesto: Approach/Rule actualizada tras feedback de Patrick en ciclo de Best Buy.
>
> Yudi: No hay fallo de 1.4.11, pero sí podría haber fallo de 1.4.3 si el estilo usado en hover provoca que falle el contraste entre el texto y el fondo.
>
> Erensto: Si esta comprendido en el approach que no afecte el contraste


## CP1 (fila 4)
> Este issue no seria valido, pues el usuario esta al tanto de que el unico campo que requiere entrada es el que esta en el form, esto sucede cuando hay un solo campo o dos de ellos como en el login form. No se si existe algun aproach sugerido por el cliente en estos casos.


## CP21 (fila 25)
> No lo veo valido, esa instrucción no tiene que ser un label de grupo. 
> Para CP, esta OOS según el cliente.


## CP49 (fila 53)
> Ernesto: Despues de la info aportada por Yise, el approach a sido modificado cita de DQ: 'Group label for radio buttons is required programmatically, so the group label is required to be programmatically associated with the group of controls.' Relacionado con CP5.
>
> Yo: no me queda muy claro este caso, habria que ver un ejemplo. De todas formas en el caso de los radiogroup creo que siempre hay que valorar cada caso, pues he visto radiobuttons que aunque no se anuncien como grupo, tienen un heading encima que se efoca y anuncia antes que los radio, y ya con eso veo que el user de SR no se pierde y no creo sea necesario issue de label de grupo, cuando es el unico grupo en la screen.
> BP pues visualmente tampoco tiene


## U38 (fila 106)
> Aprobado en UTest SYnc Meet Feb 26


## CP11 (fila 15)
> Segun tengo entendido para iOS nativo solo hay un 'Alert' no hay role dialog, en este caso es mas bien un modal dialog que no creo haya forma de lograr que se anuncie como dialog. La solucion no explica como en detalle.


## CP13 (fila 17)
> Es aceptable que se mueva al container del dialog, no es violation. 
>
> Yoraima Peña: 
> De acuerdo, solo acotar que si se mueve al container del dialog y no hay foco visible, no habria issue de 2.4.3 pero si de 2.4.7.
>
> Ernesto: Exacto.
>
> Yunetsy: Según deque no habría issue de 2.4.7 tampoco


## U40 (fila 108)
> Ye: Por ahora en CP si se mantiene como issue, lo que podemos bajarlo a Low si estan de acuerdo. ??
> Yo: realmente si lo veo como fallo en los dialogs modals y mas si al abrir el foco se posiciona por ejemplo en un boton de aceptar debajo, donde hay content arriba, donde lo veo veo como low o BP es en los non-modal dialogs.


## i5 (fila 236)
> Yunetsy: para iOS también se aplica


## CP3 (fila 6)
> Valido como BP para CP, para nosotros (utest) deberíamos no sacarlo pues está la opción de borrar con el bksp.
>
> Ye: Valorar si ponerlo como issue - Low en Pros y Barceló ya que se han sacado otras veces... pero no es BP
>
> Ernesto: Yen, pienso que se puede scar como BP igual, el team evoluciona, jajaj. es mi opinion, pensando en tener que hacer frente a alguien que este claro que no es fallo.
> Ye: Ok, thx!


## CP9 (fila 13)
> Es esperado que el foco se reinicie si la pagina completa se recarga (verificar el DOM) por tanto no seria violacion... Pudiera ser BP...
>
> Yise: En este caso que decisión será la final, porque se dice que no es issue, pero que puede ser BP, sin embargo en las columnas de los clientes, para todas dice que N/A... @ernesto.cubanportrait@gmail.com en caso de decidir sacarlo como BP para qué cliente aplicaria?
>
> Ernesto: No creo que sea BP tampoco, ese comentario estaba en el sheet original.


## CP24 (fila 28)
> Este issue no sería violation IMO; el patrón de WAI ARIA sería un BP realmente



## CP8 (fila 12)
> Ernesto: Discutido y aprobado meeting the expertos Jan 29.
>
> Yora: Para mi ponerlo de BP sin analizar contexto no lo veo bien, he tenido accordion buttons que no han sido heading y lo he visto bien, sin embargo hay ocasiones donde los accordion son encabezados de una region que se expande, y en esos caso si considero que deberian ser headings, pero siempre va a depender del contexto donde se usen.
>
> Yi: Según lo analizado, el accordion y el disclosures parten de lo mismo; es un botón expandible que tiene aria-expanded y aria-controls con una región que se expande. La diferencia está en que el accordion button lleva la semántica de heading. El disclosure, por lo general, está asociado a un contenido previo y el accordion, por su parte, es un conjunto de disclosures usados para representar el contenido de varias secciones en una página; en este caso, usan semántica de heading para facilitar la navegación y describir el contenido de las secciones. Ahí es importante tener en cuenta que casi todos coinciden en usar la semántica de accordion cuando hay varios disclosures que están agrupados o asociados. De los expertos de Utest, Irina preguntó hace un tiempo las diferencias justamente entre ambos, disclosures y accordion button, y Glen le respondía que la única diferencia entre ellos es el uso de la semántica de heading, y sobre su uso dice que "if there's a group of things that expand, then recommend an accordion. If there's only one thing that expands, recommend a disclosure."https://app.slack.com/client/E8J4YNJHH/search?selected_team_id=E8J4YNJHH&cdn_fallback=1 yEn mi opinión flaco, hay que analizar el contenido, ver cómo se presenta y entonces entender qué elemento es el correcto, si un disclosure o un accordion y a partir de ahi pues ver si lleva o no heading, porque sí todo lo que he leído coincide en que en el caso de los accordions, el botón va contenido dentro de un heading.
>
> Ernesto: De acuerdo, por mi lado no he visto otro uso del accordion que no tenga referenciado el heading con su semantica. Sí, creo que debiéramos dejarlo como violación si y solo si las regiones expandidas tienen contenido.


## CP17 (fila 21)
> Issue automatizado de WAVE, que en su momento se sacaba pero es BP.


## CP19 (fila 23)
> No es necesario que sea un menubar si es navegable


## CP4 (fila 7)
> Esto pudiera ser una BP, no es obligado decir que abre un dialog.


## CP15 (fila 19)
> "El mensaje en italiano ('Offer activated successfully!' ) tiene un equivalente al toast message que se desaparece: 
> “Great, you’ve activated 1 offer!”
> “Remember to use the offers before they expire!”"


## CP16 (fila 20)
> - Este issue no sé si sería válido teniendo en cuenta que exista otro que maneje el foco.
> - No creo que sea válido, pues lo que se muestra cargando son imágenes decorativas. 
> - El reporte queda general; incluso la solución no queda clara.
> No logro reproducirlo ahora.


## CP23 (fila 27)
> Ernesto: Actualizar a BP
> No entiendo el issue este, hay una alerta proveniente del Toast message, creo que quizas no sea del todo descriptivo, pero si existe.


## U2 (fila 69)
> Applause Slack experts comments (Abrir conuser de Utest donde este abierto el slack ) https://app.slack.com/client/E8J4YNJHH/search?selected_team_id=E8J4YNJHH 
>
> Yise: tenga en cuenta que cuando el SR "adivina" el alt text o nombre de un control este puede ser incorrecto, y que al inspeccionar el code de la app el control no tiene An o alt text en el caso de las images


## U37 (fila 105)
> Aprobado en Expert meet de Feb 5


## CP43 (fila 47)
> Este issue no es valido, se anuncia lo que se muestra visualmente.
> Poner como BP unicamente


## CP2 (fila 5)
> Esto no sería un issue; esto es el comportamiento nativo incluso para los text fields de HTML. No veo clara la solución; sería interesante ver qué propone el autor del issue.


## U39 (fila 107)
> Aprobado en UTest SYnc Meet Feb 26
