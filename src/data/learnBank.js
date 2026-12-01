// Banco de Micro-Habilidades de Crianza Positiva para "Quiero Aprender"
// Orden canónico definitivo de CRECER (1 a 10)

export const learnSkills = [
  {
    "id": "conecta",
    "number": 1,
    "title": "Conecta y juega",
    "subtitle": "Vínculo y atención compartida",
    "tagline": "Cuando dejas que tu hijo dirija el juego, le demuestras que te interesa lo que hace.",
    "emoji": "🌱",
    "badge": "Habilidad 1 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#E8F8F7]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Cuando dejas que tu hijo dirija el juego, le demuestras que te interesa lo que hace. Jugar juntos, prestándole atención y siguiendo sus ideas, fortalece su vínculo.",
    "introImage": "/conecta/illustration_intro.png",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Mira lo que pasa mientras juegan.",
      "image": "/conecta/illustration_mira.png",
      "dialogue": "“¡Pon el bloque rojo arriba!”",
      "didYouKnow": "A veces, sin darnos cuenta, les decimos a nuestros hijos cómo deben jugar. Aunque queremos ayudar, terminamos decidiendo por ellos y les dejamos poco espacio para explorar y crear a su manera."
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "Tu hijo construye una torre. ¿Qué harías?",
      "image": "/conecta/illustration_elige.png",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "“Haz una torre más alta”.",
          "thumb": "/conecta/thumb_opt_a.png",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "“En este momento buscamos seguir su juego, no enseñarle cómo hacerlo”."
        },
        {
          "id": "b",
          "label": "B",
          "text": "“Estás poniendo un bloque sobre otro”.",
          "thumb": "/conecta/thumb_opt_b.png",
          "isCorrect": true,
          "feedbackTitle": "¡Eso es!",
          "feedback": "“¡Eso es! Estás mostrando interés sin dirigir el juego”."
        },
        {
          "id": "c",
          "label": "C",
          "text": "“¿Qué colores estás usando?”.",
          "thumb": "/conecta/thumb_opt_c.png",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "“Preguntar no está mal. Ahora practica comentar lo que hace, sin convertir el juego en preguntas”."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Mira cómo acompaña sin dirigir.",
      "panels": [
        {
          "id": 1,
          "image": "/conecta/demo_panel_1.png",
          "text": "¡Estás poniendo un bloque sobre otro!"
        },
        {
          "id": 2,
          "image": "/conecta/demo_panel_2.png",
          "text": "Gracias, voy a ponerlo contigo."
        }
      ],
      "coachMessage": "Puedes acompañar el juego observando, comentando o imitando lo que hace tu hijo, sin decirle cómo debe jugar."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Selecciona la situación que más se parezca a lo que hace tu hijo.",
      "activities": [
        {
          "id": "bloques",
          "name": "Bloques",
          "icon": "/conecta/tab_bloques.png",
          "sceneImage": "/conecta/practica_bloques.png",
          "sceneDescription": "Tu hijo está construyendo una torre con bloques en el suelo.",
          "question": "¿Qué podrías decir para acompañar su juego?",
          "options": [
            {
              "id": "a",
              "text": "Pon ese bloque arriba.",
              "isCorrect": false,
              "feedback": "Le estás indicando dónde colocarlo. Prueba observar cómo está construyendo."
            },
            {
              "id": "b",
              "text": "Estás poniendo un bloque encima de otro.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Describiste lo que hace sin cambiar su construcción."
            },
            {
              "id": "c",
              "text": "Haz una torre más alta.",
              "isCorrect": false,
              "feedback": "Estás proponiendo una meta nueva. En este momento buscamos seguir su iniciativa."
            }
          ]
        },
        {
          "id": "carros",
          "name": "Carros",
          "icon": "/conecta/tab_carros.png",
          "sceneImage": "/conecta/practica_carros.png",
          "sceneDescription": "Un niño está moviendo un carro de juguete por el piso. El adulto está cerca, observando.",
          "question": "¿Qué podrías decir para acompañar su juego?",
          "options": [
            {
              "id": "a",
              "text": "Haz que el carro vaya más rápido.",
              "isCorrect": false,
              "feedback": "Así le estás diciendo cómo jugar. Prueba observar lo que está haciendo."
            },
            {
              "id": "b",
              "text": "Tu carro está recorriendo el piso.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Comentaste lo que hace sin cambiar su juego."
            },
            {
              "id": "c",
              "text": "Ahora lleva el carro al garaje.",
              "isCorrect": false,
              "feedback": "Le estás indicando qué hacer después. En este momento buscamos seguir su iniciativa."
            }
          ]
        },
        {
          "id": "dibujar",
          "name": "Dibujar",
          "icon": "/conecta/tab_dibujar.png",
          "sceneImage": "/conecta/practica_dibujar.png",
          "sceneDescription": "Un niño está realizando trazos de diferentes colores sobre una hoja. El adulto observa su actividad.",
          "question": "¿Qué podrías decir para acompañar su juego?",
          "options": [
            {
              "id": "a",
              "text": "Dibuja un árbol.",
              "isCorrect": false,
              "feedback": "Le estás diciendo qué dibujar. En este momento queremos dejar que él decida."
            },
            {
              "id": "b",
              "text": "Estás haciendo muchas líneas de colores.",
              "isCorrect": true,
              "feedback": "¡Eso es! Describiste lo que está haciendo sin cambiar su dibujo."
            },
            {
              "id": "c",
              "text": "Pinta también aquí.",
              "isCorrect": false,
              "feedback": "Así estás dirigiendo su dibujo. Prueba comentar lo que ya está haciendo."
            }
          ]
        },
        {
          "id": "munecos",
          "name": "Muñecos",
          "icon": "/conecta/tab_munecos.png",
          "sceneImage": "/conecta/practica_munecos.png",
          "sceneDescription": "Un niño está acostando un muñeco sobre una cama de juguete. El adulto observa sin intervenir.",
          "question": "¿Qué podrías decir para acompañar su juego?",
          "options": [
            {
              "id": "a",
              "text": "Ahora dale de comer.",
              "isCorrect": false,
              "feedback": "Estás proponiendo qué debe pasar después. Prueba seguir la historia que está creando."
            },
            {
              "id": "b",
              "text": "Estás acostando a tu muñeco.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Describiste lo que hace sin cambiar su juego."
            },
            {
              "id": "c",
              "text": "No, primero tienes que bañarlo.",
              "isCorrect": false,
              "feedback": "Así estás corrigiendo su manera de jugar. Deja que él decida cómo continúa la historia."
            }
          ]
        }
      ],
      "reminder": "Puedes acompañar el juego observando, comentando o imitando lo que hace tu hijo, sin dirigirlo."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Durante el juego puedes acompañar a tu hijo de diferentes formas. Aquí te mostramos cuatro conductas que fortalecen la conexión y el disfrute.",
      "cards": [
        {
          "id": "observa",
          "title": "Observa",
          "desc": "Mira con interés lo que está haciendo.",
          "image": "/conecta/card_observa.png"
        },
        {
          "id": "describe",
          "title": "Describe",
          "desc": "Comenta lo que hace tu hijo sin decirle cómo debe jugar.",
          "image": "/conecta/card_describe.png"
        },
        {
          "id": "imita",
          "title": "Imita",
          "desc": "Haz algo parecido a lo que él hace.",
          "image": "/conecta/card_imita.png"
        },
        {
          "id": "responde",
          "title": "Responde",
          "desc": "Si te invita, participa siguiendo su idea.",
          "image": "/conecta/card_responde.png"
        }
      ],
      "reminder": "Mientras juegan, puedes observar, comentar, imitar y responder a tu hijo. Lo importante es acompañarlo y dejar que él lleve la iniciativa."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Algunas formas de interactuar pueden dificultar el juego y hacer que tu hijo pierda el interés. Aquí te mostramos cuatro cosas que es mejor evitar.",
      "cards": [
        {
          "id": "ordenes",
          "title": "Órdenes",
          "desc": "Decirle todo el tiempo qué hacer.",
          "image": "/conecta/card_ordenes.png"
        },
        {
          "id": "preguntas",
          "title": "Preguntas",
          "desc": "Hacer preguntas sin parar.",
          "image": "/conecta/card_preguntas.png"
        },
        {
          "id": "correcciones",
          "title": "Correcciones",
          "desc": "Corregir cómo debe jugar.",
          "image": "/conecta/card_correcciones.png"
        },
        {
          "id": "distracciones",
          "title": "Distracciones",
          "desc": "Mirar el celular mientras juegan.",
          "image": "/conecta/card_distracciones.png"
        }
      ],
      "reminder": "Cuando das muchas órdenes, preguntas o correcciones, o miras el celular, es más difícil que tu hijo disfrute del juego y se sienta conectado contigo."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "5 minutos juntos",
      "description": "Deja que tu hijo elija un juego seguro. Acompáñalo sin dirigir.",
      "image": "/conecta/illustration_mision.png",
      "habitKey": "conecta_5_minutos_juntos",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "Antes de jugar, busca un momento sin interrupciones. Observa, comenta o imita lo que hace tu hijo y sigue su iniciativa."
    }
  },
  {
    "id": "elogia",
    "number": 2,
    "title": "Elogia",
    "subtitle": "Reconocimiento específico e inmediato",
    "tagline": "Hazle saber exactamente qué hizo bien.",
    "emoji": "⭐",
    "badge": "Habilidad 2 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Cuando elogias una conducta específica, ayudas a tu hijo a reconocer qué hizo bien y favoreces que vuelva a hacerlo.",
    "introImage": "/elogia/illustration_intro.png",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Observa cómo el adulto reconoce una conducta del niño.",
      "image": "/elogia/illustration_mira.png",
      "dialogue": "“¡Bien!”",
      "didYouKnow": "A veces decimos «¡Bien!» cuando nuestro hijo hace algo positivo. Es una expresión de aprobación, pero no le indica exactamente qué conducta estamos reconociendo."
    },
    "elige": {
      "tag": "2. Elige",
      "image": "/elogia/illustration_elige.png",
      "prompt": "Tu hijo guardó un bloque en la caja. ¿Qué le dirías?",
      "options": [
        {
          "id": "a",
          "label": "A",
          "thumb": "/elogia/thumb_opt_a.png",
          "text": "“¡Qué buen niño eres!”",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Es una frase cariñosa, pero no dice qué conducta quieres fortalecer. Nombra lo que tu hijo acaba de hacer."
        },
        {
          "id": "b",
          "label": "B",
          "thumb": "/elogia/thumb_opt_b.png",
          "text": "“¡Muy bien! Guardaste el bloque en la caja.”",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "¡Muy bien! Nombraste la conducta que acaba de realizar."
        },
        {
          "id": "c",
          "label": "C",
          "thumb": "/elogia/thumb_opt_c.png",
          "text": "“Muy bien, pero faltan muchos juguetes.”",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Cuando añades una corrección al elogio, el reconocimiento pierde claridad. Primero reconoce lo que consiguió."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Observa cómo se utiliza un elogio en el momento adecuado.",
      "panels": [
        {
          "id": 1,
          "step": "1",
          "title": "Escena 1. Observa",
          "image": "/elogia/demo_panel_1.png",
          "text": "El niño guarda un bloque. La mamá observa lo que hace, sin interrumpirlo.",
          "tip": "Observa sin interrumpir."
        },
        {
          "id": 2,
          "step": "2",
          "title": "Escena 2. Reconoce",
          "image": "/elogia/demo_panel_2.png",
          "text": "La mamá se acerca, sonríe y dice con entusiasmo: «¡Muy bien! Guardaste el bloque en la caja».",
          "tip": "Acércate, sonríe y elogia con entusiasmo."
        }
      ],
      "coachTip": "Elogia justo después de la conducta. Di qué hizo bien, con voz cálida y una sonrisa o un gesto que le agrade. Repítelo cuando vuelva a ocurrir."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Elige una situación y descubre cómo reconocer lo que tu hijo hizo bien.",
      "activities": [
        {
          "id": "guardar",
          "name": "Guardar juguetes",
          "icon": "/elogia/tab_guardar.png",
          "image": "/elogia/practica_bloques.png",
          "sceneDescription": "El niño acaba de guardar un bloque en la caja.",
          "question": "¿Qué le dirías?",
          "options": [
            {
              "id": "a",
              "text": "A. Qué niño tan bueno eres.",
              "isCorrect": false,
              "feedback": "No nombras la conducta concreta que quieres fortalecer."
            },
            {
              "id": "b",
              "text": "B. ¡Muy bien! Guardaste el bloque en la caja.",
              "isCorrect": true,
              "feedback": "Reconociste inmediatamente la conducta específica."
            },
            {
              "id": "c",
              "text": "C. Bien, pero faltan los demás.",
              "isCorrect": false,
              "feedback": "Evita añadir un reproche al elogio. Primero reconoce el logro."
            }
          ]
        },
        {
          "id": "turno",
          "name": "Esperar turno",
          "icon": "/elogia/tab_turno.png",
          "image": "/elogia/practica_turno.png",
          "sceneDescription": "El niño espera mientras otra niña usa el columpio.",
          "question": "¿Qué le dirías?",
          "options": [
            {
              "id": "a",
              "text": "A. ¡Muy bien! Esperaste tu turno.",
              "isCorrect": true,
              "feedback": "Elogiaste claramente la espera justo después de observarla."
            },
            {
              "id": "b",
              "text": "B. Eres el mejor niño de todos.",
              "isCorrect": false,
              "feedback": "Es un elogio general; nombra lo que hizo para que pueda repetirlo."
            },
            {
              "id": "c",
              "text": "C. Si sigues así, después te compro algo.",
              "isCorrect": false,
              "feedback": "Estás prometiendo una recompensa futura en vez de reconocer la conducta que acaba de ocurrir."
            }
          ]
        },
        {
          "id": "vestirse",
          "name": "Vestirse",
          "icon": "/elogia/tab_vestirse.png",
          "image": "/elogia/practica_vestirse.png",
          "sceneDescription": "El niño acaba de ponerse un zapato.",
          "question": "¿Qué le dirías?",
          "options": [
            {
              "id": "a",
              "text": "A. Todavía tienes que ponerte el otro.",
              "isCorrect": false,
              "feedback": "El primer paso pasó sin reconocimiento. Elogia lo que ya consiguió."
            },
            {
              "id": "b",
              "text": "B. Qué bonito zapato tienes.",
              "isCorrect": false,
              "feedback": "Describes un objeto, no la conducta que quieres fortalecer."
            },
            {
              "id": "c",
              "text": "C. ¡Lo hiciste! Te pusiste el zapato.",
              "isCorrect": true,
              "feedback": "Reconociste un paso concreto de la actividad."
            }
          ]
        },
        {
          "id": "compartir",
          "name": "Compartir materiales",
          "icon": "/elogia/tab_compartir.png",
          "image": "/elogia/practica_compartir.png",
          "sceneDescription": "El niño ofrece voluntariamente un bloque a otra persona.",
          "question": "¿Qué le dirías?",
          "options": [
            {
              "id": "a",
              "text": "A. Gracias por darle el bloque para jugar.",
              "isCorrect": true,
              "feedback": "Nombraste específicamente el comportamiento prosocial."
            },
            {
              "id": "b",
              "text": "B. Así sí eres un niño bueno.",
              "isCorrect": false,
              "feedback": "Es una valoración global de la persona, no del comportamiento."
            },
            {
              "id": "c",
              "text": "C. Por fin compartiste; antes no lo hacías.",
              "isCorrect": false,
              "feedback": "El reproche quita claridad al reconocimiento. Elogia la acción actual."
            }
          ]
        }
      ],
      "reminder": "Reconoce lo que tu hijo hizo bien, justo cuando ocurra, con palabras claras y una expresión positiva."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Aquí te mostramos cuatro formas de reconocer lo que tu hijo hizo bien:",
      "cards": [
        {
          "id": "observa_acercate",
          "title": "Observa y acércate",
          "desc": "Identifica qué hizo bien tu hijo y acércate para reconocerlo.",
          "image": "/elogia/card_observa_acercate.png"
        },
        {
          "id": "diselo_claramente",
          "title": "Díselo claramente",
          "desc": "Nombra la conducta con entusiasmo y palabras sencillas.",
          "image": "/elogia/card_diselo_claramente.png"
        },
        {
          "id": "muestra_alegria",
          "title": "Muestra alegría",
          "desc": "Sonríe o utiliza un gesto positivo que le agrade.",
          "image": "/elogia/card_muestra_alegria.png"
        },
        {
          "id": "hazlo_enseguida",
          "title": "Hazlo enseguida",
          "desc": "Elogia cuando ocurra y repite el reconocimiento en nuevas oportunidades.",
          "image": "/elogia/card_hazlo_enseguida.png"
        }
      ],
      "reminder": "Acércate, reconoce lo que hizo bien con palabras claras, voz cálida y un gesto positivo. Hazlo enseguida y repítelo cuando vuelva a ocurrir."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Algunas formas de elogiar pueden quitarle fuerza al reconocimiento. Aquí te mostramos cuatro cosas que conviene evitar:",
      "cards": [
        {
          "id": "elogios_vagos",
          "title": "Elogios vagos",
          "desc": "Decir solo «¡Bien!» sin nombrar la conducta que quieres fortalecer.",
          "image": "/elogia/card_elogios_vagos.png"
        },
        {
          "id": "elogiar_tarde",
          "title": "Elogiar tarde",
          "desc": "Reconocer la conducta mucho tiempo después de que ocurrió.",
          "image": "/elogia/card_elogiar_tarde.png"
        },
        {
          "id": "anadir_reproches",
          "title": "Añadir reproches",
          "desc": "Decir «Muy bien, pero todavía te falta...».",
          "image": "/elogia/card_anadir_reproches.png"
        },
        {
          "id": "elogiar_una_vez",
          "title": "Elogiar una sola vez",
          "desc": "No buscar nuevas oportunidades para reconocer la conducta.",
          "image": "/elogia/card_elogiar_una_vez.png"
        }
      ],
      "reminder": "Reconoce lo que tu hijo hizo bien, justo cuando ocurra, con palabras claras y una expresión positiva. Vuelve a elogiar esa conducta cuando aparezca en otras oportunidades."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Reconoce lo que hace bien",
      "description": "Elige una actividad con tu hijo. Observa una conducta positiva y elógiala enseguida.",
      "habitKey": "elogia_mision_reconoce",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "Elige una actividad con tu hijo. Observa una conducta positiva y elógiala enseguida."
    }
  },
  {
    "id": "habla_claro",
    "number": 3,
    "title": "Habla claro",
    "subtitle": "Instrucciones concretas y comprensibles",
    "tagline": "Acércate, habla con calma y pide una sola acción a la vez.",
    "emoji": "🗣️",
    "badge": "Habilidad 3 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Cuando te acercas a tu hijo y le dices con calma qué necesitas que haga, le ayudas a comprender mejor tu petición. Usa palabras sencillas, pide una sola acción y dale tiempo para responder.",
    "introImage": "/habla_claro/illustration_intro.png",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Observa cómo la mamá le da instrucciones a su hijo mientras juega.",
      "image": "/habla_claro/illustration_mira.png",
      "dialogue": "“¡Guarda los carros, recoge los bloques y ven a ponerte los zapatos!”",
      "didYouKnow": "A veces damos varias instrucciones desde lejos mientras nuestro hijo está ocupado. Esto puede dificultar que nos preste atención y comprenda qué le estamos pidiendo."
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "Tu hijo está jugando con carros. Quieres que guarde uno. ¿Qué harías?",
      "image": "/habla_claro/illustration_elige.png",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "“¡Guarda todo, ponte los zapatos y ven ya!”",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Pedir varias acciones a la vez puede confundirlo. Acércate, habla con calma y pide una sola acción concreta."
        },
        {
          "id": "b",
          "label": "B",
          "text": "“Pon el carro rojo en la caja, por favor.”",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "¡Muy bien! Nombraste una sola acción concreta y fácil de comprender. Acércate, utiliza un tono amable y dale tiempo para responder."
        },
        {
          "id": "c",
          "label": "C",
          "text": "“No dejes esos juguetes tirados.”",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Decir lo que no debe hacer no le indica claramente qué conducta esperas. Pídele una acción específica y afirmativa."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Observa cómo dar una instrucción clara y esperar la respuesta.",
      "panels": [
        {
          "id": 1,
          "title": "Escena 1. Acércate y pide",
          "image": "/habla_claro/demo_panel_1.png",
          "text": "La mamá se acerca al niño y le dice con voz tranquila: «Pon el carro rojo en la caja, por favor»."
        },
        {
          "id": 2,
          "title": "Escena 2. Espera y reconoce",
          "image": "/habla_claro/demo_panel_2.png",
          "text": "La mamá espera sin repetir la instrucción. Cuando el niño guarda el carro, sonríe y le dice: «¡Muy bien! Guardaste el carro en la caja»."
        }
      ],
      "coachMessage": "Acércate, habla con calma y pide una sola acción concreta. Dale tiempo para responder y reconoce lo que haga bien."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Selecciona una situación para practicar cómo formular una instrucción clara:",
      "activities": [
        {
          "id": "guardar_carro",
          "name": "Guardar un carro",
          "icon": "/habla_claro/tab_carro.png",
          "sceneImage": "/habla_claro/practica_carro.png",
          "sceneDescription": "El niño juega con un carro rojo. La mamá está cerca.",
          "question": "¿Qué podrías decir?",
          "options": [
            {
              "id": "a",
              "text": "“Pon el carro rojo en la caja, por favor.”",
              "isCorrect": true,
              "feedback": "¡Muy bien! Pediste una sola acción concreta; recuerda acercarte, hablar con calma y esperar."
            },
            {
              "id": "b",
              "text": "“¡Guarda todo de inmediato!”",
              "isCorrect": false,
              "feedback": "Pedir que guarde todo puede resultar demasiado amplio. Elige una acción concreta y posible."
            },
            {
              "id": "c",
              "text": "“No dejes el carro ahí.”",
              "isCorrect": false,
              "feedback": "Decir lo que no debe hacer no indica qué hacer. Formula la petición en positivo."
            }
          ]
        },
        {
          "id": "correr_casa",
          "name": "Correr dentro de la casa",
          "icon": "/habla_claro/tab_correr.png",
          "sceneImage": "/habla_claro/practica_correr.png",
          "sceneDescription": "El niño corre dentro de la casa. La mamá se acerca para hablarle.",
          "question": "¿Qué podrías decir?",
          "options": [
            {
              "id": "a",
              "text": "“No corras por la casa.”",
              "isCorrect": false,
              "feedback": "La prohibición sola no explica la alternativa. Pide la conducta que quieres ver."
            },
            {
              "id": "b",
              "text": "“¡Pórtate bien ahora!”",
              "isCorrect": false,
              "feedback": "«Pórtate bien» es impreciso; di exactamente qué debe hacer."
            },
            {
              "id": "c",
              "text": "“Camina despacio a mi lado, por favor.”",
              "isCorrect": true,
              "feedback": "¡Muy bien! Describiste la acción esperada de forma concreta y positiva."
            }
          ]
        },
        {
          "id": "guardar_zapatos",
          "name": "Guardar zapatos",
          "icon": "/habla_claro/tab_zapatos.png",
          "sceneImage": "/habla_claro/practica_zapatos.png",
          "sceneDescription": "El niño acaba de quitarse los zapatos.",
          "question": "¿Qué podrías decir?",
          "options": [
            {
              "id": "a",
              "text": "“Pon tus zapatos en el estante, por favor.”",
              "isCorrect": true,
              "feedback": "¡Eso es! Una acción concreta, con palabras que puede comprender."
            },
            {
              "id": "b",
              "text": "“Guarda los zapatos, acomoda la ropa y recoge tu cuarto.”",
              "isCorrect": false,
              "feedback": "Dar varias instrucciones juntas dificulta saber por dónde empezar. Pide una a la vez."
            },
            {
              "id": "c",
              "text": "“Deja todo organizado.”",
              "isCorrect": false,
              "feedback": "«Todo organizado» no señala una acción observable. Especifica qué debe hacer."
            }
          ]
        },
        {
          "id": "cepillarse",
          "name": "Cepillarse",
          "icon": "/habla_claro/tab_cepillarse.png",
          "sceneImage": "/habla_claro/practica_cepillarse.png",
          "sceneDescription": "El niño está en el baño, con el cepillo al alcance.",
          "question": "¿Qué podrías decir?",
          "options": [
            {
              "id": "a",
              "text": "“¡Apúrate, lávate, péinate y vístete!”",
              "isCorrect": false,
              "feedback": "Son demasiadas demandas en un solo momento. Selecciona el primer paso."
            },
            {
              "id": "b",
              "text": "“Toma tu cepillo, por favor.”",
              "isCorrect": true,
              "feedback": "¡Muy bien! Pediste un paso sencillo y concreto. Ahora dale tiempo para responder."
            },
            {
              "id": "c",
              "text": "“No te demores más.”",
              "isCorrect": false,
              "feedback": "La frase comunica presión, pero no la acción concreta esperada."
            }
          ]
        }
      ],
      "reminder": "Pide una sola acción a la vez con palabras sencillas y da tiempo para responder."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Estas cuatro acciones te ayudarán a dar instrucciones más claras:",
      "cards": [
        {
          "id": "acercate",
          "title": "Acércate",
          "desc": "Busca su atención y habla de cerca, con calma.",
          "image": "/habla_claro/card_acercate.png"
        },
        {
          "id": "se_claro",
          "title": "Sé claro",
          "desc": "Dile exactamente qué quieres que haga.",
          "image": "/habla_claro/card_se_claro.png"
        },
        {
          "id": "una_a_la_vez",
          "title": "Una a la vez",
          "desc": "Pide una sola acción antes de dar otra.",
          "image": "/habla_claro/card_una_a_la_vez.png"
        },
        {
          "id": "espera",
          "title": "Espera",
          "desc": "Dale tiempo para responder y reconoce cuando lo haga.",
          "image": "/habla_claro/card_espera.png"
        }
      ],
      "reminder": "Acércate, habla con calma y pide una sola acción concreta. Espera su respuesta y reconoce la conducta cuando ocurra."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Al dar una instrucción, procura evitar estas situaciones:",
      "cards": [
        {
          "id": "gritar_lejos",
          "title": "Gritar desde lejos",
          "desc": "Puede ser más difícil que te preste atención. Mejor: Acércate y habla con calma.",
          "image": "/habla_claro/card_gritar_lejos.png"
        },
        {
          "id": "muchas_ordenes",
          "title": "Dar muchas órdenes",
          "desc": "Pedir varias cosas a la vez puede confundirlo. Mejor: Pide una sola acción.",
          "image": "/habla_claro/card_muchas_ordenes.png"
        },
        {
          "id": "forma_vaga",
          "title": "Hablar de forma vaga",
          "desc": "No explica con claridad qué esperas. Mejor: Di exactamente qué quieres que haga.",
          "image": "/habla_claro/card_forma_vaga.png"
        },
        {
          "id": "repetir_sin_esperar",
          "title": "Repetir sin esperar",
          "desc": "No le da tiempo para comprender y responder. Mejor: Espera antes de repetir.",
          "image": "/habla_claro/card_repetir_sin_esperar.png"
        }
      ],
      "reminder": "Acércate, da una sola instrucción clara y espera. Reconoce cuando tu hijo responda."
    },
    "puedesDecir": [
      "“Pon el carro rojo en la caja, por favor.”",
      "“Camina despacio a mi lado, por favor.”",
      "“Pon tus zapatos en el estante, por favor.”"
    ],
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Da una instrucción clara",
      "description": "Busca un momento cotidiano en el que necesites pedirle algo a tu hijo. Acércate, habla con calma y pide una sola acción concreta. Dale tiempo para responder y reconoce lo que haga bien.",
      "image": "/habla_claro/illustration_mision.png",
      "habitKey": "habla_claro_mision_instruccion",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "Si estás jugando con tu hijo, sigue su iniciativa. Cuando necesites pedirle algo, hazlo con claridad y reconoce su esfuerzo."
    }
  },
  {
    "id": "anticipate",
    "number": 4,
    "title": "Anticípate",
    "subtitle": "Avisos, opciones y preparación de cambios",
    "tagline": "Prepara el cambio antes de pedir la acción.",
    "emoji": "🔮",
    "badge": "Habilidad 4 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Cuando preparas las cosas antes de pedirle algo a tu hijo, le ayudas a comprender qué va a pasar y qué puede hacer. Avisar, ofrecer opciones y facilitar el comienzo puede hacer más sencillos los cambios de actividad y favorecer su participación.",
    "introImage": "/anticipate/illustration_intro.png",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "¿Te ha pasado?",
      "scene": "El niño está construyendo una torre de bloques. La mamá se acerca y le dice: «¡Guarda los bloques ya, vamos a comer!». El niño se enoja porque no esperaba que terminara el juego.",
      "dialogue": "«¡Guarda los bloques ya, vamos a comer!»",
      "didYouKnow": "Cuando interrumpimos una actividad sin preparar el cambio, a los niños puede costarles dejar lo que están haciendo. Anticipar lo que va a pasar puede facilitar su participación.",
      "image": "/anticipate/illustration_mira.png"
    },
    "elige": {
      "tag": "2. Elige",
      "image": "/anticipate/illustration_elige.png",
      "prompt": "Tu hijo está construyendo una torre de bloques y pronto será hora de comer. ¿Qué harías?",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "«¡Guarda los bloques ya, vamos a comer!».",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Pedir un cambio de repente no prepara al niño. Organiza lo necesario y avísale antes de interrumpir."
        },
        {
          "id": "b",
          "label": "B",
          "text": "Acerco la caja y le digo: «Cuando termines esta torre, guardaremos los bloques para comer».",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "Preparaste lo necesario y utilizaste un momento concreto del juego para anunciar el cambio. Así facilitas la transición."
        },
        {
          "id": "c",
          "label": "C",
          "text": "«Si no guardas los bloques ahora, no podrás jugar después».",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Las amenazas no preparan al niño para el cambio. Es mejor organizar lo necesario y anticipar lo que ocurrirá."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Observa cómo preparar una transición e integrar las habilidades:",
      "panels": [
        {
          "id": 1,
          "step": "1",
          "title": "Escena 1 · Prepara y avisa",
          "image": "/anticipate/demo_panel_1.png",
          "text": "antes de pedirle que guarde, la mamá acerca la caja y le avisa: «Cuando termines esta torre, guardaremos los bloques para comer»."
        },
        {
          "id": 2,
          "step": "2",
          "title": "Escena 2 · Facilita y reconoce",
          "image": "/anticipate/demo_panel_2.png",
          "text": "la mamá le muestra dónde guardar los bloques y le dice: «Vamos a ponerlos aquí. Puedes empezar por el rojo». Cuando el niño comienza, reconoce: «¡Muy bien! Ya empezaste a guardarlos»."
        }
      ],
      "coachTip": "Prepara lo necesario, avisa antes del cambio y ayuda a tu hijo a comenzar. Reconoce su participación."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Ejercita cómo facilitar transiciones cotidianas en cuatro situaciones:",
      "activities": [
        {
          "id": "recoger_juguetes",
          "name": "Recoger juguetes",
          "icon": "/anticipate/tab_juguetes.png",
          "image": "/anticipate/practica_juguetes.png",
          "sceneDescription": "Tu hijo está jugando con carros y muñecos. Has compartido un rato de juego siguiendo su iniciativa y pronto necesitan recoger los juguetes para merendar.",
          "question": "¿Qué podrías hacer para facilitar el cambio?",
          "options": [
            {
              "id": "a",
              "text": "Elogias su juego y luego le dices que guarde todos los juguetes inmediatamente.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Reconocer su juego es positivo, pero pedir un cambio repentino no lo prepara. Organiza lo necesario y avísale antes."
            },
            {
              "id": "b",
              "text": "Continúas el juego un momento, acercas la caja y avisas que pronto recogerán. Cuando llega el momento, le pides guardar un carro y reconoces cuando comienza.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Compartiste el juego, preparaste la transición, diste una instrucción concreta y reconociste su participación. Así integras las habilidades aprendidas."
            },
            {
              "id": "c",
              "text": "Juegas un poco más y después recoges tú todos los juguetes para evitar que se moleste.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Compartir el juego ayuda a conectar, pero recoger todo por él limita su participación. Anticipa el cambio y ayúdalo a comenzar."
            }
          ]
        },
        {
          "id": "salir_casa",
          "name": "Salir de casa",
          "icon": "/anticipate/tab_salir.png",
          "image": "/anticipate/practica_salir.png",
          "sceneDescription": "Tu hijo está jugando con sus carros. Pronto deben salir de casa y necesita ponerse los zapatos.",
          "question": "¿Qué podrías hacer para facilitar la salida?",
          "options": [
            {
              "id": "a",
              "text": "Le avisas que pronto saldrán, pero cuando llega el momento le pides que se ponga los zapatos rápidamente y sin ayuda.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Avisaste la salida, pero también es importante facilitar el comienzo. Prepara los zapatos, ofrece una opción posible y ayuda si lo necesita."
            },
            {
              "id": "b",
              "text": "Dejas los zapatos listos, le avisas que pronto saldrán y le ofreces elegir cuál ponerse primero. Cuando llega el momento, lo ayudas a comenzar si lo necesita y reconoces su esfuerzo.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Preparaste lo necesario, avisaste el cambio y ofreciste una elección real. Además, facilitaste el inicio y reconociste su participación."
            },
            {
              "id": "c",
              "text": "Para evitar que se retrase, le pones tú los zapatos mientras continúa jugando, sin interrumpirlo.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Resolver todo por el niño puede limitar sus oportunidades de aprender. Prepara la salida y acompáñalo para que participe según sus posibilidades."
            }
          ]
        },
        {
          "id": "parque",
          "name": "Parque",
          "icon": "/anticipate/tab_parque.png",
          "image": "/anticipate/practica_parque.png",
          "sceneDescription": "Estás compartiendo un rato de juego con tu hijo en el parque. Pronto será hora de regresar a casa, pero él quiere continuar jugando.",
          "question": "¿Qué podrías hacer para facilitar la salida?",
          "options": [
            {
              "id": "a",
              "text": "Le avisas que pronto se irán y le ofreces elegir entre una última vez en el columpio o en el tobogán. Cuando termina, le pides que camine contigo y reconoces su colaboración.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Anticipaste la salida, ofreciste dos opciones posibles, diste una indicación clara y reconociste su colaboración. Así facilitas el cambio sin dejar de acompañarlo."
            },
            {
              "id": "b",
              "text": "Para evitar que se moleste, le permites seguir jugando hasta que quiera irse.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Permitir que decida cuándo irse puede dificultar la transición. Puedes respetar su deseo de jugar y, al mismo tiempo, anticipar el final y ofrecer una elección limitada."
            },
            {
              "id": "c",
              "text": "Le dices que ya es hora de irse y que, si llora, no volverán al parque.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Las amenazas no ayudan a prepararse para el cambio. Avísale antes, indícale qué ocurrirá y acompáñalo aunque se sienta frustrado."
            }
          ]
        },
        {
          "id": "dormir",
          "name": "Dormir",
          "icon": "/anticipate/tab_dormir.png",
          "image": "/anticipate/practica_dormir.png",
          "sceneDescription": "Tu hijo está terminando de escuchar un cuento. Es hora de comenzar la rutina para dormir y necesita ponerse la pijama.",
          "question": "¿Qué podrías hacer para facilitar el cambio?",
          "options": [
            {
              "id": "a",
              "text": "Cuando termina el cuento, le dices que se ponga la pijama, se lave los dientes y se acueste de inmediato.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Dar varias instrucciones al mismo tiempo puede dificultar la transición. Prepara lo necesario, anticipa el cambio y comienza por una acción concreta."
            },
            {
              "id": "b",
              "text": "Le dices que puede escuchar otro cuento si promete ponerse la pijama después, y repites esta negociación cuando vuelve a pedir otro.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Negociar repetidamente puede hacer menos predecible la rutina. Anticipa cuándo termina el cuento y acompaña el siguiente paso con calma."
            },
            {
              "id": "c",
              "text": "Dejas la pijama preparada y le avisas que, al terminar el cuento, van a ponérsela. Después le pides que meta un brazo en la manga, lo ayudas si lo necesita y reconoces su participación.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Preparaste la pijama, avisaste el cambio, pediste una acción concreta y ofreciste ayuda ajustada. También reconociste la participación de tu hijo."
            }
          ]
        }
      ],
      "reminder": "No siempre necesitas utilizar las cuatro acciones. Elige las que ayuden a tu hijo en cada situación."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Estas cuatro acciones te ayudarán a facilitar los cambios cotidianos:",
      "cards": [
        {
          "id": "prepara",
          "title": "Prepara",
          "desc": "Organiza lo necesario y quita lo que pueda dificultar el cambio.",
          "image": "/anticipate/card_prepara.png"
        },
        {
          "id": "avisa",
          "title": "Avisa",
          "desc": "Dile con anticipación qué va a pasar y cuándo ocurrirá.",
          "image": "/anticipate/card_avisa.png"
        },
        {
          "id": "ofrece_opciones",
          "title": "Ofrece opciones",
          "desc": "Dale dos alternativas posibles cuando pueda elegir.",
          "image": "/anticipate/card_ofrece_opciones.png"
        },
        {
          "id": "facilita",
          "title": "Facilita",
          "desc": "Muéstrale cómo empezar o ayúdalo si lo necesita.",
          "image": "/anticipate/card_facilita.png"
        }
      ],
      "reminder": "No siempre necesitas utilizar las cuatro acciones. Elige las que ayuden a tu hijo en cada situación."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Al guiar una transición, procura evitar estas situaciones:",
      "cards": [
        {
          "id": "aviso_tarde",
          "title": "Avisar demasiado tarde",
          "desc": "Mejor: avisa antes de que termine la actividad.",
          "image": "/anticipate/card_aviso_tarde.png"
        },
        {
          "id": "golpe",
          "title": "Cambiar de golpe",
          "desc": "Mejor: prepara lo necesario antes del cambio.",
          "image": "/anticipate/card_golpe.png"
        },
        {
          "id": "muchas_ordenes",
          "title": "Dar muchas órdenes juntas",
          "desc": "Mejor: comienza por un paso concreto.",
          "image": "/anticipate/card_muchas_ordenes.png"
        },
        {
          "id": "amenazar",
          "title": "Amenazar",
          "desc": "Mejor: anticipa lo que ocurrirá y acompaña con calma.",
          "image": "/anticipate/card_amenazar.png"
        }
      ],
      "reminder": "Evita los cambios repentinos. Prepara lo necesario, avisa con tiempo y ayuda a tu hijo a comenzar."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Anticipa un cambio cotidiano",
      "description": "Busca un momento del día en el que necesites ayudar a tu hijo a pasar de una actividad a otra. Prepara lo necesario, avísale con tiempo y ayúdalo a comenzar si lo necesita. Si es posible, usa una indicación clara y reconoce su participación.",
      "image": "/anticipate/illustration_mision.png",
      "habitKey": "anticipate_mision_cambio",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "No necesitas hacerlo perfecto. Elige una situación cotidiana y practica una o dos acciones que ayuden a tu hijo a prepararse para el cambio."
    }
  },
  {
    "id": "da_ejemplo",
    "number": 5,
    "title": "Da ejemplo",
    "subtitle": "Tu hijo también aprende mirando lo que haces.",
    "tagline": "Muestra un paso sencillo, invítalo a probarlo y reconoce su intento.",
    "emoji": "👀",
    "badge": "Habilidad 5 de 10",
    "color": "#00A896",
    "bgSoft": "bg-teal-50",
    "borderSoft": "border-teal-200",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Tu hijo también aprende mirando lo que haces. Cuando quieras enseñarle una conducta, muéstrale un paso sencillo, invítalo a probarlo y reconoce su intento. No necesita hacerlo perfecto para comenzar a aprender.",
    "introImage": "/da_ejemplo/illustration_intro.png",
    "learnings": [
      "Mostrar una acción concreta y visible en un paso sencillo.",
      "Invitar a intentar sin forzar ni exigir perfección.",
      "Reconocer el intento o esfuerzo de tu hijo de forma inmediata.",
      "Ajustar la demostración o simplificarla cuando sea necesario."
    ],
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Observa esta situación cotidiana. Una demostración breve puede convertir una orden en una acción fácil de comprender.",
      "image": "/da_ejemplo/illustration_mira.png",
      "dialogue": "Es hora de guardar los juguetes. Una niña mira los bloques en el piso y no empieza.\n\nAdulto: «Guarda los bloques. Ya te lo dije».\nNiña: Se queda mirando.\nAdulto: «¡Siempre tengo que repetírtelo!»",
      "didYouKnow": "El adulto indicó qué debía hacer, pero no mostró cómo empezar. Una demostración breve puede convertir la instrucción en una acción más fácil de comprender."
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "¿Qué podría hacer el cuidador para mostrarle cómo guardar los bloques?",
      "image": "/da_ejemplo/illustration_elige.png",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "Repetir «guarda los bloques» hasta que comience.",
          "thumb": "/da_ejemplo/thumb_opt_a.png",
          "isCorrect": false,
          "feedbackTitle": "Por ajustar",
          "feedback": "Repetir una orden no muestra cómo empezar. Puedes demostrar una acción sencilla y luego invitarla a intentarlo."
        },
        {
          "id": "b",
          "label": "B",
          "text": "Poner un bloque en la caja y decir: «Mira cómo guardo este. Ahora prueba con uno».",
          "thumb": "/da_ejemplo/thumb_opt_b.png",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "¡Muy bien! Mostraste una acción concreta y ofreciste una oportunidad para intentar. Recuerda reconocer el esfuerzo cuando ocurra."
        },
        {
          "id": "c",
          "label": "C",
          "text": "Recoger todos los bloques mientras la niña observa, para terminar rápido.",
          "thumb": "/da_ejemplo/thumb_opt_c.png",
          "isCorrect": false,
          "feedbackTitle": "Por ajustar",
          "feedback": "Hacer toda la tarea puede resolver el momento, pero deja poca oportunidad para que la niña participe. Muestra un paso y dale un turno para intentarlo."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "title": "Muestra, invita y reconoce",
      "subtitle": "Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender:",
      "panels": [
        {
          "id": 1,
          "title": "1. Muestra",
          "image": "/da_ejemplo/demo_panel_1.png",
          "text": "«Mira, pongo este bloque en la caja». Hazlo lentamente y con una sola acción visible."
        },
        {
          "id": 2,
          "title": "2. Invita",
          "image": "/da_ejemplo/demo_panel_2.png",
          "text": "«Ahora puedes poner este». Ofrece una oportunidad concreta sin forzar ni exigir perfección."
        },
        {
          "id": 3,
          "title": "3. Reconoce",
          "image": "/da_ejemplo/demo_panel_3.png",
          "text": "Si lo intenta: «¡Pusiste el bloque en la caja!». Si todavía no lo intenta, simplifica el modelo o retómalo en otro momento."
        }
      ],
      "coachMessage": "«Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender. No necesitas repetir una explicación larga»."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Practica cómo modelar una conducta observable paso a paso en cuatro situaciones cotidianas:",
      "activities": [
        {
          "id": "pedir_objeto",
          "name": "Pedir un objeto sin arrebatar",
          "tabIcon": "/da_ejemplo/tab_prisa.png",
          "image": "/da_ejemplo/practica_prisa.png",
          "sceneDescription": "Tu hijo de cuatro años quiere un lápiz que tienes en la mano y tira de él. Deseas mostrar cómo pedirlo.",
          "question": "¿Qué demostración le ayudaría a aprender a pedirlo?",
          "options": [
            {
              "id": "a",
              "label": "A",
              "text": "Decirle que está siendo maleducado y pedir que se disculpe.",
              "isCorrect": false,
              "feedback": "La corrección sola no demuestra qué conducta puede utilizar. Muéstrale una petición breve y alcanzable."
            },
            {
              "id": "b",
              "label": "B",
              "text": "Ofrecerle otro lápiz para que lo sostenga y, cuando lo tenga, mostrar cómo pedirlo: «¿Me prestas ese lápiz, por favor?». Si el niño decide prestarlo, agradecer; después invitarlo a pedir el lápiz que tienes, aceptando palabras o gestos comprensibles sin exigir una fórmula exacta.",
              "isCorrect": true,
              "feedback": "¡Bien! El niño tiene el segundo lápiz cuando el adulto muestra cómo pedirlo. Después se le ofrece la oportunidad de solicitar el que desea. Reconoce el intento de pedirlo, aunque use otras palabras o gestos."
            },
            {
              "id": "c",
              "label": "C",
              "text": "Entregarle el lápiz inmediatamente para que deje de tirar.",
              "isCorrect": false,
              "feedback": "Entregar el objeto puede resolver el momento, pero no modela la petición que quieres enseñar."
            }
          ]
        },
        {
          "id": "esperar_turno",
          "name": "Esperar un turno breve",
          "tabIcon": "/da_ejemplo/tab_pantallas.png",
          "image": "/da_ejemplo/practica_pantallas.png",
          "sceneDescription": "Durante un juego sencillo, tu hija de cinco años quiere lanzar siempre primero. Quieres mostrar cómo esperar un turno corto.",
          "question": "¿Qué harías para modelar la espera?",
          "options": [
            {
              "id": "a",
              "label": "A",
              "text": "Decir: «Ahora es tu turno. Mira cómo espero mientras terminas»; mostrar manos quietas durante unos segundos y luego invitar a hacer lo mismo.",
              "isCorrect": true,
              "feedback": "¡Correcto! El adulto espera mientras juega la niña y hace visible una acción de espera breve. Después puede invitarla a intentarlo durante su propio turno y reconocer el esfuerzo."
            },
            {
              "id": "b",
              "label": "B",
              "text": "Decirle: «Aprende a tener paciencia; los niños grandes esperan».",
              "isCorrect": false,
              "feedback": "La palabra «paciencia» es poco concreta. Muestra qué hacer durante una espera breve."
            },
            {
              "id": "c",
              "label": "C",
              "text": "Quitarle el juego hasta que acepte esperar sin protestar.",
              "isCorrect": false,
              "feedback": "Retirar el juego no sustituye mostrar una conducta de espera que pueda practicar."
            }
          ]
        },
        {
          "id": "corregir_error",
          "name": "Corregir un error sin desbordarse",
          "tabIcon": "/da_ejemplo/tab_derrame.png",
          "image": "/da_ejemplo/practica_derrame.png",
          "sceneDescription": "Armando una figura, al adulto se le cae una pieza y siente frustración. El niño observa lo que hace.",
          "question": "¿Qué respuesta permite modelar cómo manejar un pequeño error?",
          "options": [
            {
              "id": "a",
              "label": "A",
              "text": "Ocultar el error y continuar como si nada hubiera ocurrido.",
              "isCorrect": false,
              "feedback": "Es comprensible querer continuar, pero perderías la oportunidad de mostrar una respuesta tranquila y visible."
            },
            {
              "id": "b",
              "label": "B",
              "text": "Decir: «No puedo hacer nada bien», tirar la pieza y empezar de nuevo.",
              "isCorrect": false,
              "feedback": "Esa respuesta muestra frustración, pero no la alternativa que deseas enseñar. Puedes modelar una pausa y otro intento."
            },
            {
              "id": "c",
              "label": "C",
              "text": "Decir: «Se cayó; voy a intentarlo otra vez», recoger la pieza con calma y continuar.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Mostraste una manera observable de responder a un error sin exigir que el niño copie exactamente tu reacción."
            }
          ]
        },
        {
          "id": "lavarse_manos",
          "name": "Lavarse las manos antes de comer",
          "tabIcon": "/da_ejemplo/tab_disculpa.png",
          "image": "/da_ejemplo/practica_disculpa.png",
          "sceneDescription": "Un niño de tres años se acerca al lavabo, pero no sabe cómo empezar. El adulto quiere enseñarle el primer paso.",
          "question": "¿Qué ejemplo conviene ofrecer?",
          "options": [
            {
              "id": "a",
              "label": "A",
              "text": "Explicar de una vez todos los pasos con varios detalles y exigir que los recuerde.",
              "isCorrect": false,
              "feedback": "Para comenzar, una demostración larga puede ser difícil de seguir. Muestra un paso breve y claro."
            },
            {
              "id": "b",
              "label": "B",
              "text": "Abrir el agua, mojarse las manos diciendo «Mira, primero las mojo» e invitar al niño a intentarlo con supervisión.",
              "isCorrect": true,
              "feedback": "¡Bien! Mostraste el primer paso de manera visible y diste una oportunidad segura para probarlo."
            },
            {
              "id": "c",
              "label": "C",
              "text": "Lavarle las manos completamente sin darle ocasión de participar.",
              "isCorrect": false,
              "feedback": "En algunos momentos necesitará ayuda, pero si puede participar de forma segura conviene mostrar un paso y permitir que lo intente."
            }
          ]
        }
      ],
      "reminder": "«Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender. No necesitas repetir una explicación larga»."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Pautas para mostrar conductas cotidianas paso a paso:",
      "image": "/da_ejemplo/illustration_puedes_banner.png",
      "cards": [
        {
          "id": "muestra_accion",
          "title": "Muestra una acción",
          "desc": "«Mira, pongo este carro aquí». Elige un paso que el niño pueda ver y comprender.",
          "image": "/da_ejemplo/card_narra_calma.png"
        },
        {
          "id": "pocas_palabras",
          "title": "Usa pocas palabras",
          "desc": "«Primero me mojo las manos». Nombra la acción mientras la realizas.",
          "image": "/da_ejemplo/card_solucion_practica.png"
        },
        {
          "id": "dale_oportunidad",
          "title": "Dale una oportunidad",
          "desc": "«Ahora puedes probar». Espera un momento y permite un intento, aunque sea parcial.",
          "image": "/da_ejemplo/card_repara_error.png"
        },
        {
          "id": "reconoce_hizo",
          "title": "Reconoce lo que hizo",
          "desc": "«Intentaste ponerlo en la caja». Describe la conducta que observaste.",
          "image": "/da_ejemplo/card_coherencia.png"
        }
      ],
      "reminder": "«Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender. No necesitas repetir una explicación larga»."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Dificultades frecuentes al modelar una conducta:",
      "cards": [
        {
          "id": "solo_repetir_ordenes",
          "title": "Solo repetir órdenes",
          "desc": "Evita decir muchas veces lo mismo sin mostrar qué hacer. Puedes modelar un primer paso.",
          "image": "/da_ejemplo/card_exigir_sin_dar.png"
        },
        {
          "id": "hacer_todo_por_el",
          "title": "Hacer todo por él",
          "desc": "Evita sustituir su participación cuando puede intentar una parte de forma segura.",
          "image": "/da_ejemplo/card_hostilidad_pasiva.png"
        },
        {
          "id": "explicaciones_largas",
          "title": "Explicaciones demasiado largas",
          "desc": "Evita enseñar muchos pasos al mismo tiempo. Elige una acción concreta.",
          "image": "/da_ejemplo/card_ocultar_errores.png"
        },
        {
          "id": "exigir_imitacion_perfecta",
          "title": "Exigir imitación perfecta",
          "desc": "Evita corregir cada detalle o insistir si está sobrecargado. Reconoce el intento y ajusta la oportunidad.",
          "image": "/da_ejemplo/card_culpar_al_nino.png"
        }
      ],
      "reminder": "«Recuerda: mostrar cómo se hace no significa hacer toda la tarea por él ni exigir que lo haga perfecto al primer intento»."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Tu misión: muestra cómo se hace",
      "description": "Elige una situación cotidiana en la que quieras enseñar una conducta a tu hijo. Muéstrale un paso sencillo, invítalo a intentarlo y reconoce lo que haga. Puedes aprovechar lo que ya aprendiste: conectar y jugar, elogiar, hablar claro y anticipar. No tienes que usar todas las habilidades; aplica las que resulten útiles en ese momento.",
      "image": "/da_ejemplo/illustration_mision.png",
      "habitKey": "da_ejemplo_muestra_como_se_hace",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "«Un ejemplo breve, una oportunidad y un reconocimiento específico pueden ayudar a aprender»."
    },
    "listo": {
      "tag": "8. ¡Listo!",
      "title": "¡Listo!",
      "description": "Tu misión quedó en Mi plan. Cuando llegue el momento, muestra una acción sencilla, ofrece una oportunidad y reconoce el intento. Si hoy no puedes practicar, podrás reprogramarla sin perder tu avance.",
      "image": "/da_ejemplo/illustration_listo.png"
    }
  },
  {
    "id": "motiva",
    "number": 6,
    "title": "Motiva",
    "subtitle": "¡Los pequeños pasos también son grandes logros!",
    "tagline": "Enseña nuevas conductas mediante pequeños pasos y experiencias positivas.",
    "emoji": "⭐",
    "badge": "Habilidad 6 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Tu hijo está aprendiendo muchas cosas y no siempre puede hacerlas solo desde el principio. Cuando lo ayudas a comenzar con pequeños pasos y reconoces sus avances, le das oportunidades para aprender y hacer cada vez más por sí mismo.",
    "introImage": "/motiva/illustration_intro.png",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "¿Te ha pasado?",
      "scene": "La mamá pide recoger muchos juguetes a la vez. El niño se queda quieto ante la cantidad; expresar frustración leve sin culpabilizar.",
      "dialogue": "«¡Guarda todos los juguetes ya!»",
      "didYouKnow": "A veces esperamos que nuestros hijos hagan una tarea completa, aunque todavía estén aprendiendo. Si comenzamos con algo que pueden lograr y reconocemos cada avance, les ayudamos a aprender poco a poco.",
      "image": "/motiva/illustration_mira.png"
    },
    "elige": {
      "tag": "2. Elige",
      "image": "/motiva/illustration_elige.png",
      "prompt": "Tu hijo todavía está aprendiendo a guardar sus juguetes. ¿Qué harías para ayudarlo a comenzar?",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "Guarda todos los juguetes tú solo.",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Pedir toda la tarea desde el comienzo puede ser demasiado difícil. Empieza con un paso que sí pueda lograr."
        },
        {
          "id": "b",
          "label": "B",
          "text": "Empecemos guardando estos dos bloques. Yo te ayudo.",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "Elegiste un primer paso posible y ofreciste ayuda para comenzar."
        },
        {
          "id": "c",
          "label": "C",
          "text": "Cuando aprendas a recoger todo, te felicito.",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "No necesitas esperar a que termine toda la tarea. Reconoce los pequeños avances mientras aprende."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Observa cómo proponer un paso alcanzable y avanzar poco a poco:",
      "panels": [
        {
          "id": 1,
          "step": "1",
          "title": "Escena 1. Comienza y reconoce",
          "image": "/motiva/demo_panel_1.png",
          "text": "Mamá acerca la caja y señala dos bloques: «Empecemos con estos dos. Te acompaño». Cuando el niño los guarda: «¡Muy bien! Guardaste los dos bloques»."
        },
        {
          "id": 2,
          "step": "2",
          "title": "Escena 2. Avanza poco a poco",
          "image": "/motiva/demo_panel_2.png",
          "text": "Después de varias oportunidades en que el niño guarda dos bloques con facilidad: «¡Ya sabes guardar dos! Hoy intentemos guardar tres»."
        }
      ],
      "coachTip": "Empieza con un paso que tu hijo pueda lograr. Reconoce sus avances y, cuando lo consiga varias veces, aumenta un poco el reto."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Ejercita cómo enseñar una nueva conducta en cuatro situaciones:",
      "activities": [
        {
          "id": "vestirse",
          "name": "Subir el cierre",
          "icon": "/motiva/tab_vestirse.png",
          "image": "/motiva/practica_vestirse.png",
          "sceneDescription": "Ya logra subir un poco el cierre de su chaqueta varias veces.",
          "question": "¿Qué harías para ayudarlo a avanzar?",
          "options": [
            {
              "id": "a",
              "text": "Ahora sube todo el cierre tú solo.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Le estás pidiendo un salto muy grande. Aumenta un poco la dificultad a partir de lo que ya logra."
            },
            {
              "id": "b",
              "text": "Ya logras subirlo hasta aquí. Hoy intenta subirlo un poquito más; yo sujeto la base.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Esperaste a que lograra el paso varias veces y propusiste una aproximación un poco más difícil, manteniendo la ayuda necesaria."
            },
            {
              "id": "c",
              "text": "Sigue subiéndolo solo hasta el mismo lugar, aunque ya lo hagas con facilidad.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Cuando ese paso ya se logra de forma consistente, puedes proponer un avance pequeño y posible."
            }
          ]
        },
        {
          "id": "zapatos",
          "name": "Ponerse los zapatos",
          "icon": "/motiva/tab_zapatos.png",
          "image": "/motiva/practica_zapatos.png",
          "sceneDescription": "Antes de salir, el niño ya introduce el pie en el zapato, pero necesita que la mamá sostenga la abertura para terminar de acomodarlo.",
          "question": "¿Cómo podrías acompañarlo para que practique la parte que ya puede hacer?",
          "options": [
            {
              "id": "a",
              "text": "Déjame, yo te pongo el zapato completo.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Si haces toda la tarea, reduces la oportunidad de que practique el paso que ya puede realizar."
            },
            {
              "id": "b",
              "text": "Mete el pie como ya sabes; yo sostengo el zapato para ayudarte.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Dejaste que realizara la parte aprendida y ofreciste la ayuda necesaria para continuar."
            },
            {
              "id": "c",
              "text": "Hazlo todo solo; ya no necesitas ayuda.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Retirar la ayuda antes de tiempo puede dificultar el aprendizaje. Ajústala a lo que todavía necesita."
            }
          ]
        },
        {
          "id": "manos",
          "name": "Lavarse las manos",
          "icon": "/motiva/tab_manos.png",
          "image": "/motiva/practica_manos.png",
          "sceneDescription": "El niño ya sabe abrir el grifo y mojarse las manos con supervisión. Ahora está aprendiendo a ponerse jabón y frotarlas.",
          "question": "¿Qué harías para enseñarle el siguiente paso?",
          "options": [
            {
              "id": "a",
              "text": "Ya sabes mojarte las manos; ahora haz todo lo demás tú solo.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Le estás pidiendo varios pasos nuevos juntos. Enséñale el siguiente de manera clara y dale oportunidad de practicar."
            },
            {
              "id": "b",
              "text": "Yo te lavo las manos para terminar rápido.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Hacerlo por él resuelve la tarea, pero reduce sus oportunidades de aprender la secuencia."
            },
            {
              "id": "c",
              "text": "Ahora ponemos jabón. Mira cómo froto mis manos y luego inténtalo tú.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Mostraste el siguiente paso y le diste la oportunidad de practicarlo antes de avanzar en la secuencia."
            }
          ]
        },
        {
          "id": "mesa",
          "name": "Poner la mesa",
          "icon": "/motiva/tab_mesa.png",
          "image": "/motiva/practica_mesa.png",
          "sceneDescription": "La mamá le pidió al niño poner dos servilletas sobre la mesa. El niño lleva una y la deja en su lugar.",
          "question": "¿Cómo responderías a ese primer logro?",
          "options": [
            {
              "id": "a",
              "text": "Te falta otra servilleta. Todavía no has terminado.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Señalaste lo que falta sin reconocer la acción que ya consiguió. Refuerza el avance concreto."
            },
            {
              "id": "b",
              "text": "¡Muy bien! Pusiste una servilleta en la mesa. Ahora vamos con la otra.",
              "isCorrect": true,
              "feedback": "¡Muy bien! Reconociste de inmediato la acción lograda y luego propusiste continuar con el siguiente paso."
            },
            {
              "id": "c",
              "text": "Te felicito cuando pongas toda la mesa.",
              "isCorrect": false,
              "feedback": "Probemos otra forma. No necesitas esperar al resultado completo. Reconoce también las aproximaciones que van acercándolo a la meta."
            }
          ]
        }
      ],
      "reminder": "Empieza con un paso que tu hijo pueda lograr. Reconoce sus avances y, cuando lo consiga varias veces, aumenta un poco el reto."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Estas cuatro acciones te ayudarán a motivar el aprendizaje de tu hijo:",
      "cards": [
        {
          "id": "empieza_pequeno",
          "title": "Empieza pequeño",
          "desc": "Elige un primer paso que tu hijo pueda lograr.",
          "image": "/motiva/card_empieza_pequeno.png"
        },
        {
          "id": "acompana",
          "title": "Acompaña",
          "desc": "Muestra cómo hacerlo y ayúdalo solo en lo que necesita.",
          "image": "/motiva/card_acompana.png"
        },
        {
          "id": "reconoce_avance",
          "title": "Reconoce el avance",
          "desc": "Reconoce enseguida lo que consiguió, aunque todavía no termine toda la tarea.",
          "image": "/motiva/card_reconoce_avance.png"
        },
        {
          "id": "avanza_poco",
          "title": "Avanza poco a poco",
          "desc": "Cuando logre ese paso varias veces, propón uno un poco más difícil.",
          "image": "/motiva/card_avanza_poco.png"
        }
      ],
      "reminder": "Si todavía no lo consigue, haz el paso más sencillo o muéstrale cómo empezar. Dale otra oportunidad de intentarlo."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Al motivar una nueva conducta, procura evitar estas situaciones:",
      "cards": [
        {
          "id": "exigir_todo",
          "title": "Exigir todo",
          "desc": "Pedir la tarea completa cuando apenas está aprendiendo.",
          "image": "/motiva/card_exigir_todo.png"
        },
        {
          "id": "avanzar_rapido",
          "title": "Avanzar demasiado rápido",
          "desc": "Aumentar la dificultad antes de que domine el paso anterior.",
          "image": "/motiva/card_avanzar_rapido.png"
        },
        {
          "id": "esperar_perfeccion",
          "title": "Esperar perfección",
          "desc": "Reconocer solo cuando hace toda la actividad sin errores.",
          "image": "/motiva/card_esperar_perfeccion.png"
        },
        {
          "id": "hacerlo_siempre",
          "title": "Hacerlo siempre por él",
          "desc": "Quitarle la oportunidad de intentar un paso posible.",
          "image": "/motiva/card_hacerlo_siempre.png"
        }
      ],
      "reminder": "Si un paso todavía le cuesta, ajusta la ayuda o la dificultad. Dale oportunidades para practicar antes de aumentar el reto."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Un pequeño paso, integrando lo aprendido.",
      "description": "Elige una conducta que tu hijo está aprendiendo y, en UNA situación cotidiana, proponle un paso que pueda intentar. Recupera las herramientas que necesites: comparte una interacción positiva si es pertinente, prepara el ambiente, da una instrucción concreta y muestra cómo empezar solo si hace falta. Ofrécele ayuda ajustada, permite que lo intente y reconoce de inmediato cualquier avance observado. No tienes que utilizar todas las habilidades anteriores ni completar toda la tarea.",
      "image": "/motiva/illustration_mision.png",
      "habitKey": "motiva_mision_pequeno_paso",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "Busca un momento tranquilo para compartir con tu hijo. Si la situación permite jugar, sigue su iniciativa. Cuando consiga ese paso varias veces, podrás proponerle uno un poco más difícil."
    }
  },
  {
    "id": "practiquen_juntos",
    "number": 7,
    "title": "Practiquemos juntos",
    "subtitle": "Apoyo contingente y práctica compartida",
    "tagline": "¡Con tu ayuda, cada vez puede hacer más por sí mismo!",
    "emoji": "🤝",
    "badge": "Habilidad 7 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "limits",
    "isPremier": true,
    "whyImportant": "Cuando tu hijo aprende algo nuevo, a veces necesita que le muestres cómo hacerlo o que lo acompañes mientras practica. Si le das la ayuda necesaria y la reduces poco a poco, le das oportunidades para hacerlo cada vez más por sí mismo.",
    "introImage": "/practiquen_juntos/illustration_intro.png",
    "learnings": [
      "Mostrarle cómo hacerlo cuando lo necesite.",
      "Darle tiempo y oportunidad de intentarlo.",
      "Ayudarlo solo en lo que todavía le cuesta.",
      "Reducir poco a poco la ayuda cuando pueda avanzar."
    ],
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Mira qué pasa cuando ayudamos tanto que el niño no alcanza a intentarlo.",
      "dialogue": "«Mira qué pasa cuando ayudamos tanto que el niño no alcanza a intentarlo».",
      "didYouKnow": "A veces, por ayudar o terminar rápido, hacemos una tarea que nuestro hijo podría empezar a practicar. Cuando le damos tiempo y lo acompañamos solo en lo necesario, tiene más oportunidades de aprender.",
      "image": "/practiquen_juntos/illustration_mira.png"
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "Tu hijo quiere doblar un pañito, pero todavía no sabe cómo empezar. ¿Qué harías?",
      "image": "/practiquen_juntos/illustration_elige.png",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "«Déjame, yo lo doblo para terminar rápido».",
          "isCorrect": false,
          "feedbackTitle": "Probemos otra forma",
          "feedback": "Probemos otra forma. Si lo haces por él, pierde la oportunidad de intentarlo. Muéstrale un movimiento y deja que participe."
        },
        {
          "id": "b",
          "label": "B",
          "text": "«Mira cómo uno estas dos puntas. Ahora inténtalo tú; te ayudo si lo necesitas».",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "¡Muy bien! Mostraste un paso sencillo, le diste oportunidad de intentarlo y ofreciste ayuda solo si la necesita."
        },
        {
          "id": "c",
          "label": "C",
          "text": "«Dóblalo tú solo; ya estás grande para hacerlo».",
          "isCorrect": false,
          "feedbackTitle": "Probemos otra forma",
          "feedback": "Probemos otra forma. Si aún no sabe cómo empezar, exigir que lo haga solo puede ser demasiado. Demuéstrale el primer movimiento y acompáñalo."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "title": "Mira cómo se aprende practicando juntos",
      "subtitle": "Observa cómo modelar un paso y retirar el apoyo gradualmente.",
      "panels": [
        {
          "id": 1,
          "title": "Mostrar y dejar intentar",
          "image": "/practiquen_juntos/demo_panel_1.png",
          "text": "Mamá dobla una punta del pañito: «Mira, junto estas dos puntas». Después se lo entrega: «Ahora inténtalo tú». El niño participa; la madre observa."
        },
        {
          "id": 2,
          "title": "Ayuda que se retira",
          "image": "/practiquen_juntos/demo_panel_2.png",
          "text": "Al comienzo mamá sostiene una punta mientras el niño dobla la otra. Tras varios intentos, deja de sostenerla y espera. Si el niño necesita ayuda, vuelve a ofrecer una pista sencilla."
        }
      ],
      "coachMessage": "«Muéstrale cómo empezar si lo necesita. Dale tiempo para intentar, ayúdalo solo en lo necesario y reduce poco a poco esa ayuda»."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Selecciona una situación para practicar cómo acompañar el aprendizaje:",
      "activities": [
        {
          "id": "lonchera",
          "name": "Abrir una lonchera",
          "tabIcon": "/practiquen_juntos/tab_lonchera.png",
          "image": "/practiquen_juntos/practica_lonchera.png",
          "sceneDescription": "El niño tiene una lonchera con broche sencillo que aún no sabe abrir. Quiere intentarlo y se queda mirando el cierre.",
          "question": "¿Cómo lo ayudarías a aprender a abrirla?",
          "options": [
            {
              "id": "a",
              "text": "«Yo la abro por ti para que puedas comer».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Abrirla por él resuelve el momento, pero no le permite practicar. Muéstrale cómo se mueve el broche."
            },
            {
              "id": "b",
              "text": "«Mira: presiono aquí y levanto la tapa. Ahora intenta tú; estoy cerca si necesitas ayuda».",
              "isCorrect": true,
              "feedback": "¡Muy bien! Mostraste el movimiento y le diste oportunidad de practicarlo."
            },
            {
              "id": "c",
              "text": "«Inténtalo hasta que puedas, sin que te ayude».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Si aún no comprende el movimiento, una demostración breve puede facilitar el primer intento."
            }
          ]
        },
        {
          "id": "rompecabezas",
          "name": "Armar un rompecabezas",
          "tabIcon": "/practiquen_juntos/tab_rompecabezas.png",
          "image": "/practiquen_juntos/practica_rompecabezas.png",
          "sceneDescription": "El niño busca dónde encaja una pieza grande; ya la está girando y probando posiciones. La madre quiere ayudar.",
          "question": "¿Qué harías mientras busca dónde poner la pieza?",
          "options": [
            {
              "id": "a",
              "text": "«Tómate un momento para probar. Si necesitas ayuda, miramos juntos la forma».",
              "isCorrect": true,
              "feedback": "¡Muy bien! Respetaste su intento y ofreciste una pista solo si la necesita."
            },
            {
              "id": "b",
              "text": "«Dame la pieza, yo sé dónde va».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Si colocas tú la pieza, reduces su oportunidad de ensayar. Espera y observa antes de intervenir."
            },
            {
              "id": "c",
              "text": "«No, así no; ponla aquí».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Corregir inmediatamente puede interrumpir la exploración. Permite que pruebe y da una pista cuando haga falta."
            }
          ]
        },
        {
          "id": "planta",
          "name": "Regar una planta",
          "tabIcon": "/practiquen_juntos/tab_planta.png",
          "image": "/practiquen_juntos/practica_planta.png",
          "sceneDescription": "El niño puede sostener una jarrita liviana pero se le dificulta dirigir el agua hacia la tierra. El adulto supervisa una cantidad pequeña de agua.",
          "question": "¿Qué ayuda sería más adecuada?",
          "options": [
            {
              "id": "a",
              "text": "«Yo riego la planta porque tú derramas».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Hacerlo por él elimina la oportunidad de practicar. Prueba una ayuda que le permita participar."
            },
            {
              "id": "b",
              "text": "«Hazlo completamente solo, aunque se derrame todo».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Retirar toda la ayuda antes de tiempo puede dificultar el aprendizaje. Ofrece el apoyo necesario y redúcelo poco a poco."
            },
            {
              "id": "c",
              "text": "«Sostén la jarrita; yo te ayudo a dirigirla hacia la tierra y luego lo intentas con menos ayuda».",
              "isCorrect": true,
              "feedback": "¡Muy bien! Ajustaste el apoyo al movimiento que necesita y planeaste reducirlo progresivamente."
            }
          ]
        },
        {
          "id": "libro",
          "name": "Guardar un libro",
          "tabIcon": "/practiquen_juntos/tab_libro.png",
          "image": "/practiquen_juntos/practica_libro.png",
          "sceneDescription": "El niño ha guardado un libro varias veces cuando mamá señala el estante. Ahora puede reconocer dónde va y tiene el libro en las manos.",
          "question": "¿Qué harías para favorecer que lo haga con menos ayuda?",
          "options": [
            {
              "id": "a",
              "text": "«Señalo el estante y le indico cada movimiento, como siempre».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Si ya sabe dónde va, puedes esperar antes de repetir la misma ayuda y observar si lo hace por sí mismo."
            },
            {
              "id": "b",
              "text": "«Espero unos segundos para que lo guarde solo; si lo necesita, vuelvo a señalar el lugar».",
              "isCorrect": true,
              "feedback": "¡Muy bien! Le diste oportunidad de responder con menos ayuda, sin retirarla de forma rígida."
            },
            {
              "id": "c",
              "text": "«Como ya lo hizo otras veces, no lo ayudaré aunque me lo pida».",
              "isCorrect": false,
              "feedback": "Probemos otra forma. Reducir la ayuda no significa negarla. Si vuelve a necesitar una pista, puedes ofrecérsela."
            }
          ]
        }
      ],
      "reminder": "No necesitas demostrar o ayudar siempre. Observa primero qué puede intentar tu hijo."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Estrategias clave para acompañar y retirar la ayuda:",
      "cards": [
        {
          "id": "muestra_falta",
          "title": "Muestra cuando haga falta",
          "desc": "«Enséñale un movimiento sencillo si todavía no sabe cómo comenzar».",
          "image": "/practiquen_juntos/card_muestra_falta.png"
        },
        {
          "id": "dale_tiempo",
          "title": "Dale tiempo",
          "desc": "«Espera y deja que lo intente antes de intervenir».",
          "image": "/practiquen_juntos/card_dale_tiempo.png"
        },
        {
          "id": "ajusta_ayuda",
          "title": "Ajusta la ayuda",
          "desc": "«Ayúdalo solo en la parte que todavía le cuesta».",
          "image": "/practiquen_juntos/card_ajusta_ayuda.png"
        },
        {
          "id": "retira_poco_a_poco",
          "title": "Retira poco a poco",
          "desc": "«Cuando avance, prueba darle menos ayuda; ofrécela de nuevo si la necesita».",
          "image": "/practiquen_juntos/card_retira_poco_a_poco.png"
        }
      ],
      "reminder": "«No necesitas demostrar o ayudar siempre. Observa primero qué puede intentar tu hijo»."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Errores comunes al acompañar el aprendizaje:",
      "cards": [
        {
          "id": "hacerlo_por_el",
          "title": "Hacerlo por él",
          "desc": "«Terminar una tarea que tu hijo podría intentar».",
          "image": "/practiquen_juntos/card_hacerlo_por_el.png"
        },
        {
          "id": "demasiado_pronto",
          "title": "Ayudar demasiado pronto",
          "desc": "«Intervenir antes de darle tiempo para probar».",
          "image": "/practiquen_juntos/card_demasiado_pronto.png"
        },
        {
          "id": "quitar_toda_ayuda",
          "title": "Quitar toda la ayuda",
          "desc": "«Exigir que lo haga solo cuando todavía necesita apoyo».",
          "image": "/practiquen_juntos/card_quitar_toda_ayuda.png"
        },
        {
          "id": "mantener_misma_ayuda",
          "title": "Mantener la misma ayuda",
          "desc": "«Seguir guiándolo igual cuando ya puede hacerlo con menos apoyo».",
          "image": "/practiquen_juntos/card_mantener_misma_ayuda.png"
        }
      ],
      "reminder": "«La ayuda sirve para que participe: ajústala, dale tiempo y disminúyela cuando pueda»."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Intentémoslo juntos",
      "description": "Elige una acción sencilla que tu hijo esté aprendiendo. Prepara lo necesario y, cuando corresponda, avísale lo que harán. Acércate, pide una acción concreta y déjalo intentar. Si necesita una demostración, muéstrale un paso; si necesita ayuda, ofrécele solo la necesaria. Reconoce sus intentos y avances y, cuando pueda responder con mayor independencia, reduce una ayuda. Si la actividad incluye juego, comparte el momento y sigue su iniciativa.",
      "image": "/practiquen_juntos/illustration_mision.png",
      "banner": "/practiquen_juntos/banner_mision.png",
      "habitKey": "practiquen_juntos_intentemoslo",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "«Es una sola práctica. Si la actividad permite jugar, comparte ese momento y sigue su iniciativa. No necesitas usar todas las estrategias cada vez»."
    },
    "listo": {
      "title": "¡Listo! Tu práctica quedó guardada en Mi plan",
      "description": "Cuando la realices, vuelve para contarnos cómo te fue.",
      "image": "/practiquen_juntos/illustration_listo.png"
    }
  },
  {
    "id": "ensena_que_hacer",
    "number": 8,
    "title": "Enseña qué hacer",
    "subtitle": "Enséñale una alternativa sencilla",
    "tagline": "Enseña y refuerza una conducta alternativa positiva y funcional.",
    "emoji": "🔄",
    "badge": "Habilidad 8 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "communication",
    "isPremier": true,
    "whyImportant": "Cuando tu hijo hace algo que no es adecuado, necesita aprender qué puede hacer en su lugar. Si le enseñas una alternativa sencilla, le das oportunidades para practicarla y reconoces cuando la utiliza, le ayudas a desarrollar nuevas formas de actuar.",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Observa esta situación cotidiana. Fíjate en por qué las órdenes en negativo producen el efecto contrario.",
      "dialogue": "“¡NO CORRAS! ¡NO TOQUES ESO! ¡NO GRITES EN LA CASA!”",
      "didYouKnow": "Cuando reemplazas una orden negativa por una conducta alternativa positiva, la tasa de cooperación infantil aumenta más de un 70% a la primera indicación."
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "Tu hijo está tirando bloques de madera por los aires. ¿Qué indicación enseña la conducta alternativa?",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "“¡Deja de tirar todo al piso ahora mismo!”",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Le recuerda el acto negativo sin darle un cauce constructivo a su energía motriz."
        },
        {
          "id": "b",
          "label": "B",
          "text": "“Los bloques ruedan por la alfombra o los guardamos en la caja, por favor.”",
          "isCorrect": true,
          "feedbackTitle": "¡Exacto!",
          "feedback": "¡Brillante! Le dices exactamente cómo sí se usa el objeto y cuál es la alternativa segura."
        },
        {
          "id": "c",
          "label": "C",
          "text": "“Si vuelves a tirar eso te quito todos los juguetes.”",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Es una amenaza reactiva que no le enseña la conducta adecuada."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Escucha dos ejemplos reales de cómo transformar un \"NO\" en una indicación motora positiva.",
      "panels": [
        {
          "id": 1,
          "text": "“En la casa usamos pies que caminan despacio a mi lado.”"
        },
        {
          "id": 2,
          "text": "“Háblame con voz suave y bajita para poder entender lo que necesitas.”"
        }
      ],
      "coachMessage": "Convierte cada prohibición en una acción física que sus manos o pies sí puedan realizar de inmediato."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Selecciona una situación típica para transformar una prohibición en una conducta incompatible positiva:",
      "activities": [
        {
          "id": "correr",
          "name": "Correr en pasillo",
          "icon": "🏃",
          "sceneDescription": "Tu hijo corre a toda velocidad en un piso resbaloso.",
          "question": "¿Cuál es la alternativa positiva?",
          "options": [
            {
              "id": "a",
              "text": "“Camina despacito y toma mi mano para cruzar este pasillo.”",
              "isCorrect": true,
              "feedback": "¡Exacto! Sustituyes el correr por caminar y tomar la mano con seguridad."
            },
            {
              "id": "b",
              "text": "“¡Que no corras te dije!”",
              "isCorrect": false,
              "feedback": "El niño solo escucha \"corras\" y sigue acelerando."
            },
            {
              "id": "c",
              "text": "Hacerle una zancadilla para detenerlo.",
              "isCorrect": false,
              "feedback": "Peligroso e inadecuado para la confianza."
            }
          ]
        },
        {
          "id": "gritar",
          "name": "Gritos en el auto",
          "icon": "🚗",
          "sceneDescription": "Grita fuertemente en el asiento trasero.",
          "question": "¿Cómo redirigir su voz?",
          "options": [
            {
              "id": "a",
              "text": "“Dímelo en un susurro como si fuera un secreto para que pueda escucharte mientras manejo.”",
              "isCorrect": true,
              "feedback": "¡Brillante! El susurro es una conducta incompatible con el grito y le divierte."
            },
            {
              "id": "b",
              "text": "“¡Cállate ya que me vas a hacer chocar!”",
              "isCorrect": false,
              "feedback": "Aumenta los decibeles de tensión en el vehículo."
            },
            {
              "id": "c",
              "text": "Subir la música al máximo para tapar su voz.",
              "isCorrect": false,
              "feedback": "Sobrecarga sensorial que empeora la desregulación infantil."
            }
          ]
        },
        {
          "id": "tirar",
          "name": "Tirar objetos",
          "icon": "🧱",
          "sceneDescription": "Lanza cojines o juguetes pesados hacia las personas.",
          "question": "¿Qué conducta alternativa le ofreces?",
          "options": [
            {
              "id": "a",
              "text": "“Si quieres lanzar, lanza esta pelota blanda adentro de la cesta de ropa.”",
              "isCorrect": true,
              "feedback": "¡Excelente! Canalizas la necesidad motora de lanzar hacia un objetivo seguro."
            },
            {
              "id": "b",
              "text": "“¡Deja de ser tan agresivo!”",
              "isCorrect": false,
              "feedback": "Etiqueta al niño en vez de orientar su energía."
            },
            {
              "id": "c",
              "text": "Quitarle todo y encerrarlo en su cuarto.",
              "isCorrect": false,
              "feedback": "Aislamiento punitivo que no enseña uso seguro de objetos."
            }
          ]
        },
        {
          "id": "hablar",
          "name": "Interrumpir",
          "icon": "🗣️",
          "sceneDescription": "Jala de tu ropa mientras estás conversando con otra persona.",
          "question": "¿Cómo enseñarle a pedir la palabra con respeto?",
          "options": [
            {
              "id": "a",
              "text": "“Pon tu mano en mi hombro para saber que quieres hablar y en cuanto termine la frase te atiendo.”",
              "isCorrect": true,
              "feedback": "¡Fantástico! Crea un código corporal de espera respetuoso y eficaz."
            },
            {
              "id": "b",
              "text": "“¡No interrumpas a los grandes!”",
              "isCorrect": false,
              "feedback": "Le hace sentir invisible y aumentará los tirones."
            },
            {
              "id": "c",
              "text": "Ignorarlo por completo hasta que se canse.",
              "isCorrect": false,
              "feedback": "El niño escalará al llanto o al grito para ser notado."
            }
          ]
        }
      ],
      "reminder": "Dile a tu hijo qué hacer con su cuerpo y sus manos, en vez de repetirle lo que debe evitar."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Pautas para transformar el lenguaje de prohibición en indicaciones de acción:",
      "cards": [
        {
          "id": "sustituye_no",
          "title": "Sustituye el \"No\"",
          "desc": "Cambia \"no corras\" por \"camina despacio a mi lado\"."
        },
        {
          "id": "nombra_cuerpo",
          "title": "Nombra el cuerpo",
          "desc": "Indica qué hacer con las manos, los pies o la voz."
        },
        {
          "id": "salida_segura",
          "title": "Canal seguro",
          "desc": "Da una opción compatible con la energía que está sintiendo."
        },
        {
          "id": "reconoce_cambio",
          "title": "Elogia el cambio",
          "desc": "Apenas adopte la conducta positiva, reconóceselo con una sonrisa."
        }
      ],
      "reminder": "Guiar es mostrar el camino que sí se debe pisar, no solo poner carteles de prohibido pasar."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Costumbres que bloquean la conducta alternativa:",
      "cards": [
        {
          "id": "bombardeo_no",
          "title": "Bombardeo de \"No\"",
          "desc": "Evita pasar el día diciendo no toques, no saltes, no grites."
        },
        {
          "id": "asumir_sabe",
          "title": "Asumir que ya sabe",
          "desc": "No des por sentado que el niño sabe cómo actuar en vez de."
        },
        {
          "id": "discursos_largos",
          "title": "Discursos abstractos",
          "desc": "Decir \"sé educado\" no le dice a sus músculos qué hacer."
        },
        {
          "id": "prohibir_sin_canal",
          "title": "Prohibir sin opción",
          "desc": "No bloquees una conducta sin ofrecer un juego o salida segura."
        }
      ],
      "reminder": "Un niño ocupado en una conducta positiva no tiene tiempo de incurrir en la negativa."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Enséñale otra forma",
      "description": "Piensa en una situación en la que a tu hijo le cuesta actuar de manera adecuada. Elige qué podría hacer en su lugar y enséñaselo en un momento tranquilo. Muéstrale cómo hacerlo si lo necesita, dale oportunidad de practicar y reconoce sus intentos.",
      "habitKey": "ensena_que_hacer_otra_forma",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "Di el verbo de acción, ponte a su altura y reconoce su cooperación apenas empiece."
    }
  },
  {
    "id": "pon_limites",
    "number": 9,
    "title": "Pon límites",
    "subtitle": "Una regla clara también puede expresarse con respeto.",
    "tagline": "Una regla clara también puede expresarse con respeto.",
    "emoji": "🛑",
    "badge": "Habilidad 9 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "limits",
    "isPremier": true,
    "whyImportant": "Los límites ayudan a tu hijo a saber qué puede hacer y qué no. Cuando se los dices con calma, le enseñas otra forma de actuar y mantienes lo acordado, le das seguridad para aprender. Puede molestarse o llorar, y aun así puedes sostener el límite con respeto.",
    "introImage": "/pon_limites/illustration_intro.png",
    "learnings": [
      "Decir un límite claro y posible de cumplir.",
      "Mantenerlo sin gritar, amenazar ni ceder solo para detener la protesta.",
      "Detener conductas que pueden lastimar y enseñar una alternativa.",
      "Reconocer los intentos de cumplirlo."
    ],
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Mira qué pasa cuando cambiamos la regla para detener una protesta.",
      "dialogue": "La mamá avisa que se terminó el tiempo de pantalla. El niño protesta: «¡Cinco minutos más!». Ella responde: «Bueno, pero solo si dejas de llorar». El niño insiste y sigue mirando la pantalla.",
      "didYouKnow": "Si cambiamos la regla para terminar una protesta, el niño puede aprender que insistir consigue más tiempo. Podemos acompañar su enojo sin cambiar un límite que era claro y adecuado.",
      "image": "/pon_limites/illustration_mira.png"
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "Acordaron apagar la pantalla cuando sonara la alarma. Suena; tu hijo pide cinco minutos más y se queja. ¿Qué harías?",
      "image": "/pon_limites/illustration_elige.png",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "«Está bien, cinco minutos más, pero deja de insistir».",
          "isCorrect": false,
          "feedbackTitle": "Probemos otra forma",
          "feedback": "Parece una solución rápida, pero cambiar el acuerdo después de la insistencia puede enseñar que protestar prolonga el tiempo. Acompaña la molestia sin cambiar el límite."
        },
        {
          "id": "b",
          "label": "B",
          "text": "«Se terminó el tiempo. Apagamos ahora. Sé que querías seguir; puedes elegir si guardas la tableta tú o la guardo yo».",
          "isCorrect": true,
          "feedbackTitle": "¡Muy bien!",
          "feedback": "¡Bien! Dijiste qué ocurre, mantuviste el acuerdo y ofreciste una elección posible dentro del límite. Puedes reconocer cuando empiece a guardar."
        },
        {
          "id": "c",
          "label": "C",
          "text": "«¡Ya dije que no! Si vuelves a pedirlo, nunca más usarás la tableta».",
          "isCorrect": false,
          "feedbackTitle": "Probemos otra forma",
          "feedback": "La amenaza desproporcionada puede aumentar el conflicto y no enseña qué hacer ahora. Usa una frase concreta, aplica el cierre acordado y ofrece una alternativa alcanzable."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "title": "Mira cómo poner límites con calma y respeto",
      "subtitle": "Observa cómo expresar el límite con pocas palabras, mantenerlo y acompañar la emoción.",
      "panels": [
        {
          "id": 1,
          "title": "Expresar el límite con claridad",
          "image": "/pon_limites/demo_panel_1.png",
          "text": "La alarma suena. La madre se acerca, se pone a su altura y dice: «Se terminó el tiempo de pantalla. Ahora la apagamos». El niño protesta: «¡Pero yo quiero más!»."
        },
        {
          "id": 2,
          "title": "Sostener el límite y acompañar",
          "image": "/pon_limites/demo_panel_2.png",
          "text": "La madre responde: «Veo que te molesta terminar. Hoy no vamos a usar más la tableta. Puedes guardarla tú o la guardo yo». Si el niño necesita ayuda, ella realiza el cierre sin discutir ni retirar su apoyo emocional. Cuando el niño colabora, dice: «Gracias por entregarla cuando terminamos»."
        }
      ],
      "coachMessage": "«El límite se expresa con pocas palabras, se mantiene y se acompaña. Primero cuida la seguridad; después enseña y reconoce una respuesta adecuada»."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Selecciona una situación para practicar cómo poner y sostener límites:",
      "activities": [
        {
          "id": "golosina",
          "name": "Golosina antes de comer",
          "tabIcon": "/pon_limites/tab_dulce.png",
          "image": "/pon_limites/practica_dulce.png",
          "sceneDescription": "Faltan pocos minutos para la comida. Tu hija pide una golosina, insiste y se molesta porque le dices que ahora no.",
          "question": "¿Qué harías?",
          "options": [
            {
              "id": "a",
              "text": "«Bueno, toma una, pero deja de pedir tantas veces».",
              "isCorrect": false,
              "feedback": "Ceder después de insistir puede aumentar esa forma de pedir. Mantén una regla razonable y ofrece una alternativa posible sin discutir repetidamente."
            },
            {
              "id": "b",
              "text": "«Ahora vamos a comer; la golosina no es antes de la comida. Puedes ayudarme a poner estas dos servilletas».",
              "isCorrect": true,
              "feedback": "¡Bien! Mantienes una regla específica, propones una acción alcanzable y no conviertes la molestia en una falta. Reconoce su colaboración cuando ocurra."
            },
            {
              "id": "c",
              "text": "«Ya te dije que no. Ve a tu cuarto hasta que aprendas a obedecer».",
              "isCorrect": false,
              "feedback": "Alejarla como castigo por sentirse molesta no enseña una forma apropiada de esperar. Expresa la regla con calma y ofrece una actividad breve y posible."
            }
          ]
        },
        {
          "id": "lanza_juguete",
          "name": "Lanza un juguete",
          "tabIcon": "/pon_limites/tab_agresion.png",
          "image": "/pon_limites/practica_agresion.png",
          "sceneDescription": "Tu hijo se enoja durante el juego y lanza un carro cerca de otra persona.",
          "question": "¿Qué harías?",
          "options": [
            {
              "id": "a",
              "text": "«No voy a dejar que lances carros: pueden lastimar. Lo aparto por ahora. Si quieres, puedes decir “estoy enojado” o pedirme ayuda. Cuando estemos seguros, volvemos a jugar».",
              "isCorrect": true,
              "feedback": "¡Bien! Proteges a las personas, detienes el objeto peligroso y ofreces una conducta alternativa. El regreso al juego depende de que pueda hacerse con seguridad, no de que deje de sentir enojo."
            },
            {
              "id": "b",
              "text": "«Le digo varias veces que no debe lanzar los carros e intento tranquilizarlo hablando, pero dejo los juguetes a su alcance mientras sigue lanzándolos».",
              "isCorrect": false,
              "feedback": "Explicarle el límite mientras el lanzamiento continúa no protege a las personas. Primero detén con calma la conducta insegura y aparta el objeto si es necesario; después acompaña la emoción y enseña una alternativa."
            },
            {
              "id": "c",
              "text": "«Le quito todos los juguetes y termino el juego sin explicarle qué puede hacer cuando se enoje».",
              "isCorrect": false,
              "feedback": "Retirar temporalmente el objeto inseguro puede ser necesario, pero quitarle todos los juguetes sin enseñarle una alternativa no desarrolla la conducta esperada. Protege, establece un límite concreto y enséñale cómo pedir ayuda o expresar su enojo."
            }
          ]
        },
        {
          "id": "guardar_juguetes",
          "name": "Guardar juguetes",
          "tabIcon": "/pon_limites/tab_tienda.png",
          "image": "/pon_limites/practica_tienda.png",
          "sceneDescription": "Es hora de salir. Tu hijo se resiste a guardar sus juguetes; todavía le cuesta organizarse solo y dice que no quiere.",
          "question": "¿Qué harías?",
          "options": [
            {
              "id": "a",
              "text": "«Si no guardas todo tú solo en este momento, no saldremos».",
              "isCorrect": false,
              "feedback": "Puede ser una exigencia demasiado amplia para un niño que aún está aprendiendo. Da una instrucción concreta y ajusta la ayuda antes de concluir que no quiere cumplir."
            },
            {
              "id": "b",
              "text": "«Está bien, yo siempre los guardaré para evitar peleas».",
              "isCorrect": false,
              "feedback": "Resolverlo todo evita oportunidades de aprender. Puedes ayudarlo sin reemplazar permanentemente la tarea; empieza con un paso que sí pueda hacer."
            },
            {
              "id": "c",
              "text": "«Antes de salir guardamos los juguetes. Pon estos dos carros en la caja; yo sostengo la caja».",
              "isCorrect": true,
              "feedback": "¡Bien! El límite está claro y el primer paso es realizable. Ofreces ayuda y puedes reconocer cuando coloque los carros, sin esperar que termine toda la tarea solo."
            }
          ]
        },
        {
          "id": "empuja_turno",
          "name": "Empuja por un turno",
          "tabIcon": "/pon_limites/tab_dormir.png",
          "image": "/pon_limites/practica_dormir.png",
          "sceneDescription": "En el parque, tu hijo empuja a otra niña para acercarse al columpio.",
          "question": "¿Qué harías?",
          "options": [
            {
              "id": "a",
              "text": "«Te entiendo, querías subir. Mejor déjalo pasar porque está muy alterado».",
              "isCorrect": false,
              "feedback": "Comprender el enojo no significa permitir empujar. Detén la conducta y protege a la otra niña; luego enseña cómo pedir o esperar el turno."
            },
            {
              "id": "b",
              "text": "Me interpongo y digo: «No voy a dejar que empujes. El turno es de ella. Esperamos aquí y puedes decir “quiero mi turno”». Cuando mantiene las manos quietas, lo reconozco.",
              "isCorrect": true,
              "feedback": "¡Bien! Actúas de inmediato para proteger, nombras el límite, ofreces una alternativa observable y reconoces su intento. No exiges que desaparezca el enojo."
            },
            {
              "id": "c",
              "text": "«Discúlpate ahora mismo y luego te dejo subir antes para que no llores».",
              "isCorrect": false,
              "feedback": "Exigir una disculpa inmediata no sustituye enseñar la alternativa; darle el turno por protestar también puede reforzar la presión. Primero seguridad, después espera y reparación cuando esté disponible."
            }
          ]
        }
      ],
      "reminder": "El límite se expresa con pocas palabras, se mantiene y se acompaña. Primero cuida la seguridad; después enseña y reconoce una respuesta adecuada."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Cuatro acciones para poner límites con respeto:",
      "cards": [
        {
          "id": "valida_primero",
          "title": "Di el límite claro",
          "desc": "«No voy a dejar que tires los carros». Una regla breve y observable.",
          "image": "/pon_limites/card_valida_primero.png"
        },
        {
          "id": "tono_neutro",
          "title": "Indica qué sí puede hacer",
          "desc": "«Puedes dejarlos en el suelo o pedirme ayuda». Enseña una alternativa.",
          "image": "/pon_limites/card_tono_neutro.png"
        },
        {
          "id": "pocas_palabras",
          "title": "Mantén lo acordado",
          "desc": "No cambies el límite solo por la protesta. Acompaña su emoción.",
          "image": "/pon_limites/card_pocas_palabras.png"
        },
        {
          "id": "presencia_cercana",
          "title": "Reconoce los intentos",
          "desc": "«Gracias por esperar tu turno». Elogia un comportamiento específico.",
          "image": "/pon_limites/card_presencia_cercana.png"
        }
      ],
      "reminder": "«El límite se expresa con pocas palabras, se mantiene y se acompaña. Primero cuida la seguridad; después enseña y reconoce una respuesta adecuada»."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Estas respuestas pueden dificultar que tu hijo aprenda a respetar los límites:",
      "cards": [
        {
          "id": "ceder_cansancio",
          "title": "Ceder después de insistir",
          "desc": "Cambiar una regla para detener una protesta, aunque sigue siendo adecuada.",
          "image": "/pon_limites/card_ceder_cansancio.png"
        },
        {
          "id": "amenazas_vacias",
          "title": "Amenazar o gritar",
          "desc": "Usar castigos desproporcionados o frases que asustan en lugar de enseñar.",
          "image": "/pon_limites/card_amenazas_vacias.png"
        },
        {
          "id": "culpa",
          "title": "Castigar la emoción",
          "desc": "Tratar el llanto o la frustración como desobediencia.",
          "image": "/pon_limites/card_culpa.png"
        },
        {
          "id": "debatir",
          "title": "Exigir sin enseñar",
          "desc": "Pedir una conducta que todavía no sabe realizar sin apoyos ni pasos claros.",
          "image": "/pon_limites/card_debatir.png"
        }
      ],
      "reminder": "«Recuerda: una emoción puede acompañarse mientras el límite se mantiene. Detén el daño y enseña qué hacer en su lugar»."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu misión",
      "title": "Un límite claro y respetuoso",
      "description": "Elige una situación cotidiana en la que necesites establecer o mantener un límite. Acércate, explica con calma qué no se permite y qué puede hacer tu hijo en su lugar. Mantén una regla apropiada, ofrece ayuda cuando la necesite y reconoce sus intentos de actuar adecuadamente. Recupera las habilidades que ya aprendiste solo cuando correspondan.",
      "image": "/pon_limites/illustration_mision.png",
      "habitKey": "pon_limites_claro_respetuoso",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "«No necesitas provocar un conflicto ni aplicar todas las habilidades. Si aparece una conducta que puede lastimar, primero detén el riesgo. Si tu hijo llora, puedes sostener el límite y acompañarlo»."
    },
    "listo": {
      "title": "¡Listo! Tu práctica quedó en Mi plan",
      "description": "Cuando llegue el momento que elegiste, podrás poner en práctica lo aprendido y registrar cómo te fue.",
      "image": "/pon_limites/illustration_listo.png"
    }
  },
  {
    "id": "se_constante",
    "number": 10,
    "title": "Sé constante",
    "subtitle": "¡Todo lo que aprendiste puede acompañarte cada día!",
    "tagline": "Combina, mantén y ajusta las estrategias aprendidas en cada situación.",
    "emoji": "🔁",
    "badge": "Habilidad 10 de 10",
    "color": "#00A896",
    "bgSoft": "bg-[#EBF7F5]",
    "borderSoft": "border-[#B2EBF2]",
    "category": "limits",
    "isPremier": true,
    "whyImportant": "Durante este recorrido aprendiste diferentes maneras de acompañar y enseñar a tu hijo. Ahora el reto es utilizarlas en la vida cotidiana, combinando las que necesites y retomándolas cuando algo no salga como esperabas.",
    "miraQuePasa": {
      "tag": "1. Mira qué pasa",
      "subtitle": "Observa esta situación cotidiana. Fíjate en cómo la falta de consistencia genera confusión y discusiones diarias.",
      "dialogue": "Lunes: “Cero celular en la mesa”. Martes: “Bueno, unos minutos porque estoy cansado”. Miércoles: “¡¿Por qué nunca me haces caso?!”",
      "didYouKnow": "El cerebro infantil busca patrones. Cuando las reglas cambian con el humor del adulto, el niño vive en incertidumbre y prueba los límites cada día."
    },
    "elige": {
      "tag": "2. Elige",
      "prompt": "Cuando tu hijo llora e insiste para romper un acuerdo, ¿qué promueve mayor seguridad y paz a largo plazo?",
      "options": [
        {
          "id": "a",
          "label": "A",
          "text": "Ceder solo los días que estés de buen humor para que no sufra.",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Crea confusión e inseguridad sobre cuándo la regla es real y cuándo no."
        },
        {
          "id": "b",
          "label": "B",
          "text": "Mantener la misma respuesta tranquila tanto el lunes como el domingo.",
          "isCorrect": true,
          "feedbackTitle": "¡Exacto!",
          "feedback": "¡Perfecto! La previsibilidad reduce la ansiedad infantil y elimina la necesidad de probar los límites a diario."
        },
        {
          "id": "c",
          "label": "C",
          "text": "Cambiar la regla sobre la marcha según cuánto llore.",
          "isCorrect": false,
          "feedbackTitle": "¡Probemos otra forma!",
          "feedback": "Le enseña que el volumen del llanto determina las reglas de la casa."
        }
      ]
    },
    "miraComoSeHace": {
      "tag": "3. Mira cómo se hace",
      "subtitle": "Escucha dos ejemplos reales de cómo responder con la misma serenidad predecible cada día.",
      "panels": [
        {
          "id": 1,
          "text": "“Sé que tienes ganas de seguir, pero la regla de hoy es la misma de ayer. La hora de dormir no cambia.”"
        },
        {
          "id": 2,
          "text": "“Entiendo tu molestia. Mañana volveremos a tener tiempo para jugar; ahora corresponde cenar juntos.”"
        }
      ],
      "coachMessage": "Es mejor tener 3 reglas que puedas sostener con serenidad todos los días, que 20 reglas que rompas por agotamiento a mitad de semana."
    },
    "practica": {
      "tag": "4. Practica",
      "subtitle": "Selecciona una situación típica para practicar la consistencia tranquila:",
      "activities": [
        {
          "id": "dormir",
          "name": "Hora de dormir fija",
          "icon": "🌙",
          "sceneDescription": "Insiste en quedarse despierto 30 minutos más jugando.",
          "question": "¿Cómo responder con consistencia serena?",
          "options": [
            {
              "id": "a",
              "text": "“La hora de dormir es la misma de siempre. Te acompaño a tu cama y leemos el cuento.”",
              "isCorrect": true,
              "feedback": "¡Eso es! No negocias el límite del descanso y ofreces presencia amorosa."
            },
            {
              "id": "b",
              "text": "“Bueno, pero mañana te duermes temprano.”",
              "isCorrect": false,
              "feedback": "Rompe la regla y garantiza que mañana insista el doble."
            },
            {
              "id": "c",
              "text": "Gritarle que es un desconsiderado.",
              "isCorrect": false,
              "feedback": "Pierde el control y no sostiene el hábito con calma."
            }
          ]
        },
        {
          "id": "orden",
          "name": "Guardar antes de sacar",
          "icon": "📦",
          "sceneDescription": "Quiere sacar las pinturas teniendo todos los bloques tirados.",
          "question": "¿Cómo mantener el acuerdo básico?",
          "options": [
            {
              "id": "a",
              "text": "“En cuanto los bloques estén en su caja, bajamos las pinturas. Te ayudo con los primeros tres.”",
              "isCorrect": true,
              "feedback": "¡Excelente! Mantienes la regla con colaboración y sin enfado."
            },
            {
              "id": "b",
              "text": "Dejar que saque todo y luego quejarte del desorden.",
              "isCorrect": false,
              "feedback": "Inconsistencia que genera caos en el hogar."
            },
            {
              "id": "c",
              "text": "Recoger tú todo con enojo mientras él pinta.",
              "isCorrect": false,
              "feedback": "Fomenta la falta de responsabilidad en el niño."
            }
          ]
        },
        {
          "id": "comida",
          "name": "Pantallas en la mesa",
          "icon": "🍽️",
          "sceneDescription": "Pide el celular para comer durante el almuerzo.",
          "question": "¿Cómo sostener la regla de la mesa?",
          "options": [
            {
              "id": "a",
              "text": "“En la mesa los celulares descansan. Ahora disfrutamos la comida y conversamos de nuestro día.”",
              "isCorrect": true,
              "feedback": "¡Brillante! Mensaje predecible y claro que protege la conexión familiar."
            },
            {
              "id": "b",
              "text": "Dárselo porque hoy no tienes paciencia.",
              "isCorrect": false,
              "feedback": "Enseña que las normas dependen de tu nivel de cansancio."
            },
            {
              "id": "c",
              "text": "Burlarte de su apego al teléfono.",
              "isCorrect": false,
              "feedback": "Ofensivo e ineficaz para crear hábitos de desconexión."
            }
          ]
        },
        {
          "id": "cansancio",
          "name": "Desafío y cansancio",
          "icon": "😮‍💨",
          "sceneDescription": "Estás exhausto y tu hijo llora para romper una regla acordada.",
          "question": "¿Cómo sostenerte sin pelear ni ceder?",
          "options": [
            {
              "id": "a",
              "text": "Respiras hondo y repites con voz baja: “Sé que estás cansado y yo también. El acuerdo se mantiene igual”.",
              "isCorrect": true,
              "feedback": "¡Impresionante! Validas el cansancio de ambos sin quebrar la estructura protectora."
            },
            {
              "id": "b",
              "text": "Ceder gritando que te arruinó el día.",
              "isCorrect": false,
              "feedback": "Doble mensaje: rompes la regla y además lo culpas."
            },
            {
              "id": "c",
              "text": "Imponer un castigo nuevo y severo.",
              "isCorrect": false,
              "feedback": "La severidad inconsistente no enseña disciplina interna."
            }
          ]
        }
      ],
      "reminder": "La consistencia tranquila le da al niño el mayor regalo de la infancia: un mundo predecible y seguro."
    },
    "puedesDecirOHacer": {
      "tag": "5. Puedes decir o hacer",
      "subtitle": "Claves para mantener la constancia en el día a día sin desgastarte:",
      "cards": [
        {
          "id": "pocas_reglas",
          "title": "Pocas reglas de oro",
          "desc": "Elige solo 2 o 3 acuerdos que tengas la energía de cuidar siempre."
        },
        {
          "id": "mismo_mensaje",
          "title": "Mismo mensaje",
          "desc": "Usa las mismas palabras y tono sereno tanto el lunes como el domingo."
        },
        {
          "id": "resiste_cansancio",
          "title": "Anticipa el cansancio",
          "desc": "Recuerda que ceder por apuro hoy multiplica el conflicto de mañana."
        },
        {
          "id": "afecto_siempre",
          "title": "Firmeza con amor",
          "desc": "La regla no se rompe, pero el abrazo y la contención siempre están."
        }
      ],
      "reminder": "Lo que haces de forma constante es lo que tu hijo recordará e integrará en su vida."
    },
    "evita": {
      "tag": "6. Evita",
      "subtitle": "Inconsistencias que alimentan la queja infantil:",
      "cards": [
        {
          "id": "reglas_humor",
          "title": "Reglas según humor",
          "desc": "No seas permisivo un día y estricto y punitivo al siguiente."
        },
        {
          "id": "ceder_agotamiento",
          "title": "Ceder por cansancio",
          "desc": "Ceder enseña que el berrinche largo y ruidoso da resultados."
        },
        {
          "id": "amenazas_sin_cumplir",
          "title": "Amenazas en el aire",
          "desc": "No digas cosas que sabes que no vas a llevar a cabo."
        },
        {
          "id": "culpa_regla",
          "title": "Culpa por la regla",
          "desc": "La previsibilidad no daña al niño; le da contención y tranquilidad."
        }
      ],
      "reminder": "Un padre predecible es un refugio seguro donde el niño no necesita pelear por el control."
    },
    "pruebaloHoy": {
      "tag": "7. Pruébalo hoy",
      "badge": "Tu última misión",
      "title": "Mi crianza, cada día",
      "description": "Elige una situación cotidiana con tu hijo. Observa qué necesita y utiliza las estrategias que puedan ayudarte. Puedes combinar varias, ajustar tu respuesta y reconocer sus intentos.",
      "habitKey": "se_constante_mi_crianza",
      "durations": [
        {
          "id": "2min",
          "label": "2 minutos",
          "sub": "Versión breve"
        },
        {
          "id": "5min",
          "label": "5 minutos",
          "sub": "Tiempo completo"
        }
      ],
      "moments": [
        {
          "id": "manana",
          "label": "Mañana",
          "icon": "sun"
        },
        {
          "id": "tarde",
          "label": "Tarde",
          "icon": "sunset"
        },
        {
          "id": "noche",
          "label": "Noche",
          "icon": "moon"
        },
        {
          "id": "despues",
          "label": "Elegir después",
          "icon": "calendar"
        }
      ],
      "reminder": "Elige una sola regla, mantén la misma respuesta con tranquilidad y felicítate por tu consistencia."
    }
  }
];

export const getSkillById = (id) => {
  return learnSkills.find(skill => skill.id === id) || learnSkills[0];
};
