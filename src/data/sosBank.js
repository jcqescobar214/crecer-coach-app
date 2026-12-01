// Banco clínico y motor determinista del módulo SOS (CRECER · Niños de 3 a 6 años)
// Especificaciones definitivas: SOS-01 a SOS-06 (specs/docs-references/SOS/)
// Regla de integridad: SOS es completamente independiente y NUNCA modifica las 10 habilidades parentales,
// Mi Plan, Mi Progreso ni la Graduación.

export const SOS_EMERGENCY_CONFIG = {
  countryCode: null,
  emergencyNumber: null, // No inventar teléfonos locales; territorializar antes de despliegue si aplica
  hasValidatedPhoneLink: false,
  genericTitle: 'Necesita ayuda presencial inmediata',
  genericUrgencyMessage:
    'Busca ayuda presencial inmediata o contacta los servicios de emergencia locales.',
  medicalUrgencyMessage:
    'Busca atención médica urgente. Si existe peligro inmediato o necesitas una respuesta de emergencia, contacta el servicio local de emergencias. No continúes el cuestionario.',
  injuryUrgencyMessage:
    'Solicita atención médica de emergencia. Evita moverlo si sospechas una lesión grave, salvo que sea imprescindible para apartarlo de un peligro inmediato.',
  missingChildTitle: 'No sé dónde está · Búsqueda inmediata',
  missingChildMessage:
    'Pide ayuda de inmediato para buscarlo y comunica su desaparición a las autoridades o emergencias locales. Da su descripción, última ubicación y riesgos cercanos; prioriza señalar agua y tráfico. No aguardes para completar preguntas de SOS.',
  missingChildChecklist: [
    'Alerta de inmediato a las personas cercanas y pide apoyo para buscarlo.',
    'Comunícate sin esperar con los servicios de emergencia o autoridades locales.',
    'Informa su descripción, la hora y la última ubicación donde lo viste.',
    'Advierte de inmediato si hay agua (piscinas, ríos, lagos), tráfico o alturas cerca.'
  ]
};

export const SOS_MENU_COPY = {
  badge: 'SOS',
  subtitle: 'Intervención inmediata ante situaciones difíciles',
  title: '¿Qué está pasando con tu hijo?',
  instruction: 'Elige la situación que mejor describa lo que está ocurriendo ahora.',
  rememberLabel: 'Recuerda',
  rememberText:
    'Si existe un riesgo serio para su seguridad o la de otras personas, busca ayuda presencial inmediata.'
};

export const SOS_SITUATIONS = [
  // =========================================================================
  // SOS-01 · TIENE UNA PATALETA
  // =========================================================================
  {
    id: 'SOS-01',
    code: 'SOS-01',
    title: 'Tiene una pataleta',
    description:
      'Llora, grita o se tira al suelo porque no obtiene lo que quiere o porque se le puso un límite.',
    image: '/sos/sos_pataleta.jpg',
    theme: {
      cardBg: '#FDF2F6',
      cardBorder: '#F7D8E4',
      accentText: '#9D174D',
      badgeBg: '#FCE7F3'
    },
    p1: {
      question: '¿Tu hijo está seguro en este momento?',
      hint: 'Comprobación de seguridad obligatoria antes de continuar.',
      options: [
        {
          code: 'A',
          label: 'Sí, llora o grita, pero no se está lastimando.',
          responseMessage: 'Puedes continuar. Vamos a identificar qué ocurrió.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          label: 'Está pegando, mordiendo o lanzando objetos peligrosos.',
          responseMessage:
            'Primero protege a las personas y retira los objetos peligrosos si puedes hacerlo con seguridad.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-02'
        },
        {
          code: 'C',
          label: 'Se está golpeando o haciendo daño.',
          responseMessage: 'Prioriza evitar lesiones. No lo dejes sin supervisión.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'D',
          label: 'No puedo mantenerlo seguro o existe peligro grave.',
          responseMessage:
            'Busca ayuda presencial inmediata o contacta los servicios de emergencia.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'general'
        }
      ]
    },
    p2: {
      question: '¿Qué pasó justo antes de la pataleta?',
      hint: 'Elige la opción más parecida a lo que observaste.',
      options: [
        { code: 'A', label: 'Le dije que no podía tener algo.', routeTitle: 'Le negaron algo' },
        { code: 'B', label: 'Le dije que debía terminar una actividad.', routeTitle: 'Debe terminar una actividad' },
        { code: 'C', label: 'Le pedí que hiciera algo.', routeTitle: 'Le pidieron hacer algo' },
        { code: 'D', label: 'No sé qué la provocó.', routeTitle: 'No identifica qué ocurrió' },
        {
          code: 'E',
          label: 'Parece tener dolor, mucho miedo o estar sobrecargado.',
          routeTitle: 'Dolor, miedo o sobrecarga'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Le negaron algo',
        doNow: [
          'Mantén el límite razonable. No entregues lo que negaste solo para detener los gritos.',
          'Evita discutir o negociar repetidamente. Permanece cerca y disponible.',
          'Atiende y reconoce cualquier forma apropiada de pedir, aunque la respuesta siga siendo no.'
        ],
        canSay: 'Sé que lo quieres. Ahora no puedes tenerlo. Puedes pedirme otra cosa.',
        avoid:
          'Cambiar el límite únicamente por los gritos, amenazar o dejar de atender sus necesidades.',
        skillToTeach:
          'Pedir adecuadamente y aceptar una alternativa: practicar una petición breve y reconocerla sin prometer que obtendrá todo lo que pide.'
      },
      B: {
        code: 'B',
        title: 'Debe terminar una actividad',
        doNow: [
          'Mantén el cierre de la actividad si es necesario y razonable.',
          'Indica brevemente qué viene después. No reinicies la actividad solo para detener la protesta.',
          'Cuando pueda participar, ayúdalo a hacer el primer paso de la transición y reconócelo.'
        ],
        canSay: 'El juego terminó. Ahora guardamos. Te ayudo con el primero.',
        avoid:
          'Dar repetidamente más tiempo por los gritos, discutir o exigir que haga toda la transición mientras está desbordado.',
        skillToTeach:
          'Transiciones y seguimiento de instrucciones: practicar terminar, guardar y comenzar la actividad siguiente con apoyos.'
      },
      C: {
        code: 'C',
        title: 'Le pidieron hacer algo',
        doNow: [
          'Comprueba que entiende la petición y que puede realizarla.',
          'Si está muy alterado, reduce temporalmente la exigencia hasta que pueda participar.',
          'Después, presenta un solo paso, ofrece ayuda para iniciarlo y reconoce el intento.'
        ],
        canSay: 'Vamos con una parte. Pon este bloque en la caja. Yo te ayudo a empezar.',
        avoid:
          'Repetir órdenes, aumentar el volumen, amenazar o exigir una tarea que supera sus capacidades.',
        skillToTeach:
          'Inicio de tareas y petición de ayuda: enseñar a realizar el primer paso o pedir apoyo en vez de abandonar o protestar.'
      },
      D: {
        code: 'D',
        title: 'No identifica qué ocurrió',
        doNow: [
          'Comprueba si necesita descansar, comer, ir al baño o recibir atención por algún malestar.',
          'Reduce las palabras y las exigencias mientras observas cómo responde.',
          'Cuando esté disponible, retoma una actividad sencilla sin imponer una consecuencia por una causa desconocida.'
        ],
        canSay: 'Estoy aquí. Vamos a ver qué necesitas.',
        avoid:
          'Suponer que está manipulando, castigarlo o ignorar una necesidad que aún no se ha identificado.',
        skillToTeach:
          'Comunicar necesidades: enseñar palabras, gestos o señales sencillas para expresar malestar y pedir apoyo.'
      },
      E: {
        code: 'E',
        title: 'Dolor, miedo o sobrecarga',
        doNow: [
          'Comprueba qué puede estar causando el malestar y prioriza atenderlo.',
          'Reduce estímulos o demandas que lo estén intensificando; ofrece acompañamiento sin forzar contacto.',
          'Si sospechas una enfermedad, lesión o dolor importante, busca valoración médica.'
        ],
        canSay: 'Veo que algo te molesta. Voy a ayudarte.',
        avoid:
          'Ignorar el malestar, imponer tiempo fuera o insistir en el cumplimiento durante una desregulación intensa.',
        skillToTeach:
          'Comunicación de malestar y solicitud de ayuda; practicar solo cuando se haya recuperado.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      options: [
        {
          code: 'A',
          label: 'Está más tranquilo.',
          title: 'Está más tranquilo',
          message:
            'Dale un momento para recuperarse. Cuando esté disponible, enséñale a pedir o aceptar una alternativa sin gritar.',
          action: 'P3_TEACH',
          allowPostCloseAbc: true
        },
        {
          code: 'B',
          label: 'Sigue llorando o protestando, pero está seguro.',
          title: 'Mantener la estrategia',
          message:
            'No necesitas cambiar la estrategia solo porque siga llorando. Mantén una respuesta breve, verifica sus necesidades y permanece disponible.',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          label: 'Está empeorando.',
          title: 'Reevaluar seguridad',
          message:
            'Comprueba nuevamente su seguridad y si hay dolor, miedo, sobrecarga o alguna necesidad sin atender. Si hay riesgo de daño, prioriza la protección.',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          label: 'Terminamos la situación.',
          title: 'La situación terminó',
          message:
            'Cuando ambos estén tranquilos, puedes revisar qué ocurrió para preparar mejor la próxima vez.',
          action: 'P3_CLOSE_OPTIONAL_ABC'
        }
      ]
    },
    abc: {
      invitationTitle: 'La situación terminó. ¿Quieres entender qué pasó?',
      invitationText:
        'Si quieres, revisemos brevemente qué ocurrió. Esto puede ayudarte a prevenir otra crisis.',
      declineText: 'Está bien. Puedes volver a SOS cuando lo necesites.',
      savedText: 'Tu observación quedó registrada. Puedes consultarla después.',
      disclaimer:
        'Una observación no permite conocer por qué ocurrió. Observar lo que pasa en varias ocasiones puede ayudarte a identificar patrones y prevenir situaciones difíciles.',
      q1: {
        id: 'abc1',
        title: '¿Qué ocurrió justo antes?',
        multiple: false,
        options: [
          'Le negué algo',
          'Terminó una actividad',
          'Le pedí que hiciera algo',
          'Otra situación',
          'No lo sé'
        ]
      },
      q2: {
        id: 'abc2',
        title: '¿Qué hizo tu hijo?',
        multiple: true,
        otherOption: 'Otra conducta',
        options: ['Lloró', 'Gritó', 'Se tiró al suelo', 'Insistió en pedir', 'Otra conducta']
      },
      q3: {
        id: 'abc3',
        title: '¿Qué ocurrió inmediatamente después?',
        multiple: true,
        exclusiveOption: 'No sé',
        options: [
          'Obtuvo lo que pedía',
          'La actividad se suspendió',
          'El adulto le prestó atención',
          'Recibió ayuda',
          'El límite se mantuvo',
          'No sé',
          'Otro resultado'
        ]
      }
    }
  },

  // =========================================================================
  // SOS-02 · PEGA, MUERDE O LANZA OBJETOS
  // =========================================================================
  {
    id: 'SOS-02',
    code: 'SOS-02',
    title: 'Pega, muerde o lanza objetos',
    description:
      'Está agrediendo, puede lastimar a otros o lanzar objetos de forma peligrosa.',
    image: '/sos/sos_agresion.jpg',
    theme: {
      cardBg: '#FFF4EA',
      cardBorder: '#FBE0C6',
      accentText: '#C2410C',
      badgeBg: '#FFEDD5'
    },
    p1: {
      question: '¿Qué está pasando ahora?',
      hint: 'Prioriza la seguridad de las personas y objetos antes de continuar.',
      options: [
        {
          code: 'A',
          label: 'Pega, muerde o lanza cosas, pero puedo mantener a todos seguros.',
          responseMessage:
            'Separa a las personas y retira objetos peligrosos si puedes hacerlo sin exponerte. Usa pocas palabras.',
          safetyNote: 'Continúa solo cuando la agresión se haya interrumpido y todos estén seguros.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          label: 'Se está haciendo daño a sí mismo.',
          responseMessage: 'Prioriza evitar lesiones y mantén la supervisión.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'C',
          label: 'Está corriendo hacia un lugar peligroso o ha escapado.',
          responseMessage:
            'Prioriza localizarlo y mantenerlo fuera de peligro. Solicita ayuda presencial si es necesario.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-06'
        },
        {
          code: 'D',
          label: 'Hay un peligro grave, una lesión importante o no puedo mantener la seguridad.',
          responseMessage:
            'Busca ayuda presencial urgente o comunícate con los servicios de emergencia.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'general'
        }
      ]
    },
    p2: {
      question: '¿Qué ocurrió justo antes de que pegara, mordiera o lanzara cosas?',
      hint: 'Elige lo más parecido a lo observado, solo cuando ya no haya riesgo inmediato.',
      options: [
        {
          code: 'A',
          label: 'Otro niño tomó algo o hubo una pelea por un objeto.',
          routeTitle: 'Conflicto por un objeto o turno'
        },
        { code: 'B', label: 'Le negué algo que quería.', routeTitle: 'Le negaron algo' },
        {
          code: 'C',
          label: 'Le pedí que hiciera algo o que terminara una actividad.',
          routeTitle: 'Demanda o final de actividad'
        },
        {
          code: 'D',
          label: 'Parecía asustado, con dolor o muy sobrecargado.',
          routeTitle: 'Malestar, miedo o sobrecarga'
        },
        { code: 'E', label: 'No sé qué ocurrió antes.', routeTitle: 'No se conoce el antecedente' }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Conflicto por un objeto o turno',
        doNow: [
          'Separa a los niños y retira temporalmente el objeto en disputa si hacerlo es seguro.',
          'Di el límite una sola vez y evita decidir culpables mientras están alterados.',
          'Cuando puedan participar, organiza un turno breve y reconoce cuando pidan o esperen sin agredir.'
        ],
        canSay: 'No voy a dejar que se golpeen. Primero nos separamos; después vemos los turnos.',
        avoid:
          'Obligar a compartir mientras se agreden, discutir quién empezó, exigir disculpas inmediatas o regañar extensamente.',
        skillToTeach: 'Pedir un turno, esperar con apoyo y comunicar desacuerdo sin agredir.'
      },
      B: {
        code: 'B',
        title: 'Le negaron algo',
        doNow: [
          'Protege a las personas y aparta objetos que puedan lastimar.',
          'Mantén el límite razonable sin entregar lo negado solo para detener los golpes.',
          'Cuando ya no haya agresión, responde a una petición apropiada y enseña una alternativa posible.'
        ],
        canSay: 'No voy a permitir que pegues. Eso no está disponible. Puedes pedir otra cosa.',
        avoid: 'Ceder para detener la agresión, amenazar, golpear o aislarlo como castigo.',
        skillToTeach:
          'Pedir algo de manera adecuada, tolerar un no progresivamente y escoger una alternativa.'
      },
      C: {
        code: 'C',
        title: 'Demanda o final de actividad',
        doNow: [
          'Interrumpe el riesgo y comprueba si la exigencia está dentro de sus capacidades.',
          'Reduce palabras; pausa temporalmente una exigencia no esencial si el niño está desbordado.',
          'Cuando vuelva a estar disponible, presenta un paso alcanzable, ofrece ayuda y reconoce el inicio sin agredir.'
        ],
        canSay: 'No voy a dejar que golpees. Cuando estés listo, empezamos juntos con una parte.',
        avoid:
          'Exigir cumplimiento durante la agresión, repetir órdenes o retirar permanentemente toda demanda sin revisar su dificultad.',
        skillToTeach:
          'Pedir ayuda o pausa, empezar por un paso pequeño y terminar gradualmente con apoyos.'
      },
      D: {
        code: 'D',
        title: 'Malestar, miedo o sobrecarga',
        doNow: [
          'Aleja a las personas del alcance de los golpes y retira objetos peligrosos.',
          'Identifica y reduce estímulos o demandas que aumenten el malestar; no fuerces contacto.',
          'Si sospechas dolor, lesión o enfermedad relevante, solicita valoración médica.'
        ],
        canSay: 'Voy a mantenernos seguros. Podemos ir a un lugar más tranquilo.',
        avoid:
          'Aplicar ignorar, tiempo fuera o consecuencias disciplinarias mientras hay dolor, miedo o sobrecarga.',
        skillToTeach:
          'Comunicar malestar, pedir espacio o ayuda y usar apoyos de regulación cuando esté recuperado.'
      },
      E: {
        code: 'E',
        title: 'No se conoce el antecedente',
        doNow: [
          'Separa a las personas en riesgo y retira objetos peligrosos si es seguro.',
          'Disminuye la interacción verbal y observa si hay cansancio, dolor, saturación o una necesidad no atendida.',
          'Cuando esté disponible, enseña una forma sencilla de pedir ayuda; observa futuros episodios antes de atribuir una causa.'
        ],
        canSay: 'Voy a protegernos. Cuando puedas, te ayudaré a pedir lo que necesitas.',
        avoid:
          'Afirmar que agrede por manipulación, castigarlo sin entender la situación o retirar la supervisión.',
        skillToTeach:
          'Pedir ayuda, expresar oposición sin daño y comunicar necesidades mediante palabra, gesto o apoyo visual.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      options: [
        {
          code: 'A',
          label: 'Está más tranquilo y ya no agrede.',
          title: 'Más tranquilo',
          message:
            'Dale tiempo para recuperarse. Cuando esté disponible, practica una forma de pedir, esperar o expresar desacuerdo sin lastimar.',
          extraGuidance:
            'Reconoce inmediatamente cuando pida, espere, se retire o solicite ayuda sin agredir.',
          action: 'P3_TEACH',
          allowPostCloseAbc: false
        },
        {
          code: 'B',
          label: 'Sigue muy alterado, pero la agresión se detuvo y estamos seguros.',
          title: 'Sigue alterado, pero estamos seguros',
          message:
            'Mantén una distancia segura, usa pocas palabras y evita exigir explicaciones. Comprueba si necesita menos estímulos o ayuda.',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          label: 'Está intentando golpear, morder o lanzar cosas nuevamente; está empeorando.',
          title: 'Comprobar seguridad',
          message:
            'Vuelve a priorizar la seguridad. Separa a las personas y comprueba si puedes protegerlas sin exponerte.',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          label: 'La situación terminó.',
          title: 'La situación ha terminado',
          message:
            'Cuando ambos estén tranquilos, puedes revisar brevemente qué ocurrió para preparar una respuesta mejor la próxima vez.',
          action: 'P3_CLOSE_OPTIONAL_ABC'
        }
      ]
    },
    abc: {
      invitationTitle: '¿Quieres entender qué pasó?',
      invitationText:
        'Solo después de que terminó la situación. Vamos a revisar tres cosas. No necesitas conocer la causa exacta.',
      declineText: 'SOS finalizado. Puedes volver cuando lo necesites.',
      savedText: 'Tu observación quedó registrada. Puedes consultarla después.',
      disclaimer:
        'Una observación no demuestra por qué ocurrió. Si se repite, consulta apoyo profesional.',
      q1: {
        id: 'abc1',
        title: '¿Qué ocurrió justo antes?',
        multiple: false,
        options: [
          'Otro niño tomó algo',
          'Le negué algo',
          'Le pedí algo o debía terminar',
          'Parecía malestar o sobrecarga',
          'Otra situación',
          'No lo sé'
        ]
      },
      q2: {
        id: 'abc2',
        title: '¿Qué hizo exactamente tu hijo?',
        multiple: true,
        otherOption: 'Otra conducta',
        options: [
          'Pegó',
          'Mordió',
          'Empujó',
          'Lanzó objetos',
          'Amenazó o intentó golpear',
          'Otra conducta'
        ]
      },
      q3: {
        id: 'abc3',
        title: '¿Qué ocurrió inmediatamente después?',
        multiple: true,
        options: [
          'Separamos a las personas',
          'Retiramos objetos',
          'Obtuvo lo que pedía',
          'Se suspendió la actividad',
          'Recibió ayuda o atención',
          'Otro resultado'
        ]
      }
    }
  },

  // =========================================================================
  // SOS-03 · ESTÁ DESBORDADO Y NO LOGRA CALMARSE
  // =========================================================================
  {
    id: 'SOS-03',
    code: 'SOS-03',
    title: 'Está desbordado y no logra calmarse',
    description:
      'Está muy alterado, se bloquea o no tolera bien los estímulos o demandas.',
    image: '/sos/sos_desborde.jpg',
    theme: {
      cardBg: '#EEF6FF',
      cardBorder: '#D3E7FE',
      accentText: '#1D4ED8',
      badgeBg: '#DBEAFE'
    },
    p1: {
      question: '¿Tu hijo está seguro en este momento?',
      hint: 'Primero confirma que no hay peligro ni una emergencia médica.',
      options: [
        {
          code: 'A',
          label: 'Sí, está muy alterado o bloqueado, pero está seguro.',
          responseMessage: 'Vamos a reducir lo que puede estar aumentando su malestar.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          label: 'Está golpeando, mordiendo o lanzando objetos peligrosos.',
          responseMessage:
            'Protege a las personas y retira objetos peligrosos si puedes hacerlo con seguridad.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-02'
        },
        {
          code: 'C',
          label: 'Se golpea o está haciéndose daño.',
          responseMessage: 'Prioriza evitar lesiones y mantén supervisión.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'D',
          label: 'Sale corriendo hacia un lugar peligroso.',
          responseMessage:
            'Prioriza impedir la exposición al peligro y solicita apoyo si lo necesitas.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-06'
        },
        {
          code: 'E',
          label: 'Hay peligro grave, una emergencia médica o no puedo mantenerlo seguro.',
          responseMessage:
            'Solicita ayuda presencial urgente o contacta los servicios de emergencia.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'medical'
        }
      ]
    },
    p2: {
      question: '¿Qué estaba pasando cuando comenzó a desbordarse?',
      hint: 'Elige la opción más cercana a lo que observaste.',
      options: [
        {
          code: 'A',
          label: 'Había mucho ruido, gente, luz u otros estímulos.',
          routeTitle: 'Demasiados estímulos'
        },
        {
          code: 'B',
          label: 'Le pidieron hacer algo o cambiar de actividad.',
          routeTitle: 'Demanda o transición'
        },
        {
          code: 'C',
          label: 'Parecía cansado, enfermo, con hambre o con algún malestar.',
          routeTitle: 'Cansancio o malestar físico'
        },
        {
          code: 'D',
          label: 'No lograba expresar lo que quería o necesitaba.',
          routeTitle: 'Dificultad para comunicar una necesidad'
        },
        { code: 'E', label: 'No sé qué ocurrió antes.', routeTitle: 'No sabemos qué lo desencadenó' }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Demasiados estímulos',
        doNow: [
          'Reduce el ruido, la luz intensa o la cantidad de personas alrededor, en lo que puedas controlar.',
          'Ofrece un espacio menos estimulante sin encerrarlo ni obligarlo a permanecer allí.',
          'Quédate disponible; permite que use distancia o un apoyo conocido que le resulte cómodo.'
        ],
        canSay: 'Hay mucho a tu alrededor. Podemos estar en un lugar más tranquilo.',
        avoid:
          'Insistir en que mire a los ojos, responda preguntas, tolere más estímulos o acepte abrazos.',
        skillToTeach:
          'Cuando esté recuperado, enséñale una señal para pedir pausa o menos ruido.'
      },
      B: {
        code: 'B',
        title: 'Demanda o transición',
        doNow: [
          'Suspende por un momento las explicaciones y las instrucciones repetidas.',
          'Si está muy desbordado, reduce temporalmente la exigencia y permite que se recupere en un entorno seguro.',
          'Cuando vuelva a responder, presenta un solo paso posible y ofrece ayuda para comenzarlo.'
        ],
        canSay: 'Ahora hacemos una pausa. Cuando puedas, te ayudo con el primer paso.',
        avoid:
          'Repetir órdenes, aumentar la voz, exigir la tarea completa o amenazar con consecuencias durante el bloqueo.',
        skillToTeach:
          'Después practica cómo pedir ayuda, anticipar un cambio y comenzar un paso pequeño.'
      },
      C: {
        code: 'C',
        title: 'Cansancio o malestar físico',
        doNow: [
          'Comprueba primero necesidades básicas: descanso, hambre, sed, baño, temperatura o dolor.',
          'Atiende lo que necesite y reduce temporalmente estímulos y demandas.',
          'Si hay síntomas relevantes o el malestar persiste, solicita valoración de salud; si hay signos de alarma, atención urgente.'
        ],
        canSay: 'Voy a comprobar si algo te duele o si necesitas descansar.',
        avoid:
          'Interpretar el malestar como mala conducta, castigarlo o exigir autocontrol mientras tiene una necesidad física sin atender.',
        skillToTeach:
          'En otro momento, practica cómo señalar dolor, cansancio, sed o necesidad de descanso.'
      },
      D: {
        code: 'D',
        title: 'Dificultad para comunicar una necesidad',
        doNow: [
          'Deja de hacer preguntas seguidas y ofrece un tiempo breve sin nuevas demandas.',
          'Presenta una opción de comunicación sencilla: señalar, mostrar, gesto, imagen o una palabra conocida.',
          'Si logra comunicar una necesidad, respóndele de manera apropiada y reconoce el intento.'
        ],
        canSay: 'Puedes mostrarme o señalar lo que necesitas. Estoy aquí.',
        avoid:
          'Exigir que hable, que explique lo ocurrido o que repita palabras cuando no puede hacerlo.',
        skillToTeach:
          'Practica una señal o petición funcional para pedir ayuda, pausa, algo concreto o menos estímulos.'
      },
      E: {
        code: 'E',
        title: 'No sabemos qué lo desencadenó',
        doNow: [
          'Revisa primero si hay dolor, cansancio, hambre o algún riesgo que no hayas advertido.',
          'Baja temporalmente el ruido, las preguntas y las exigencias; observa qué cambios lo ayudan.',
          'Cuando esté disponible, retoma una actividad sencilla y registra después lo ocurrido si se repite.'
        ],
        canSay: 'No tienes que hablar ahora. Estoy aquí para ayudarte.',
        avoid:
          'Decidir que lo hace por manipular, ignorar de forma planificada o imponer una consecuencia sin comprender el episodio.',
        skillToTeach: 'Practica en momentos tranquilos cómo pedir ayuda o una pausa.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      options: [
        {
          code: 'A',
          label: 'Está más tranquilo o empieza a responder.',
          title: 'Está más tranquilo',
          message:
            'Dale tiempo para recuperarse. Cuando esté disponible, enséñale una forma sencilla de pedir ayuda o una pausa.',
          action: 'P3_TEACH',
          allowPostCloseAbc: false
        },
        {
          code: 'B',
          label: 'Sigue desbordado, pero está seguro.',
          title: 'Sigue desbordado, pero está seguro',
          message:
            'Mantén el ambiente sencillo y supervisa. No añadas preguntas, explicaciones ni exigencias. Comprueba si tiene alguna necesidad sin atender.',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          label: 'Está empeorando.',
          title: 'Está empeorando',
          message:
            'Revisa inmediatamente su seguridad y posibles señales de malestar o lesión.',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          label: 'La situación terminó.',
          title: 'La situación terminó',
          message:
            'Cuando ambos estén recuperados, puedes revisar qué ocurrió para preparar mejor la próxima vez.',
          action: 'P3_CLOSE_OPTIONAL_ABC'
        }
      ]
    },
    abc: {
      invitationTitle: 'La situación terminó',
      invitationText:
        'Puedes revisar brevemente qué pasó para prepararte mejor la próxima vez.',
      declineText: 'SOS finalizado. Puedes volver cuando lo necesites.',
      savedText: 'Tu observación quedó registrada. Puedes consultarla después.',
      disclaimer:
        'Esta descripción puede ayudarte a identificar patrones si se repite; por sí sola no explica la función de la conducta.',
      q1: {
        id: 'abc1',
        title: '¿Qué estaba pasando antes?',
        multiple: false,
        options: [
          'Ruido o estímulos',
          'Petición o cambio de actividad',
          'Cansancio o malestar',
          'No podía expresar algo',
          'Otro',
          'No sé'
        ]
      },
      q2: {
        id: 'abc2',
        title: '¿Qué hizo exactamente?',
        multiple: true,
        otherOption: 'Otra conducta',
        options: [
          'Lloró',
          'Gritó',
          'Se tapó los oídos',
          'Se retiró',
          'Se quedó bloqueado',
          'Otra conducta'
        ]
      },
      q3: {
        id: 'abc3',
        title: '¿Qué ocurrió después?',
        multiple: true,
        options: [
          'Se redujeron estímulos',
          'Se suspendió la actividad',
          'Recibió ayuda',
          'Expresó una necesidad',
          'Recibió atención',
          'Otro'
        ]
      }
    }
  },

  // =========================================================================
  // SOS-04 · TIENE MUCHO MIEDO O ANGUSTIA
  // =========================================================================
  {
    id: 'SOS-04',
    code: 'SOS-04',
    title: 'Tiene mucho miedo o angustia',
    description:
      'Llora de miedo, se aferra al adulto, se paraliza o entra en pánico.',
    image: '/sos/sos_miedo.jpg',
    theme: {
      cardBg: '#F3F1FF',
      cardBorder: '#DFD8FE',
      accentText: '#5B21B6',
      badgeBg: '#EDE9FE'
    },
    p1: {
      question: '¿Tu hijo está seguro en este momento?',
      hint: 'Comprueba primero que no exista un peligro real ni signos físicos alarmantes.',
      options: [
        {
          code: 'A',
          label: 'Sí, tiene mucho miedo o angustia, pero está seguro.',
          responseMessage: 'Vamos a identificar qué le asustó para orientarte sin presionarlo.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          label: 'Pega, muerde o lanza objetos peligrosos.',
          responseMessage:
            'Protege a las personas y retira objetos peligrosos si es seguro hacerlo.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-02'
        },
        {
          code: 'C',
          label: 'Se golpea o se hace daño.',
          responseMessage: 'Prioriza evitar lesiones y mantenlo supervisado.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'D',
          label: 'Sale corriendo hacia un lugar peligroso.',
          responseMessage: 'Prioriza impedir la exposición al peligro y solicita apoyo.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-06'
        },
        {
          code: 'E',
          label: 'Hay peligro grave, síntomas médicos alarmantes o no puedo mantenerlo seguro.',
          responseMessage:
            'Solicita ayuda presencial inmediata o contacta los servicios de emergencia.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'medical'
        }
      ]
    },
    p2: {
      question: '¿Qué parecía asustarlo cuando empezó?',
      hint: 'Elige la opción más cercana a lo observado.',
      options: [
        {
          code: 'A',
          label: 'Tenía que separarse de mí o quedarse con otra persona.',
          routeTitle: 'Separación del cuidador'
        },
        {
          code: 'B',
          label: 'Había un ruido, un animal, una persona u otra situación que le asustó.',
          routeTitle: 'Algo del ambiente le asusta'
        },
        {
          code: 'C',
          label: 'Le pidieron enfrentar algo nuevo o que le daba miedo.',
          routeTitle: 'Actividad nueva o temida'
        },
        {
          code: 'D',
          label: 'Contó que algo malo podía pasar o estaba muy preocupado.',
          routeTitle: 'Preocupación por algo malo'
        },
        {
          code: 'E',
          label: 'No sé qué lo asustó o parece tener malestar físico.',
          routeTitle: 'No se identifica el motivo o hay malestar'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Separación del cuidador',
        doNow: [
          'Acércate y confirma quién estará con él; no lo dejes solo inesperadamente mientras está intensamente angustiado.',
          'Dale una explicación corta y concreta sobre quién lo cuidará y cuándo habrá un reencuentro comprensible para su edad.',
          'Si la separación puede esperar, prepara una transición breve y predecible cuando esté disponible; si es necesaria, coordina un relevo seguro con el adulto responsable.'
        ],
        canSay:
          'Estoy contigo ahora. [Nombre] te va a cuidar y volveré después de [momento concreto].',
        avoid:
          'Desaparecer sin avisar, ridiculizar el miedo, amenazar con irte o prolongar despedidas con negociaciones interminables.',
        skillToTeach:
          'Practica separaciones breves y predecibles en momentos tranquilos, reforzando aproximaciones pequeñas; ajusta el plan si la angustia es intensa o persistente.'
      },
      B: {
        code: 'B',
        title: 'Algo del ambiente le asusta',
        doNow: [
          'Comprueba que el estímulo o la situación no sea realmente peligrosa.',
          'Aumenta la distancia del estímulo o reduce temporalmente su intensidad; permite que se recupere sin obligarlo a acercarse.',
          'Ofrécele una elección sencilla de apoyo, como quedarse a tu lado o ir a un lugar tranquilo.'
        ],
        canSay: 'Eso te asustó. Estamos seguros aquí. Podemos alejarnos un poco.',
        avoid:
          'Obligarlo a tocar, mirar o acercarse a lo que teme, burlarse del miedo o dar garantías falsas.',
        skillToTeach:
          'En otro momento, planifica acercamientos graduales a estímulos seguros, con pasos tolerables y refuerzo del intento.'
      },
      C: {
        code: 'C',
        title: 'Actividad nueva o temida',
        doNow: [
          'Interrumpe la presión para completar la actividad mientras está intensamente angustiado.',
          'Muéstrale el primer paso de manera sencilla y permite observar antes de participar.',
          'Cuando responda, ofrécele intentar un paso pequeño y voluntario; reconoce el intento sin exigir que complete toda la actividad.'
        ],
        canSay: 'Ahora no tienes que hacerlo todo. Primero puedes mirar cómo lo hago.',
        avoid: 'Forzar, sujetar, comparar con otros niños o amenazar para conseguir que lo haga.',
        skillToTeach:
          'Planifica una progresión gradual de pasos para situaciones seguras y refuerza la participación, sin precipitarla.'
      },
      D: {
        code: 'D',
        title: 'Preocupación por algo malo',
        doNow: [
          'Escucha una frase sobre lo que teme, sin pedirle que repita muchas veces su preocupación.',
          'Dale información breve y verdadera sobre la seguridad presente; evita promesas que no puedes asegurar.',
          'Acompáñalo mientras disminuye la angustia y propón una actividad tranquila y conocida, sin exigir que deje de pensar en el miedo.'
        ],
        canSay:
          'Entiendo que te preocupa que pase algo malo. Ahora estoy aquí y vamos a comprobar qué es seguro.',
        avoid:
          'Interrogar repetidamente, ridiculizar el temor, discutir largas explicaciones o prometer que nunca ocurrirá nada malo.',
        skillToTeach:
          'En un momento tranquilo, enséñale a expresar la preocupación y pedir información o ayuda; planifica estrategias proporcionales al miedo.'
      },
      E: {
        code: 'E',
        title: 'No se identifica el motivo o hay malestar',
        doNow: [
          'Comprueba si hay dolor, enfermedad, hambre, cansancio, dificultad para respirar u otra necesidad.',
          'Reduce preguntas y estímulos mientras ofreces acompañamiento y observas señales de malestar.',
          'Si hay dolor importante, síntomas persistentes o señales físicas preocupantes, solicita valoración de salud.'
        ],
        canSay: 'No tienes que explicarlo ahora. Voy a comprobar qué necesitas.',
        avoid:
          'Suponer que busca atención, ignorar su angustia, imponer tiempo fuera o atribuir síntomas físicos a ansiedad sin revisarlos.',
        skillToTeach:
          'Cuando esté recuperado, practica una forma simple de señalar miedo, dolor o necesidad de ayuda.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      options: [
        {
          code: 'A',
          label: 'Está más tranquilo o empieza a responder.',
          title: 'Está más tranquilo o empieza a responder',
          message:
            'Dale tiempo para recuperarse. Cuando esté disponible, ayúdalo a expresar qué le asustó y a pedir apoyo.',
          action: 'P3_TEACH',
          allowPostCloseAbc: false
        },
        {
          code: 'B',
          label: 'Sigue muy asustado, pero está seguro.',
          title: 'Sigue muy asustado, pero está seguro',
          message:
            'Permanece disponible. Reduce preguntas y exigencias; comprueba de nuevo que no haya peligro ni una necesidad física.',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          label: 'Está empeorando.',
          title: 'Está empeorando',
          message:
            'Comprueba ahora su seguridad y si hay peligro real o síntomas físicos alarmantes.',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          label: 'La situación terminó.',
          title: 'La situación terminó',
          message:
            'Cuando ambos estén tranquilos, puedes revisar qué ocurrió para preparar apoyos para la próxima vez.',
          action: 'P3_CLOSE_OPTIONAL_ABC'
        }
      ]
    },
    abc: {
      invitationTitle: 'La situación terminó',
      invitationText:
        'Si quieres, revisemos qué observaste para reconocer situaciones similares.',
      declineText: 'SOS finalizado. Puedes volver cuando lo necesites.',
      savedText: 'Tu observación quedó registrada. Puedes consultarla después.',
      disclaimer:
        'Este registro describe lo observado; si se repite, podrá ayudarte a identificar patrones. No explica por sí solo la causa del miedo ni diagnostica ansiedad.',
      q1: {
        id: 'abc1',
        title: '¿Qué ocurrió antes?',
        multiple: false,
        options: [
          'Separación',
          'Ruido o estímulo',
          'Actividad nueva',
          'Preocupación verbalizada',
          'Otro',
          'No sé'
        ]
      },
      q2: {
        id: 'abc2',
        title: '¿Qué hizo tu hijo?',
        multiple: true,
        otherOption: 'Otra conducta',
        options: [
          'Lloró',
          'Se aferró al adulto',
          'Se quedó inmóvil',
          'Quiso retirarse',
          'Gritó',
          'Otra conducta'
        ]
      },
      q3: {
        id: 'abc3',
        title: '¿Qué ocurrió después?',
        multiple: true,
        options: [
          'Recibió acompañamiento',
          'Se alejó del estímulo',
          'La actividad se aplazó',
          'Permaneció con un adulto',
          'Recibió ayuda',
          'Otro'
        ]
      }
    }
  },

  // =========================================================================
  // SOS-05 · SE GOLPEA O SE HACE DAÑO
  // =========================================================================
  {
    id: 'SOS-05',
    code: 'SOS-05',
    title: 'Se golpea o se hace daño',
    description:
      'Se golpea la cabeza, se muerde o realiza conductas que pueden lesionarlo.',
    image: '/sos/sos_autolesion.jpg',
    theme: {
      cardBg: '#EEF8F2',
      cardBorder: '#CEEBD9',
      accentText: '#047857',
      badgeBg: '#D1FAE5'
    },
    p1: {
      question: '¿Qué está pasando ahora?',
      hint: 'Si hay lesión importante o peligro inmediato, solicita ayuda presencial de urgencia.',
      options: [
        {
          code: 'A',
          label: 'Ya no se está golpeando y no observo lesiones.',
          responseMessage:
            'Podemos continuar con la orientación. Si fue la primera vez o se repite, busca valoración profesional.',
          clinicalBanner:
            'Si fue la primera vez o la conducta se repite, se recomienda valoración profesional.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          label: 'Se está golpeando o mordiendo, pero puedo mantenerlo protegido.',
          responseMessage:
            'Primero protégelo. No continúes con el análisis hasta que haya dejado de golpearse y esté seguro.',
          action: 'SHOW_PROTECTION'
        },
        {
          code: 'C',
          label: 'Está lesionado, tiene síntomas preocupantes o no puedo mantenerlo seguro.',
          responseMessage:
            'Busca atención médica urgente. Si existe peligro inmediato o necesitas una respuesta de emergencia, contacta el servicio local de emergencias. No continúes el cuestionario.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'medical'
        },
        {
          code: 'D',
          label: 'Creo que tiene dolor, está enfermo o algo físico está provocando la conducta.',
          responseMessage:
            'Prioriza evaluar síntomas físicos y buscar atención médica oportuna.',
          action: 'SHOW_MEDICAL_TRIAGE'
        }
      ]
    },
    medicalTriage: {
      title: 'Comprobación prioritaria de síntomas',
      description:
        'Ante posible dolor, enfermedad o malestar físico, verifica primero si existen signos graves (lesión importante, sangrado, dificultad respiratoria, golpe en la cabeza con signos de alarma, alteración del estado de alerta o imposibilidad de protegerlo).',
      options: [
        {
          code: 'SEVERE',
          label: 'Sí, observo signos graves, lesión importante o no puedo protegerlo.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'medical'
        },
        {
          code: 'ACTIVE_SAFE',
          label: 'No hay signos graves, pero sigue golpeándose o mordiéndose.',
          action: 'SHOW_PROTECTION'
        },
        {
          code: 'CALM_SAFE',
          label: 'No hay signos graves y ya dejó de golpearse.',
          action: 'GO_P2',
          clinicalBanner:
            'Prioriza la valoración médica oportuna para descartar dolor o enfermedad.'
        }
      ]
    },
    protectionCard: {
      title: 'Primero: protégelo',
      doNow: [
        'Quédate con tu hijo y protege a las personas. Aleja objetos duros, cortantes o peligrosos si puedes hacerlo sin exponerte.',
        'Reduce la estimulación y suspende demandas no esenciales. Ofrécele un espacio despejado y seguro.',
        'Observa si se ha lesionado. Si no puedes protegerlo, aparece una lesión importante o síntomas de alarma, busca atención urgente.'
      ],
      canSay: 'Estoy aquí. Voy a ayudarte a estar seguro.',
      avoid:
        'No lo castigues, no lo aísles, no retires la atención como técnica y no intentes inmovilizarlo sin entrenamiento profesional.',
      afterNote:
        'Cuando esté seguro, busca orientación profesional para valorar los episodios y sus posibles causas.',
      safeButtonLabel: 'Ya está seguro',
      dangerButtonLabel: 'No puedo mantenerlo seguro'
    },
    p2: {
      question: '¿Qué pasó justo antes de que se golpeara o mordiera?',
      hint: 'La seguridad va primero. No necesitas saber la causa exacta.',
      options: [
        {
          code: 'A',
          label: 'Le negaron algo o terminó una actividad.',
          routeTitle: 'Límite o transición'
        },
        {
          code: 'B',
          label: 'Le pidieron hacer algo difícil o que no quería.',
          routeTitle: 'Demanda difícil o no deseada'
        },
        {
          code: 'C',
          label: 'Había mucho ruido, personas, luces u otros estímulos.',
          routeTitle: 'Ruido o sobrecarga ambiental'
        },
        {
          code: 'D',
          label: 'Parecía tener dolor, cansancio o malestar físico.',
          routeTitle: 'Dolor, cansancio o malestar físico'
        },
        {
          code: 'E',
          label: 'No sé qué ocurrió o no pudo expresar lo que necesitaba.',
          routeTitle: 'No sabe / dificultad para comunicar'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Límite o transición',
        doNow: [
          'Comprueba que está seguro y que no presenta lesiones.',
          'Mantén una respuesta breve y modifica el entorno para prevenir nuevos golpes; no discutas.',
          'No conviertas la autolesión en una negociación. Solicita valoración profesional si se repite.'
        ],
        canSay: 'Sé que querías seguir. Ahora voy a ayudarte a estar seguro.',
        avoid:
          'Ignorar la autolesión, devolver objetos automáticamente para detenerla o imponer tiempo fuera.',
        skillToTeach:
          'Enseñar a pedir ayuda, expresar una negativa o solicitar una alternativa mediante palabras, gestos o apoyos de comunicación.',
        clinicalAdvice:
          'Registra recurrencia y lesiones; busca valoración profesional para establecer las condiciones que desencadenan y mantienen la conducta.'
      },
      B: {
        code: 'B',
        title: 'Demanda difícil o no deseada',
        doNow: [
          'Suspende la exigencia mientras existe riesgo y prioriza la seguridad.',
          'Cuando esté recuperado, comprueba comprensión y dificultad de la tarea.',
          'Con apoyo profesional si se repite, ajusta la exigencia y enseña una manera de pedir ayuda o pausa.'
        ],
        canSay: 'Primero vamos a estar seguros. Después vemos cómo hacerlo con ayuda.',
        avoid:
          'Insistir en la orden durante los golpes o interpretar el episodio automáticamente como desobediencia.',
        skillToTeach:
          'Pedir una pausa o ayuda, e iniciar una tarea ajustada con apoyos graduales.',
        clinicalAdvice:
          'Valorar si el esfuerzo, la comunicación o la tarea están relacionados con los episodios.'
      },
      C: {
        code: 'C',
        title: 'Ruido o sobrecarga ambiental',
        doNow: [
          'Retira estímulos evitables y objetos que puedan producir lesiones.',
          'Reduce ruido, luces, personas y demandas no esenciales.',
          'Acompaña sin imponer contacto físico y observa si necesita valoración.'
        ],
        canSay: 'Vamos a un sitio más tranquilo. Estoy cerca.',
        avoid:
          'Forzar abrazos, contacto visual, explicaciones largas o exposición a estímulos durante la autolesión.',
        skillToTeach:
          'Enseñar a comunicar sobrecarga, pedir un descanso y usar apoyos ambientales anticipatorios.',
        clinicalAdvice:
          'Explorar patrones sensoriales y otras posibles causas; no atribuir todo a sensibilidad sensorial sin valoración.'
      },
      D: {
        code: 'D',
        title: 'Dolor, cansancio o malestar físico',
        doNow: [
          'Comprueba si hay lesión, enfermedad o señales de dolor y protege al niño.',
          'Reduce exigencias y atiende las necesidades básicas.',
          'Solicita evaluación médica; si hay signos de alarma o lesiones importantes, busca urgencias.'
        ],
        canSay: 'Parece que algo te molesta. Voy a buscar ayuda.',
        avoid:
          'Tratar la conducta como un desafío, ignorar el dolor o demorar la valoración por seguir instrucciones de la APP.',
        skillToTeach:
          'Enseñar señales o palabras para indicar dolor o malestar cuando sea posible.',
        clinicalAdvice:
          'Explorar dolor, sueño, enfermedad, molestias sensoriales y cambios recientes de comportamiento.'
      },
      E: {
        code: 'E',
        title: 'No sabe / dificultad para comunicar',
        doNow: [
          'Protege y reduce estímulos y demandas que no sean imprescindibles.',
          'Observa qué estaba ocurriendo sin hacer interpretaciones precipitadas.',
          'Busca evaluación profesional, sobre todo si es recurrente; registra solo hechos observables.'
        ],
        canSay: 'Estoy contigo. Vamos a buscar qué necesitas.',
        avoid:
          'Atribuir intención manipulativa, ignorar autolesiones o imponer consecuencias disciplinarias.',
        skillToTeach:
          'Enseñar comunicación funcional individualizada: pedir ayuda, descanso, atención o cambios mediante gestos, imágenes o palabras.',
        clinicalAdvice:
          'Requiere evaluación de posibles factores médicos, del desarrollo y funcionales.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      options: [
        {
          code: 'A',
          label: 'Ya está más tranquilo y está seguro.',
          title: 'Más tranquilo y seguro',
          message:
            'Permite que se recupere. Revisa si hay lesiones y busca orientación profesional si la conducta se repite.',
          action: 'P3_TEACH',
          allowPostCloseAbc: true
        },
        {
          code: 'B',
          label: 'Sigue intentando golpearse, pero puedo mantenerlo protegido.',
          title: 'Priorizar protección',
          message:
            'Sigue priorizando la seguridad y reduce estímulos o demandas. No lo dejes sin supervisión. Busca apoyo profesional inmediato si persiste.',
          action: 'P3_RETURN_PROTECTION'
        },
        {
          code: 'C',
          label: 'Está empeorando, se lesionó o ya no puedo protegerlo.',
          title: 'Atención presencial urgente',
          message:
            'Busca atención presencial urgente. Si hay peligro inmediato, contacta emergencias locales.',
          action: 'P3_URGENCY',
          urgencyVariant: 'medical'
        },
        {
          code: 'D',
          label: 'La situación terminó.',
          title: 'La situación terminó',
          message:
            'Comprueba que no haya lesiones. Considera valoración profesional, especialmente si fue intenso, nuevo o recurrente.',
          action: 'P3_CLOSE_OPTIONAL_ABC'
        }
      ]
    },
    abc: {
      invitationTitle: 'Opcional: registra lo que observaste',
      invitationText:
        'Solo después de que terminó el episodio. Esta observación no reemplaza la consulta profesional.',
      declineText: 'SOS finalizado sin registro. Puedes volver cuando lo necesites.',
      savedText: 'Tu observación quedó registrada. Puedes consultarla después.',
      disclaimer:
        'Esto describe lo ocurrido, no determina la causa ni la función. Estas conductas requieren valoración profesional para identificar necesidades médicas, del desarrollo y ambientales, y preparar un plan individual.',
      q1: {
        id: 'abc1',
        title: '¿Qué pasó justo antes?',
        multiple: false,
        options: [
          'Le negaron algo',
          'Terminó una actividad',
          'Le pidieron algo',
          'Mucho ruido o estímulos',
          'Dolor o malestar',
          'No lo sé'
        ]
      },
      q2: {
        id: 'abc2',
        title: '¿Qué hizo exactamente?',
        multiple: true,
        otherOption: 'Otra conducta',
        options: [
          'Se golpeó la cabeza',
          'Se mordió',
          'Se dio golpes en otra parte',
          'Otra conducta'
        ]
      },
      q3: {
        id: 'abc3',
        title: '¿Qué ocurrió inmediatamente después?',
        multiple: true,
        options: [
          'Se redujo la demanda',
          'Obtuvo atención',
          'Obtuvo un objeto',
          'Cambiamos de lugar',
          'Recibió ayuda',
          'Otra cosa'
        ]
      },
      q4: {
        id: 'abc4',
        title: '¿Hubo lesión?',
        multiple: false,
        medicalAlertOption: 'Sí, importante o no estoy seguro',
        medicalAlertMessage:
          'Si hubo lesión importante o no puedes valorar su gravedad, busca atención médica cuanto antes. Si hay signos de alarma, acude a urgencias.',
        options: ['No observé lesión', 'Sí, leve', 'Sí, importante o no estoy seguro']
      }
    }
  },

  // =========================================================================
  // SOS-06 · SALE CORRIENDO Y SE PONE EN PELIGRO
  // =========================================================================
  {
    id: 'SOS-06',
    code: 'SOS-06',
    title: 'Sale corriendo y se pone en peligro',
    description:
      'Se aleja inesperadamente, intenta escapar o corre hacia lugares peligrosos.',
    image: '/sos/sos_fuga.jpg',
    theme: {
      cardBg: '#FFF9EA',
      cardBorder: '#FBE8BD',
      accentText: '#B45309',
      badgeBg: '#FEF3C7'
    },
    p1: {
      question: '¿Dónde está tu hijo en este momento?',
      hint: 'Si hay peligro inmediato, proteger y pedir ayuda tiene prioridad.',
      options: [
        {
          code: 'A',
          label: 'Está conmigo y ahora está seguro.',
          responseMessage:
            'Vamos a revisar qué pudo desencadenar que saliera corriendo, para prevenirlo.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          label: 'Lo veo corriendo hacia un peligro.',
          responseMessage:
            'Actúa para impedir que llegue al peligro solo si puedes hacerlo sin exponerte. Pide ayuda inmediata a otro adulto. Si el riesgo es grave, contacta emergencias.',
          action: 'SHOW_PROTECTION'
        },
        {
          code: 'C',
          label: 'Lo perdí de vista o no sé dónde está.',
          responseMessage:
            'Inicia la búsqueda de inmediato y pide ayuda. Contacta los servicios de emergencia o autoridades locales sin esperar. Informa la última ubicación y los peligros cercanos, especialmente agua y vías.',
          action: 'SHOW_MISSING_CHILD'
        },
        {
          code: 'D',
          label: 'Está herido o cayó en una zona peligrosa.',
          responseMessage:
            'Solicita ayuda médica de emergencia. Evita moverlo si sospechas una lesión grave, salvo que sea imprescindible para apartarlo de un peligro inmediato.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'injury'
        }
      ]
    },
    protectionCard: {
      title: 'Lo veo corriendo hacia un peligro',
      doNow: [
        'Pide ayuda a otro adulto y mantén al niño a la vista.',
        'Si puedes protegerlo sin ponerte en peligro, impide que alcance la calle, el agua, la altura u otro riesgo.',
        'Si el peligro es grave o no puedes mantenerlo seguro, contacta emergencias de inmediato.'
      ],
      canSay:
        '«¡Alto! ¡Ven conmigo!» — solo si puede escucharte; no esperes una respuesta para actuar ante el peligro.',
      avoid:
        'Perseguirlo como un juego, castigarlo en medio del riesgo o exponerte a tráfico, agua o alturas para alcanzarlo.',
      safeButtonLabel: 'Está conmigo y seguro',
      missingButtonLabel: 'Lo perdí de vista',
      dangerButtonLabel: 'Está herido'
    },
    p2: {
      question: '¿Qué pasó justo antes de que saliera corriendo?',
      hint: 'Solo cuando tu hijo ya está localizado y seguro.',
      options: [
        {
          code: 'A',
          label: 'Quería llegar a algo o a un lugar.',
          routeTitle: 'Quería llegar a algo o a un lugar'
        },
        {
          code: 'B',
          label: 'Intentaba alejarse de una actividad o petición.',
          routeTitle: 'Intentaba alejarse de una actividad o petición'
        },
        {
          code: 'C',
          label: 'Había mucho ruido, gente o estímulos.',
          routeTitle: 'Había mucho ruido, gente o estímulos'
        },
        {
          code: 'D',
          label: 'Parecía juego, curiosidad o una carrera.',
          routeTitle: 'Parecía juego, curiosidad o una carrera'
        },
        {
          code: 'E',
          label: 'No sé qué ocurrió o no pudo explicarlo.',
          routeTitle: 'No sé qué ocurrió o no pudo explicarlo'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Quería llegar a algo o a un lugar',
        doNow: [
          'Mantén supervisión directa y evita que llegue solo a zonas peligrosas.',
          'Muéstrale cómo pedir ir a ese lugar o acceder al objeto acompañado.',
          'Antes de la próxima salida, anticipa dónde puede ir y cuándo debe darte la mano.'
        ],
        canSay: 'Quieres ir allá. Primero me das la mano y vamos juntos, si es seguro.',
        avoid:
          'Permitir acceso independiente a lugares peligrosos o depender solo de repetir "no corras".',
        skillToTeach:
          'Pedir acceso de forma funcional; esperar y desplazarse acompañado.'
      },
      B: {
        code: 'B',
        title: 'Intentaba alejarse de una actividad o petición',
        doNow: [
          'Comprueba que la actividad era adecuada a su capacidad.',
          'Cuando esté disponible, enséñale a pedir ayuda o una pausa breve.',
          'Practica volver acompañado y completar un paso accesible, reforzando esa respuesta.'
        ],
        canSay: 'Si necesitas parar, dime "pausa". No salgas solo; ven conmigo.',
        avoid:
          'Forzar la tarea mientras está alterado o retirar toda exigencia sin revisar por qué huyó.',
        skillToTeach: 'Pedir descanso o ayuda y volver de forma segura.'
      },
      C: {
        code: 'C',
        title: 'Había mucho ruido, gente o estímulos',
        doNow: [
          'Llévalo a una zona segura con menos estímulos.',
          'Reduce demandas mientras se recupera y mantén supervisión próxima.',
          'Acuerden una señal para pedir salir acompañado en futuras ocasiones.'
        ],
        canSay: 'Hay mucho ruido. Puedes decirme "quiero salir". Vamos juntos.',
        avoid: 'Exigir permanencia en un ambiente intolerable o impedir toda pausa.',
        skillToTeach: 'Comunicar sobrecarga y pedir salida acompañada.'
      },
      D: {
        code: 'D',
        title: 'Parecía juego, curiosidad o una carrera',
        doNow: [
          'Interrumpe el acceso a zonas peligrosas y supervisa de cerca.',
          'Practica "alto" y "ven" en un espacio seguro, como un juego breve con refuerzo inmediato.',
          'Anticipa las reglas de seguridad antes de salir.'
        ],
        canSay: 'En la calle caminamos juntos. Practiquemos "alto" aquí donde estamos seguros.',
        avoid:
          'Correr detrás como persecución divertida o practicar "alto" por primera vez frente al tráfico.',
        skillToTeach: 'Detenerse ante una señal y permanecer junto al adulto.'
      },
      E: {
        code: 'E',
        title: 'No sé qué ocurrió o no pudo explicarlo',
        doNow: [
          'Comprueba cansancio, dolor, miedo, necesidades de comunicación y elementos que atrajeron su atención.',
          'Mantén medidas de supervisión y barreras preventivas apropiadas.',
          'Observa antecedentes en próximos episodios seguros, sin atribuir intenciones.'
        ],
        canSay: 'No salgas solo. Si necesitas algo, ven a buscarme o muéstramelo.',
        avoid:
          'Etiquetarlo como desobediente o decidir una consecuencia sin comprender el episodio.',
        skillToTeach: 'Pedir ayuda, permanecer cerca y utilizar señales de seguridad.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      options: [
        {
          code: 'A',
          label: 'Está conmigo y está tranquilo.',
          title: 'Está conmigo y está tranquilo',
          message:
            'Ahora que está a salvo, puedes practicar una señal sencilla: detenerse, venir o pedir que lo acompañes.',
          action: 'P3_TEACH',
          allowPostCloseAbc: true
        },
        {
          code: 'B',
          label: 'Está conmigo, pero sigue intentando salir corriendo.',
          title: 'Aumentar supervisión y prevención',
          message:
            'Aumenta la supervisión y aléjalo del acceso a zonas peligrosas. Reduce estímulos o demandas que puedan estar provocando nuevas salidas.',
          action: 'P3_STAY',
          blockAbc: true
        },
        {
          code: 'C',
          label: 'Está empeorando o hay un peligro nuevo.',
          title: 'Priorizar la seguridad',
          message:
            'Vuelve a priorizar la seguridad. Si existe peligro grave o no puedes protegerlo, solicita ayuda de emergencia.',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          label: 'Lo perdí de vista o ya no sé dónde está.',
          title: 'Búsqueda inmediata · Extravío',
          message:
            'Inicia la búsqueda inmediata y solicita ayuda de emergencia o de las autoridades. No esperes para completar otras preguntas.',
          action: 'SHOW_MISSING_CHILD'
        }
      ]
    },
    abc: {
      invitationTitle: 'Entender qué pasó (opcional)',
      invitationText:
        'Solo cuando tu hijo ya está a salvo y el episodio ha terminado. Tu observación ayuda a prevenir futuras fugas.',
      declineText: 'SOS finalizado. Puedes volver cuando lo necesites.',
      savedText: 'Tu observación quedó registrada. Puedes consultarla después.',
      disclaimer:
        'Estas respuestas describen un episodio; no permiten establecer por sí solas su función. Una sola observación no indica por qué sucedió. Refuerza el plan de seguridad y observa si se repite.',
      preventionNote:
        'Asegura puertas y accesos apropiadamente, asigna supervisión responsable, anticipa transiciones y practica instrucciones de seguridad en lugares seguros.',
      repeatedEpisodeNote:
        'Si vuelve a salir corriendo o suele perderse, prepara un plan de seguridad con los adultos que lo cuidan y solicita valoración profesional.',
      q1: {
        id: 'abc1',
        title: '¿Qué ocurrió antes?',
        multiple: false,
        options: [
          'Quería ir a un lugar',
          'Le pidieron algo',
          'Mucho ruido o gente',
          'Estaba jugando',
          'No lo sé',
          'Otro'
        ]
      },
      q2: {
        id: 'abc2',
        title: '¿Qué hizo exactamente?',
        multiple: true,
        otherOption: 'Otra conducta',
        options: [
          'Corrió hacia una salida',
          'Se alejó del adulto',
          'Cruzó un límite de seguridad',
          'Se escondió',
          'Otra conducta'
        ]
      },
      q3: {
        id: 'abc3',
        title: '¿Qué pasó inmediatamente después?',
        multiple: true,
        options: [
          'Lo alcanzamos y protegimos',
          'Llegó al lugar que quería',
          'Se interrumpió la actividad',
          'Recibió ayuda',
          'No lo encontrábamos',
          'Otro resultado'
        ]
      }
    }
  }
];

export const SOS_BY_ID = SOS_SITUATIONS.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

export const getSosById = (sosId) => SOS_BY_ID[sosId] || null;

// ===========================================================================
// Motor determinista de transiciones (sin inferencias funcionales ni diagnósticos)
// ===========================================================================

export const resolveSosP1 = (sosId, optionCode, extra = {}) => {
  const sos = getSosById(sosId);
  if (!sos) return { error: 'INVALID_SOS' };

  const option = sos.p1.options.find((o) => o.code === optionCode);
  if (!option) return { error: 'INVALID_P1_OPTION' };

  // SOS-05 P1=D: Desambiguación clínica obligatoria de signos graves
  if (sosId === 'SOS-05' && optionCode === 'D') {
    if (extra.triageCode === 'SEVERE' || extra.hasSevereSigns === true) {
      return {
        action: 'SHOW_URGENCY',
        urgencyVariant: 'medical',
        sosId,
        option,
        message: SOS_EMERGENCY_CONFIG.medicalUrgencyMessage,
        allowP2: false,
        allowAbc: false
      };
    }
    if (extra.triageCode === 'ACTIVE_SAFE' || extra.stillActive === true) {
      return {
        action: 'SHOW_PROTECTION',
        sosId,
        option,
        message: option.responseMessage,
        allowP2: false,
        allowAbc: false
      };
    }
    if (extra.triageCode === 'CALM_SAFE' || extra.hasSevereSigns === false) {
      return {
        action: 'GO_P2',
        sosId,
        option,
        message: option.responseMessage,
        clinicalBanner: 'Prioriza la valoración médica oportuna para descartar dolor o enfermedad.',
        allowP2: true,
        allowAbc: false
      };
    }
    return {
      action: 'SHOW_MEDICAL_TRIAGE',
      sosId,
      option,
      message: option.responseMessage,
      allowP2: false,
      allowAbc: false
    };
  }

  if (option.action === 'REDIRECT_SOS') {
    return {
      action: 'REDIRECT_SOS',
      sosId,
      targetSosId: option.targetSosId,
      option,
      message: option.responseMessage,
      allowP2: false,
      allowAbc: false
    };
  }

  if (option.action === 'SHOW_URGENCY') {
    return {
      action: 'SHOW_URGENCY',
      sosId,
      option,
      urgencyVariant: option.urgencyVariant || 'general',
      message: option.responseMessage,
      allowP2: false,
      allowAbc: false
    };
  }

  if (option.action === 'SHOW_MISSING_CHILD') {
    return {
      action: 'SHOW_MISSING_CHILD',
      sosId,
      option,
      message: option.responseMessage,
      allowP2: false,
      allowAbc: false
    };
  }

  if (option.action === 'SHOW_PROTECTION') {
    return {
      action: 'SHOW_PROTECTION',
      sosId,
      option,
      message: option.responseMessage,
      allowP2: false,
      allowAbc: false
    };
  }

  return {
    action: 'GO_P2',
    sosId,
    option,
    message: option.responseMessage,
    safetyNote: option.safetyNote || null,
    clinicalBanner: option.clinicalBanner || null,
    allowP2: true,
    allowAbc: false
  };
};

export const resolveSosProtectionAction = (sosId, controlAction) => {
  const sos = getSosById(sosId);
  if (!sos || !sos.protectionCard) return { error: 'NO_PROTECTION_CARD' };

  if (controlAction === 'SAFE') {
    return {
      action: 'GO_P2',
      sosId,
      allowP2: true,
      allowAbc: false
    };
  }
  if (controlAction === 'MISSING' && sosId === 'SOS-06') {
    return {
      action: 'SHOW_MISSING_CHILD',
      sosId,
      message: SOS_EMERGENCY_CONFIG.missingChildMessage,
      allowP2: false,
      allowAbc: false
    };
  }
  return {
    action: 'SHOW_URGENCY',
    sosId,
    urgencyVariant: sosId === 'SOS-06' ? 'injury' : 'medical',
    message:
      sosId === 'SOS-06'
        ? SOS_EMERGENCY_CONFIG.injuryUrgencyMessage
        : SOS_EMERGENCY_CONFIG.medicalUrgencyMessage,
    allowP2: false,
    allowAbc: false
  };
};

export const resolveSosP2 = (sosId, routeCode) => {
  const sos = getSosById(sosId);
  if (!sos) return { error: 'INVALID_SOS' };

  const route = sos.routes[routeCode];
  if (!route) return { error: 'INVALID_P2_ROUTE' };

  return {
    action: 'SHOW_ORIENTATION',
    sosId,
    routeCode,
    route
  };
};

export const resolveSosP3 = (sosId, optionCode, routeCode = null) => {
  const sos = getSosById(sosId);
  if (!sos) return { error: 'INVALID_SOS' };

  const option = sos.p3.options.find((o) => o.code === optionCode);
  if (!option) return { error: 'INVALID_P3_OPTION' };

  const route = routeCode ? sos.routes[routeCode] || null : null;

  if (option.action === 'SHOW_MISSING_CHILD') {
    return {
      action: 'SHOW_MISSING_CHILD',
      sosId,
      option,
      message: option.message,
      allowAbc: false
    };
  }

  if (option.action === 'P3_URGENCY') {
    return {
      action: 'SHOW_URGENCY',
      sosId,
      option,
      urgencyVariant: option.urgencyVariant || 'medical',
      message: option.message,
      allowAbc: false
    };
  }

  if (option.action === 'P3_RETURN_PROTECTION') {
    return {
      action: 'P3_RETURN_PROTECTION',
      sosId,
      option,
      message: option.message,
      allowAbc: false
    };
  }

  if (option.action === 'P3_RECHECK_P1') {
    return {
      action: 'P3_RECHECK_P1',
      sosId,
      option,
      message: option.message,
      forceP1: true,
      allowAbc: false
    };
  }

  if (option.action === 'P3_TEACH') {
    return {
      action: 'P3_TEACH',
      sosId,
      option,
      route,
      skillToTeach: route?.skillToTeach || null,
      message: option.message,
      extraGuidance: option.extraGuidance || null,
      allowPostCloseAbc: Boolean(option.allowPostCloseAbc),
      allowAbcDirectly: false
    };
  }

  if (option.action === 'P3_STAY') {
    return {
      action: 'P3_STAY',
      sosId,
      option,
      route,
      message: option.message,
      allowAbc: false
    };
  }

  return {
    action: 'P3_CLOSE_OPTIONAL_ABC',
    sosId,
    option,
    message: option.message,
    allowAbc: true
  };
};

// ===========================================================================
// Reglas del registro ABC posterior (opcional y estrictamente descriptivo)
// ===========================================================================

export const isAbcAllowedInStage = (stage, sosId = null, p3Code = null) => {
  if (stage === 'P3_CLOSE_OPTIONAL_ABC') return true;
  if (stage === 'P3_TEACH' && (sosId === 'SOS-01' || sosId === 'SOS-05' || sosId === 'SOS-06') && p3Code === 'A') {
    return true;
  }
  return false;
};

export const toggleAbcMultiSelection = (currentValues, option, exclusiveOption = null) => {
  const list = Array.isArray(currentValues) ? [...currentValues] : [];
  const exists = list.includes(option);

  if (exists) {
    return list.filter((item) => item !== option);
  }

  // Si se elige la opción excluyente (p. ej. "No sé" en SOS-01 ABC-3), limpia todas las demás
  if (exclusiveOption && option === exclusiveOption) {
    return [exclusiveOption];
  }

  // Si ya estaba marcada la opción excluyente y se elige otra, desactiva la excluyente
  const cleaned = exclusiveOption ? list.filter((item) => item !== exclusiveOption) : list;
  return [...cleaned, option];
};

export const buildSosAbcSummary = (sosId, answers = {}) => {
  const sos = getSosById(sosId);
  if (!sos) return null;

  const before = answers.abc1 || 'No especificado';
  const duringList = Array.isArray(answers.abc2) ? answers.abc2 : [];
  const duringOther = (answers.abc2Other || '').trim();
  const duringFormatted = duringList.map((item) =>
    item === 'Otra conducta' && duringOther ? `Otra conducta (${duringOther})` : item
  );
  const during = duringFormatted.length > 0 ? duringFormatted.join(', ') : 'No especificado';

  const afterList = Array.isArray(answers.abc3) ? answers.abc3 : [];
  const after = afterList.length > 0 ? afterList.join(', ') : 'No especificado';

  const injury = sos.abc.q4 ? answers.abc4 || 'No especificado' : null;
  const hasPriorityMedicalWarning = Boolean(
    sos.abc.q4 && injury === sos.abc.q4.medicalAlertOption
  );

  let narrative = `Antes ocurrió: ${before}. Durante el episodio observaste: ${during}. Después ocurrió: ${after}.`;
  if (sosId === 'SOS-01') {
    narrative = `Antes: ${before}. Tu hijo: ${during}. Después: ${after}. Observar lo que pasa en varias ocasiones puede ayudarte a identificar patrones y prevenir situaciones difíciles.`;
  } else if (sosId === 'SOS-05') {
    narrative = `Antes ocurrió: ${before}. Durante el episodio observaste: ${during}. Después pasó: ${after}. Sobre lesiones reportaste: ${injury}.`;
  } else if (sosId === 'SOS-06') {
    narrative = `Antes ocurrió: ${before}. Durante el episodio observaste: ${during}. Después sucedió: ${after}. Estas observaciones pueden ayudarte a reconocer patrones si vuelve a ocurrir.`;
  }

  return {
    sosId,
    sosTitle: sos.title,
    before,
    during,
    duringList: duringFormatted,
    after,
    afterList,
    injury,
    hasPriorityMedicalWarning,
    priorityMedicalWarning: hasPriorityMedicalWarning ? sos.abc.q4.medicalAlertMessage : null,
    narrative,
    disclaimer: sos.abc.disclaimer,
    preventionNote: sos.abc.preventionNote || null,
    repeatedEpisodeNote: sos.abc.repeatedEpisodeNote || null
  };
};
