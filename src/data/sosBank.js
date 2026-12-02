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
      hint: 'Elige la opción que mejor describa lo que está pasando ahora.',
      rememberText:
        'Si existe un riesgo serio para su seguridad o la de otras personas, busca ayuda presencial inmediata.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Sí, está seguro',
          label: 'Sí, llora o grita, pero no se está lastimando.',
          image: '/sos/sos1/p1_seguro.png',
          cardBg: '#FDECF6',
          cardBorder: '#F7D2E8',
          responseMessage: 'Puedes continuar. Vamos a identificar qué ocurrió.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          shortTitle: 'Está pegando o lanzando objetos',
          label: 'Está pegando, mordiendo o lanzando objetos peligrosos.',
          image: '/sos/sos1/p1_agresion.png',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4',
          responseMessage:
            'Primero protege a las personas y retira los objetos peligrosos si puedes hacerlo con seguridad.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-02'
        },
        {
          code: 'C',
          shortTitle: 'Se está haciendo daño',
          label: 'Se está golpeando o haciendo daño.',
          image: '/sos/sos1/p1_autolesion.png',
          cardBg: '#EBF5FE',
          cardBorder: '#CCE5FC',
          responseMessage: 'Prioriza evitar lesiones. No lo dejes sin supervisión.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'D',
          shortTitle: 'Hay un peligro grave',
          label: 'No puedo mantenerlo seguro o existe peligro grave.',
          image: '/sos/sos1/p1_peligro.png',
          cardBg: '#F0F9F4',
          cardBorder: '#CDECD9',
          responseMessage:
            'Busca ayuda presencial inmediata o contacta los servicios de emergencia.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'general'
        }
      ]
    },
    p2: {
      question: '¿Qué pasó justo antes?',
      hint: 'Elige la opción que mejor describe lo que pasó antes de la pataleta.',
      rememberText:
        'No necesitas saber la causa exacta para recibir ayuda. Elige la opción que más se parezca a lo que observaste.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Le dije que no',
          label: 'Le dije que no podía tener algo.',
          routeTitle: 'Le negaron algo',
          image: '/sos/sos1/p2_no.png',
          cardBg: '#FDEBF4',
          cardBorder: '#F7D2E6'
        },
        {
          code: 'B',
          shortTitle: 'Tuvo que terminar algo',
          label: 'Le dije que debía terminar una actividad.',
          routeTitle: 'Debe terminar una actividad',
          image: '/sos/sos1/p2_terminar.png',
          cardBg: '#FCF2EC',
          cardBorder: '#F8DBC9'
        },
        {
          code: 'C',
          shortTitle: 'Le pedí que hiciera algo',
          label: 'Le pedí que hiciera algo.',
          routeTitle: 'Le pidieron hacer algo',
          image: '/sos/sos1/p2_pedi.png',
          cardBg: '#E8F3FE',
          cardBorder: '#C7E2FC'
        },
        {
          code: 'D',
          shortTitle: 'No estoy seguro',
          label: 'No sé qué la provocó.',
          routeTitle: 'No identifica qué ocurrió',
          image: '/sos/sos1/p2_nose.png',
          cardBg: '#EDF9F3',
          cardBorder: '#C7ECD9'
        },
        {
          code: 'E',
          shortTitle: 'Parece malestar o sobrecarga',
          label: 'Parece tener dolor, mucho miedo o estar sobrecargado.',
          routeTitle: 'Dolor, miedo o sobrecarga',
          image: '/sos/sos1/p2_malestar.png',
          cardBg: '#E9EDFE',
          cardBorder: '#CFD7FC'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Le negaron algo',
        situationHeadline: 'Le dijiste que no podía tener algo.',
        heroImage: '/sos/sos1/p1_seguro.png',
        doNow: [
          'Mantén el límite razonable. No entregues lo que negaste solo para detener los gritos.',
          'Evita discutir o negociar repetidamente. Permanece cerca y disponible.',
          'Atiende y reconoce cualquier forma apropiada de pedir, aunque la respuesta siga siendo no.'
        ],
        doNowStructured: [
          {
            heading: 'Mantén el límite razonable.',
            detail: 'No entregues lo que negaste solo para detener los gritos.'
          },
          {
            heading: 'Evita discutir o negociar repetidamente.',
            detail: 'Permanece cerca y disponible.'
          },
          {
            heading: 'Atiende una forma apropiada de pedir.',
            detail: 'Reconócela cuando aparezca, aunque la respuesta siga siendo no.'
          }
        ],
        canSay: 'Sé que lo quieres. Ahora no puedes tenerlo. Puedes pedirme otra cosa.',
        avoid:
          'Cambiar el límite únicamente por los gritos, amenazar o dejar de atender sus necesidades.',
        avoidItems: [
          'Cambiar el límite únicamente por los gritos.',
          'Amenazar, discutir o negociar repetidamente.',
          'Dejar de atender sus necesidades.'
        ],
        skillToTeach:
          'Pedir adecuadamente y aceptar una alternativa: practicar una petición breve y reconocerla sin prometer que obtendrá todo lo que pide.',
        p3ARemember:
          'Cuando esté disponible, practica: «Quiero otra cosa» o «¿Me ayudas?». Reconoce la petición, aunque el límite siga siendo no.'
      },
      B: {
        code: 'B',
        title: 'Debe terminar una actividad',
        situationHeadline: 'Le dijiste que debía terminar una actividad.',
        heroImage: '/sos/sos1/p1_seguro.png',
        doNow: [
          'Mantén el cierre de la actividad si es necesario y razonable.',
          'Indica brevemente qué viene después. No reinicies la actividad solo para detener la protesta.',
          'Cuando pueda participar, ayúdalo a hacer el primer paso de la transición y reconócelo.'
        ],
        doNowStructured: [
          {
            heading: 'Mantén el cierre de la actividad.',
            detail: 'Sostén el cierre si es necesario y razonable.'
          },
          {
            heading: 'Indica brevemente qué viene después.',
            detail: 'No reinicies la actividad solo para detener la protesta.'
          },
          {
            heading: 'Acompaña el primer paso.',
            detail: 'Cuando pueda participar, ayúdalo a iniciar la transición y reconócelo.'
          }
        ],
        canSay: 'El juego terminó. Ahora guardamos. Te ayudo con el primero.',
        avoid:
          'Dar repetidamente más tiempo por los gritos, discutir o exigir que haga toda la transición mientras está desbordado.',
        avoidItems: [
          'Dar repetidamente más tiempo por los gritos.',
          'Discutir o alargar las explicaciones.',
          'Exigir toda la transición mientras está desbordado.'
        ],
        skillToTeach:
          'Transiciones y seguimiento de instrucciones: practicar terminar, guardar y comenzar la actividad siguiente con apoyos.',
        p3ARemember:
          'Cuando esté disponible, practica terminar una actividad corta, guardar juntos y pasar a la siguiente con reconocimiento inmediato.'
      },
      C: {
        code: 'C',
        title: 'Le pidieron hacer algo',
        situationHeadline: 'Le pediste que hiciera algo.',
        heroImage: '/sos/sos1/p1_seguro.png',
        doNow: [
          'Comprueba que entiende la petición y que puede realizarla.',
          'Si está muy alterado, reduce temporalmente la exigencia hasta que pueda participar.',
          'Después, presenta un solo paso, ofrece ayuda para iniciarlo y reconoce el intento.'
        ],
        doNowStructured: [
          {
            heading: 'Comprueba que entiende la petición.',
            detail: 'Verifica también que puede realizarla en este momento.'
          },
          {
            heading: 'Reduce temporalmente la exigencia.',
            detail: 'Si está muy alterado, baja el ritmo hasta que pueda participar.'
          },
          {
            heading: 'Presenta un solo paso con ayuda.',
            detail: 'Ofrécele apoyo para iniciarlo y reconoce el intento.'
          }
        ],
        canSay: 'Vamos con una parte. Pon este bloque en la caja. Yo te ayudo a empezar.',
        avoid:
          'Repetir órdenes, aumentar el volumen, amenazar o exigir una tarea que supera sus capacidades.',
        avoidItems: [
          'Repetir órdenes o aumentar el volumen.',
          'Amenazar con consecuencias durante la protesta.',
          'Exigir una tarea que supera sus capacidades.'
        ],
        skillToTeach:
          'Inicio de tareas y petición de ayuda: enseñar a realizar el primer paso o pedir apoyo en vez de abandonar o protestar.',
        p3ARemember:
          'Cuando esté disponible, practica pedir «ayúdame» o comenzar por un solo paso pequeño y reconoce su intento.'
      },
      D: {
        code: 'D',
        title: 'No identifica qué ocurrió',
        situationHeadline: 'No lograste identificar qué la provocó.',
        heroImage: '/sos/sos1/p1_seguro.png',
        doNow: [
          'Comprueba si necesita descansar, comer, ir al baño o recibir atención por algún malestar.',
          'Reduce las palabras y las exigencias mientras observas cómo responde.',
          'Cuando esté disponible, retoma una actividad sencilla sin imponer una consecuencia por una causa desconocida.'
        ],
        doNowStructured: [
          {
            heading: 'Comprueba necesidades básicas.',
            detail: 'Revisa descanso, hambre, baño o señales de algún malestar.'
          },
          {
            heading: 'Reduce palabras y exigencias.',
            detail: 'Observa con calma cómo responde mientras lo acompañas.'
          },
          {
            heading: 'Retoma una actividad sencilla.',
            detail: 'No impongas consecuencias por una causa que aún no identificas.'
          }
        ],
        canSay: 'Estoy aquí. Vamos a ver qué necesitas.',
        avoid:
          'Suponer que está manipulando, castigarlo o ignorar una necesidad que aún no se ha identificado.',
        avoidItems: [
          'Suponer que está manipulando.',
          'Castigarlo sin comprender qué ocurrió.',
          'Ignorar una necesidad que aún no se ha identificado.'
        ],
        skillToTeach:
          'Comunicar necesidades: enseñar palabras, gestos o señales sencillas para expresar malestar y pedir apoyo.',
        p3ARemember:
          'Cuando esté tranquilo, practica palabras, gestos o señales sencillas para expresar malestar y pedir apoyo.'
      },
      E: {
        code: 'E',
        title: 'Dolor, miedo o sobrecarga',
        situationHeadline: 'Parece tener dolor, mucho miedo o estar sobrecargado.',
        heroImage: '/sos/sos1/p1_seguro.png',
        doNow: [
          'Comprueba qué puede estar causando el malestar y prioriza atenderlo.',
          'Reduce estímulos o demandas que lo estén intensificando; ofrece acompañamiento sin forzar contacto.',
          'Si sospechas una enfermedad, lesión o dolor importante, busca valoración médica.'
        ],
        doNowStructured: [
          {
            heading: 'Prioriza atender el malestar.',
            detail: 'Comprueba qué puede estar causando dolor, miedo o sobrecarga.'
          },
          {
            heading: 'Reduce estímulos y demandas.',
            detail: 'Ofrece acompañamiento cercano sin forzar el contacto físico.'
          },
          {
            heading: 'Busca valoración médica si corresponde.',
            detail: 'Especialmente si sospechas enfermedad, lesión o dolor importante.'
          }
        ],
        canSay: 'Veo que algo te molesta. Voy a ayudarte.',
        avoid:
          'Ignorar el malestar, imponer tiempo fuera o insistir en el cumplimiento durante una desregulación intensa.',
        avoidItems: [
          'Ignorar el malestar o la sobrecarga.',
          'Imponer tiempo fuera o aislamiento.',
          'Insistir en cumplir órdenes durante una desregulación intensa.'
        ],
        skillToTeach:
          'Comunicación de malestar y solicitud de ayuda; practicar solo cuando se haya recuperado.',
        p3ARemember:
          'Solo cuando se haya recuperado por completo, practica una señal sencilla para avisar que algo le duele, le asusta o lo sobrecarga.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      subtitle: 'Selecciona la opción que mejor describe lo que está ocurriendo.',
      options: [
        {
          code: 'A',
          stepTag: 'A · MÁS TRANQUILO',
          label: 'Está más tranquilo.',
          title: 'Está más tranquilo.',
          avatarImage: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          message:
            'Dale un momento para recuperarse. Cuando esté disponible, enséñale a pedir o aceptar una alternativa sin gritar.',
          rememberAfter:
            'Cuando esté disponible, practica una petición breve o aceptar una alternativa. Reconoce la petición, aunque el límite siga siendo no.',
          primaryCtaLabel: 'Ver qué habilidad enseñarle',
          action: 'P3_TEACH',
          allowPostCloseAbc: true
        },
        {
          code: 'B',
          stepTag: 'B · SIGUE IGUAL',
          label: 'Sigue llorando o protestando, pero está seguro.',
          title: 'Sigue llorando o protestando, pero está seguro.',
          avatarImage: '/sos/sos1/p3_sigue.png',
          cardBg: '#FEF7EA',
          cardBorder: '#FAE2B8',
          message:
            'No necesitas cambiar la estrategia solo porque siga llorando. Mantén una respuesta breve, verifica sus necesidades y permanece disponible.',
          rememberAfter:
            'Si empieza a comunicarse adecuadamente, responde a esa petición. No exijas que deje de llorar por completo.',
          primaryCtaLabel: 'Volver a la orientación',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          stepTag: 'C · EMPEORA',
          label: 'Está empeorando.',
          title: 'Está empeorando.',
          avatarImage: '/sos/sos1/p3_empeora.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          message:
            'Comprueba nuevamente su seguridad y si hay dolor, miedo, sobrecarga o alguna necesidad sin atender. Si hay riesgo de daño, prioriza la protección.',
          rememberAfter:
            'Si aparece peligro, prioriza protegerlo. Vuelve a comprobar su seguridad antes de retomar cualquier orientación.',
          primaryCtaLabel: 'Comprobar seguridad',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          stepTag: 'D · TERMINÓ',
          label: 'La situación terminó.',
          title: 'La situación terminó.',
          avatarImage: '/sos/sos1/p3_termino.png',
          cardBg: '#EEE9FD',
          cardBorder: '#D5C7FA',
          message:
            'Cuando ambos estén tranquilos, puedes revisar qué ocurrió para preparar mejor la próxima vez.',
          rememberAfter:
            'No es necesario completar un registro para cerrar SOS. Si deseas observar patrones, responde el ABC opcional.',
          primaryCtaLabel: 'Entender qué pasó · opcional',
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
      rememberText:
        'Separa a las personas y retira objetos peligrosos solo si puedes hacerlo sin exponerte. Si hay lesión importante o peligro grave, busca ayuda presencial inmediata.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Puedo mantener a todos seguros',
          label: 'Pega, muerde o lanza cosas, pero puedo mantener a todos seguros.',
          image: '/sos/sos1/p1_agresion.png',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4',
          responseMessage:
            'Separa a las personas y retira objetos peligrosos si puedes hacerlo sin exponerte. Usa pocas palabras.',
          safetyNote: 'Continúa solo cuando la agresión se haya interrumpido y todos estén seguros.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          shortTitle: 'Se está haciendo daño',
          label: 'Se está haciendo daño a sí mismo.',
          image: '/sos/sos1/p1_autolesion.png',
          cardBg: '#EBF5FE',
          cardBorder: '#CCE5FC',
          responseMessage: 'Prioriza evitar lesiones y mantén la supervisión.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'C',
          shortTitle: 'Corre hacia un peligro',
          label: 'Está corriendo hacia un lugar peligroso o ha escapado.',
          image: '/sos/sos_fuga.jpg',
          cardBg: '#FFF9EA',
          cardBorder: '#FBE8BD',
          responseMessage:
            'Prioriza localizarlo y mantenerlo fuera de peligro. Solicita ayuda presencial si es necesario.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-06'
        },
        {
          code: 'D',
          shortTitle: 'Hay peligro grave o lesión',
          label: 'Hay un peligro grave, una lesión importante o no puedo mantener la seguridad.',
          image: '/sos/sos1/p1_peligro.png',
          cardBg: '#F0F9F4',
          cardBorder: '#CDECD9',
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
      rememberText:
        'No necesitas saber la causa exacta para actuar con seguridad. Elige lo más parecido a lo que observaste.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Pelea por un objeto o turno',
          label: 'Otro niño tomó algo o hubo una pelea por un objeto.',
          routeTitle: 'Conflicto por un objeto o turno',
          iconBadge: 'conflict_toy',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4'
        },
        {
          code: 'B',
          shortTitle: 'Le dije que no',
          label: 'Le negué algo que quería.',
          routeTitle: 'Le negaron algo',
          image: '/sos/sos1/p2_no.png',
          cardBg: '#FDEBF4',
          cardBorder: '#F7D2E6'
        },
        {
          code: 'C',
          shortTitle: 'Le pedí algo o debía terminar',
          label: 'Le pedí que hiciera algo o que terminara una actividad.',
          routeTitle: 'Demanda o final de actividad',
          image: '/sos/sos1/p2_pedi.png',
          cardBg: '#E8F3FE',
          cardBorder: '#C7E2FC'
        },
        {
          code: 'D',
          shortTitle: 'Miedo, dolor o sobrecarga',
          label: 'Parecía asustado, con dolor o muy sobrecargado.',
          routeTitle: 'Malestar, miedo o sobrecarga',
          image: '/sos/sos1/p2_malestar.png',
          cardBg: '#E9EDFE',
          cardBorder: '#CFD7FC'
        },
        {
          code: 'E',
          shortTitle: 'No estoy seguro',
          label: 'No sé qué ocurrió antes.',
          routeTitle: 'No se conoce el antecedente',
          image: '/sos/sos1/p2_nose.png',
          cardBg: '#EDF9F3',
          cardBorder: '#C7ECD9'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Conflicto por un objeto o turno',
        situationHeadline: 'Hubo una pelea por un objeto o un turno.',
        heroImage: '/sos/sos1/p1_agresion.png',
        doNow: [
          'Separa a los niños y retira temporalmente el objeto en disputa si hacerlo es seguro.',
          'Di el límite una sola vez y evita decidir culpables mientras están alterados.',
          'Cuando puedan participar, organiza un turno breve y reconoce cuando pidan o esperen sin agredir.'
        ],
        doNowStructured: [
          {
            heading: 'Separa y retira el objeto en disputa.',
            detail: 'Separa a los niños y guarda temporalmente el objeto si hacerlo es seguro.'
          },
          {
            heading: 'Di el límite una sola vez.',
            detail: 'Evita decidir culpables o discutir mientras están alterados.'
          },
          {
            heading: 'Organiza un turno cuando puedan participar.',
            detail: 'Reconoce de inmediato cuando pidan o esperen sin agredir.'
          }
        ],
        canSay: 'No voy a dejar que se golpeen. Primero nos separamos; después vemos los turnos.',
        avoid:
          'Obligar a compartir mientras se agreden, discutir quién empezó, exigir disculpas inmediatas o regañar extensamente.',
        avoidItems: [
          'Obligar a compartir mientras se agreden.',
          'Discutir quién empezó o exigir disculpas inmediatas.',
          'Regañar extensamente durante la crisis.'
        ],
        skillToTeach: 'Pedir un turno, esperar con apoyo y comunicar desacuerdo sin agredir.',
        p3ARemember:
          'Cuando estén tranquilos, practica turnos breves y reconoce inmediatamente cuando pida o espere sin agredir.'
      },
      B: {
        code: 'B',
        title: 'Le negaron algo',
        situationHeadline: 'Le negaste algo que quería.',
        heroImage: '/sos/sos1/p1_agresion.png',
        doNow: [
          'Protege a las personas y aparta objetos que puedan lastimar.',
          'Mantén el límite razonable sin entregar lo negado solo para detener los golpes.',
          'Cuando ya no haya agresión, responde a una petición apropiada y enseña una alternativa posible.'
        ],
        doNowStructured: [
          {
            heading: 'Protege a las personas y aparta riesgos.',
            detail: 'Retira objetos que puedan lastimar si es seguro hacerlo.'
          },
          {
            heading: 'Mantén el límite razonable.',
            detail: 'No entregues lo negado solo para detener los golpes.'
          },
          {
            heading: 'Responde a una petición apropiada.',
            detail: 'Cuando ya no haya agresión, enseña y ofrece una alternativa posible.'
          }
        ],
        canSay: 'No voy a permitir que pegues. Eso no está disponible. Puedes pedir otra cosa.',
        avoid: 'Ceder para detener la agresión, amenazar, golpear o aislarlo como castigo.',
        avoidItems: [
          'Ceder solo para detener la agresión.',
          'Amenazar o responder con golpes.',
          'Aislarlo como castigo.'
        ],
        skillToTeach:
          'Pedir algo de manera adecuada, tolerar un no progresivamente y escoger una alternativa.',
        p3ARemember:
          'Cuando esté disponible, practica pedir otra opción y reconoce enseguida cada intento sin agresión.'
      },
      C: {
        code: 'C',
        title: 'Demanda o final de actividad',
        situationHeadline: 'Le pediste hacer algo o terminar una actividad.',
        heroImage: '/sos/sos1/p1_agresion.png',
        doNow: [
          'Interrumpe el riesgo y comprueba si la exigencia está dentro de sus capacidades.',
          'Reduce palabras; pausa temporalmente una exigencia no esencial si el niño está desbordado.',
          'Cuando vuelva a estar disponible, presenta un paso alcanzable, ofrece ayuda y reconoce el inicio sin agredir.'
        ],
        doNowStructured: [
          {
            heading: 'Interrumpe el riesgo y evalúa la exigencia.',
            detail: 'Comprueba si lo que pediste está dentro de sus capacidades.'
          },
          {
            heading: 'Reduce palabras y haz una pausa breve.',
            detail: 'Pausa temporalmente una exigencia no esencial si está desbordado.'
          },
          {
            heading: 'Retoma con un paso alcanzable.',
            detail: 'Cuando esté disponible, ofrece ayuda y reconoce que inicie sin agredir.'
          }
        ],
        canSay: 'No voy a dejar que golpees. Cuando estés listo, empezamos juntos con una parte.',
        avoid:
          'Exigir cumplimiento durante la agresión, repetir órdenes o retirar permanentemente toda demanda sin revisar su dificultad.',
        avoidItems: [
          'Exigir cumplimiento durante la agresión.',
          'Repetir órdenes sin pausa.',
          'Retirar toda demanda sin revisar su dificultad.'
        ],
        skillToTeach:
          'Pedir ayuda o pausa, empezar por un paso pequeño y terminar gradualmente con apoyos.',
        p3ARemember:
          'Practica en calma cómo decir «ayuda» o «pausa» y empezar por el primer paso de una tarea.'
      },
      D: {
        code: 'D',
        title: 'Malestar, miedo o sobrecarga',
        situationHeadline: 'Parecía asustado, con dolor o muy sobrecargado.',
        heroImage: '/sos/sos1/p1_agresion.png',
        doNow: [
          'Aleja a las personas del alcance de los golpes y retira objetos peligrosos.',
          'Identifica y reduce estímulos o demandas que aumenten el malestar; no fuerces contacto.',
          'Si sospechas dolor, lesión o enfermedad relevante, solicita valoración médica.'
        ],
        doNowStructured: [
          {
            heading: 'Aleja personas y objetos peligrosos.',
            detail: 'Asegura primero que nadie quede al alcance de golpes.'
          },
          {
            heading: 'Reduce estímulos y demandas.',
            detail: 'Baja el malestar en el ambiente sin forzar contacto físico.'
          },
          {
            heading: 'Busca valoración médica si corresponde.',
            detail: 'Si sospechas dolor, lesión o enfermedad relevante, pide atención.'
          }
        ],
        canSay: 'Voy a mantenernos seguros. Podemos ir a un lugar más tranquilo.',
        avoid:
          'Aplicar ignorar, tiempo fuera o consecuencias disciplinarias mientras hay dolor, miedo o sobrecarga.',
        avoidItems: [
          'Ignorar la agresión o retirar la supervisión.',
          'Aplicar tiempo fuera o aislamiento.',
          'Imponer castigos mientras hay dolor, miedo o sobrecarga.'
        ],
        skillToTeach:
          'Comunicar malestar, pedir espacio o ayuda y usar apoyos de regulación cuando esté recuperado.',
        p3ARemember:
          'Cuando se haya recuperado, practica una señal sencilla para pedir espacio o avisar que algo le molesta.'
      },
      E: {
        code: 'E',
        title: 'No se conoce el antecedente',
        situationHeadline: 'No lograste identificar qué ocurrió antes.',
        heroImage: '/sos/sos1/p1_agresion.png',
        doNow: [
          'Separa a las personas en riesgo y retira objetos peligrosos si es seguro.',
          'Disminuye la interacción verbal y observa si hay cansancio, dolor, saturación o una necesidad no atendida.',
          'Cuando esté disponible, enseña una forma sencilla de pedir ayuda; observa futuros episodios antes de atribuir una causa.'
        ],
        doNowStructured: [
          {
            heading: 'Separa y protege primero.',
            detail: 'Aparta a las personas en riesgo y retira objetos peligrosos si es seguro.'
          },
          {
            heading: 'Habla menos y observa necesidades.',
            detail: 'Revisa si hay cansancio, dolor, saturación o una necesidad sin atender.'
          },
          {
            heading: 'Enseña a pedir ayuda después.',
            detail: 'Observa futuros episodios antes de atribuir una causa.'
          }
        ],
        canSay: 'Voy a protegernos. Cuando puedas, te ayudaré a pedir lo que necesitas.',
        avoid:
          'Afirmar que agrede por manipulación, castigarlo sin entender la situación o retirar la supervisión.',
        avoidItems: [
          'Afirmar que agrede por manipulación.',
          'Castigarlo sin entender la situación.',
          'Retirar la supervisión mientras existe riesgo.'
        ],
        skillToTeach:
          'Pedir ayuda, expresar oposición sin daño y comunicar necesidades mediante palabra, gesto o apoyo visual.',
        p3ARemember:
          'Cuando esté disponible, refuerza cualquier intento de pedir ayuda o expresar desacuerdo sin lastimar.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      subtitle: 'Selecciona la opción que mejor describe lo que está ocurriendo.',
      options: [
        {
          code: 'A',
          stepTag: 'A · MÁS TRANQUILO',
          label: 'Está más tranquilo y ya no agrede.',
          title: 'Está más tranquilo y ya no agrede.',
          avatarImage: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          message:
            'Dale tiempo para recuperarse. Cuando esté disponible, practica una forma de pedir, esperar o expresar desacuerdo sin lastimar.',
          extraGuidance:
            'Reconoce inmediatamente cuando pida, espere, se retire o solicite ayuda sin agredir.',
          rememberAfter:
            'Reconoce inmediatamente cuando pida, espere, se retire o solicite ayuda sin agredir.',
          primaryCtaLabel: 'Ver qué habilidad enseñarle',
          action: 'P3_TEACH',
          allowPostCloseAbc: false
        },
        {
          code: 'B',
          stepTag: 'B · SIGUE ALTERADO',
          label: 'Sigue muy alterado, pero la agresión se detuvo y estamos seguros.',
          title: 'Sigue alterado, pero estamos seguros.',
          avatarImage: '/sos/sos1/p3_sigue.png',
          cardBg: '#FEF7EA',
          cardBorder: '#FAE2B8',
          message:
            'Mantén una distancia segura, usa pocas palabras y evita exigir explicaciones. Comprueba si necesita menos estímulos o ayuda.',
          rememberAfter:
            'No exijas disculpas ni largas explicaciones mientras sigue alterado; prioriza mantener a todos seguros.',
          primaryCtaLabel: 'Volver a la orientación',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          stepTag: 'C · EMPEORA',
          label: 'Está intentando golpear, morder o lanzar cosas nuevamente; está empeorando.',
          title: 'La agresión vuelve o aumenta.',
          avatarImage: '/sos/sos1/p3_empeora.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          message:
            'Vuelve a priorizar la seguridad. Separa a las personas y comprueba si puedes protegerlas sin exponerte.',
          rememberAfter:
            'Si existe peligro grave, lesión importante o no puedes proteger con seguridad, solicita ayuda urgente.',
          primaryCtaLabel: 'Comprobar seguridad',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          stepTag: 'D · TERMINÓ',
          label: 'La situación terminó.',
          title: 'La situación ha terminado.',
          avatarImage: '/sos/sos1/p3_termino.png',
          cardBg: '#EEE9FD',
          cardBorder: '#D5C7FA',
          message:
            'Cuando ambos estén tranquilos, puedes revisar brevemente qué ocurrió para preparar una respuesta mejor la próxima vez.',
          rememberAfter:
            'El registro es opcional y no afecta las diez habilidades. Solo registra cuando ya no exista riesgo.',
          primaryCtaLabel: 'Entender qué pasó · opcional',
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
      rememberText:
        'Si existe lesión, dificultad respiratoria, pérdida de conciencia u otro signo médico alarmante, busca atención presencial urgente de inmediato.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Está muy alterado, pero seguro',
          label: 'Sí, está muy alterado o bloqueado, pero está seguro.',
          image: '/sos/sos_desborde.jpg',
          cardBg: '#EBF5FE',
          cardBorder: '#CCE5FC',
          responseMessage: 'Vamos a reducir lo que puede estar aumentando su malestar.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          shortTitle: 'Está pegando o lanzando objetos',
          label: 'Está golpeando, mordiendo o lanzando objetos peligrosos.',
          image: '/sos/sos1/p1_agresion.png',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4',
          responseMessage:
            'Protege a las personas y retira objetos peligrosos si puedes hacerlo con seguridad.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-02'
        },
        {
          code: 'C',
          shortTitle: 'Se golpea o se hace daño',
          label: 'Se golpea o está haciéndose daño.',
          image: '/sos/sos1/p1_autolesion.png',
          cardBg: '#EEF8F2',
          cardBorder: '#CDECD9',
          responseMessage: 'Prioriza evitar lesiones y mantén supervisión.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'D',
          shortTitle: 'Corre hacia un peligro',
          label: 'Sale corriendo hacia un lugar peligroso.',
          image: '/sos/sos_fuga.jpg',
          cardBg: '#FFF9EA',
          cardBorder: '#FBE8BD',
          responseMessage:
            'Prioriza impedir la exposición al peligro y solicita apoyo si lo necesitas.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-06'
        },
        {
          code: 'E',
          shortTitle: 'Peligro grave o emergencia médica',
          label: 'Hay peligro grave, una emergencia médica o no puedo mantenerlo seguro.',
          image: '/sos/sos1/p1_peligro.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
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
      rememberText:
        'Un episodio de desbordamiento no implica un diagnóstico ni mala intención. Elige lo que más se parezca a lo ocurrido.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Demasiados estímulos',
          label: 'Había mucho ruido, gente, luz u otros estímulos.',
          routeTitle: 'Demasiados estímulos',
          image: '/sos/sos1/p2_malestar.png',
          cardBg: '#E9EDFE',
          cardBorder: '#CFD7FC'
        },
        {
          code: 'B',
          shortTitle: 'Demanda o cambio de actividad',
          label: 'Le pidieron hacer algo o cambiar de actividad.',
          routeTitle: 'Demanda o transición',
          image: '/sos/sos1/p2_terminar.png',
          cardBg: '#FCF2EC',
          cardBorder: '#F8DBC9'
        },
        {
          code: 'C',
          shortTitle: 'Cansancio o malestar físico',
          label: 'Parecía cansado, enfermo, con hambre o con algún malestar.',
          routeTitle: 'Cansancio o malestar físico',
          iconBadge: 'health_rest',
          cardBg: '#FDEBF4',
          cardBorder: '#F7D2E6'
        },
        {
          code: 'D',
          shortTitle: 'No lograba expresarse',
          label: 'No lograba expresar lo que quería o necesitaba.',
          routeTitle: 'Dificultad para comunicar una necesidad',
          iconBadge: 'communication',
          cardBg: '#E8F3FE',
          cardBorder: '#C7E2FC'
        },
        {
          code: 'E',
          shortTitle: 'No estoy seguro',
          label: 'No sé qué ocurrió antes.',
          routeTitle: 'No sabemos qué lo desencadenó',
          image: '/sos/sos1/p2_nose.png',
          cardBg: '#EDF9F3',
          cardBorder: '#C7ECD9'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Demasiados estímulos',
        situationHeadline: 'Había mucho ruido, gente, luz u otros estímulos.',
        heroImage: '/sos/sos_desborde.jpg',
        doNow: [
          'Reduce el ruido, la luz intensa o la cantidad de personas alrededor, en lo que puedas controlar.',
          'Ofrece un espacio menos estimulante sin encerrarlo ni obligarlo a permanecer allí.',
          'Quédate disponible; permite que use distancia o un apoyo conocido que le resulte cómodo.'
        ],
        doNowStructured: [
          {
            heading: 'Reduce estímulos del entorno.',
            detail: 'Baja el ruido, la luz intensa o la cantidad de personas en lo que puedas controlar.'
          },
          {
            heading: 'Ofrece un espacio más tranquilo.',
            detail: 'Sin encerrarlo ni obligarlo a permanecer allí.'
          },
          {
            heading: 'Quédate disponible sin presionar.',
            detail: 'Permite que use distancia o un apoyo conocido que le resulte cómodo.'
          }
        ],
        canSay: 'Hay mucho a tu alrededor. Podemos estar en un lugar más tranquilo.',
        avoid:
          'Insistir en que mire a los ojos, responda preguntas, tolere más estímulos o acepte abrazos.',
        avoidItems: [
          'Insistir en que mire a los ojos o responda preguntas.',
          'Exigir que tolere más estímulos.',
          'Forzar abrazos o contacto físico.'
        ],
        skillToTeach:
          'Cuando esté recuperado, enséñale una señal para pedir pausa o menos ruido.',
        p3ARemember:
          'Cuando esté recuperado, practiquen juntos una palabra o gesto breve para pedir una pausa o ir a un lugar más tranquilo.'
      },
      B: {
        code: 'B',
        title: 'Demanda o transición',
        situationHeadline: 'Le pidieron hacer algo o cambiar de actividad.',
        heroImage: '/sos/sos_desborde.jpg',
        doNow: [
          'Suspende por un momento las explicaciones y las instrucciones repetidas.',
          'Si está muy desbordado, reduce temporalmente la exigencia y permite que se recupere en un entorno seguro.',
          'Cuando vuelva a responder, presenta un solo paso posible y ofrece ayuda para comenzarlo.'
        ],
        doNowStructured: [
          {
            heading: 'Suspende explicaciones repetidas.',
            detail: 'Haz una pausa breve en las instrucciones mientras está bloqueado.'
          },
          {
            heading: 'Reduce temporalmente la exigencia.',
            detail: 'Permite que se recupere en un entorno seguro.'
          },
          {
            heading: 'Presenta un solo paso al recuperarse.',
            detail: 'Cuando vuelva a responder, ofrece ayuda para comenzar un paso posible.'
          }
        ],
        canSay: 'Ahora hacemos una pausa. Cuando puedas, te ayudo con el primer paso.',
        avoid:
          'Repetir órdenes, aumentar la voz, exigir la tarea completa o amenazar con consecuencias durante el bloqueo.',
        avoidItems: [
          'Repetir órdenes o subir el volumen de la voz.',
          'Exigir la tarea completa durante el bloqueo.',
          'Amenazar con consecuencias.'
        ],
        skillToTeach:
          'Después practica cómo pedir ayuda, anticipar un cambio y comenzar un paso pequeño.',
        p3ARemember:
          'Practica en calma cómo anticipar un cambio y pedir ayuda antes de llegar al bloqueo.'
      },
      C: {
        code: 'C',
        title: 'Cansancio o malestar físico',
        situationHeadline: 'Parecía cansado, enfermo, con hambre o con malestar.',
        heroImage: '/sos/sos_desborde.jpg',
        doNow: [
          'Comprueba primero necesidades básicas: descanso, hambre, sed, baño, temperatura o dolor.',
          'Atiende lo que necesite y reduce temporalmente estímulos y demandas.',
          'Si hay síntomas relevantes o el malestar persiste, solicita valoración de salud; si hay signos de alarma, atención urgente.'
        ],
        doNowStructured: [
          {
            heading: 'Comprueba necesidades básicas.',
            detail: 'Revisa descanso, hambre, sed, baño, temperatura o dolor.'
          },
          {
            heading: 'Atiende lo que necesite y baja exigencias.',
            detail: 'Reduce temporalmente estímulos y demandas.'
          },
          {
            heading: 'Solicita valoración de salud si persiste.',
            detail: 'Ante síntomas relevantes busca consulta; ante signos de alarma, urgencias.'
          }
        ],
        canSay: 'Voy a comprobar si algo te duele o si necesitas descansar.',
        avoid:
          'Interpretar el malestar como mala conducta, castigarlo o exigir autocontrol mientras tiene una necesidad física sin atender.',
        avoidItems: [
          'Interpretar el malestar como mala conducta.',
          'Castigarlo mientras tiene una necesidad física.',
          'Exigir autocontrol sin atender su malestar.'
        ],
        skillToTeach:
          'En otro momento, practica cómo señalar dolor, cansancio, sed o necesidad de descanso.',
        p3ARemember:
          'En un momento tranquilo, enséñale a señalar o nombrar cuando tiene sueño, hambre, sed o dolor.'
      },
      D: {
        code: 'D',
        title: 'Dificultad para comunicar una necesidad',
        situationHeadline: 'No lograba expresar lo que quería o necesitaba.',
        heroImage: '/sos/sos_desborde.jpg',
        doNow: [
          'Deja de hacer preguntas seguidas y ofrece un tiempo breve sin nuevas demandas.',
          'Presenta una opción de comunicación sencilla: señalar, mostrar, gesto, imagen o una palabra conocida.',
          'Si logra comunicar una necesidad, respóndele de manera apropiada y reconoce el intento.'
        ],
        doNowStructured: [
          {
            heading: 'Detén las preguntas seguidas.',
            detail: 'Ofrece un tiempo breve sin añadir nuevas demandas.'
          },
          {
            heading: 'Facilita una vía de comunicación sencilla.',
            detail: 'Permite señalar, mostrar, usar un gesto, imagen o palabra conocida.'
          },
          {
            heading: 'Responde y reconoce el intento.',
            detail: 'Cuando logre comunicar lo que necesita, respóndele de forma apropiada.'
          }
        ],
        canSay: 'Puedes mostrarme o señalar lo que necesitas. Estoy aquí.',
        avoid:
          'Exigir que hable, que explique lo ocurrido o que repita palabras cuando no puede hacerlo.',
        avoidItems: [
          'Exigir que hable o explique todo lo ocurrido.',
          'Pedirle que repita palabras cuando no puede hacerlo.',
          'Hacer preguntas rápidas una tras otra.'
        ],
        skillToTeach:
          'Practica una señal o petición funcional para pedir ayuda, pausa, algo concreto o menos estímulos.',
        p3ARemember:
          'Cuando esté recuperado, practica la señal o palabra funcional que mejor se ajuste a su forma de comunicarse.'
      },
      E: {
        code: 'E',
        title: 'No sabemos qué lo desencadenó',
        situationHeadline: 'No se identificó qué provocó el desbordamiento.',
        heroImage: '/sos/sos_desborde.jpg',
        doNow: [
          'Revisa primero si hay dolor, cansancio, hambre o algún riesgo que no hayas advertido.',
          'Baja temporalmente el ruido, las preguntas y las exigencias; observa qué cambios lo ayudan.',
          'Cuando esté disponible, retoma una actividad sencilla y registra después lo ocurrido si se repite.'
        ],
        doNowStructured: [
          {
            heading: 'Descarta necesidades o riesgos ocultos.',
            detail: 'Revisa si hay dolor, cansancio, hambre o algún riesgo inadvertido.'
          },
          {
            heading: 'Baja el ruido, preguntas y exigencias.',
            detail: 'Observa qué cambios del ambiente le ayudan a recuperarse.'
          },
          {
            heading: 'Retoma una actividad sencilla.',
            detail: 'Si el episodio se repite, registra después lo observado sin asumir intenciones.'
          }
        ],
        canSay: 'No tienes que hablar ahora. Estoy aquí para ayudarte.',
        avoid:
          'Decidir que lo hace por manipular, ignorar de forma planificada o imponer una consecuencia sin comprender el episodio.',
        avoidItems: [
          'Decidir que lo hace por manipular.',
          'Ignorar de forma planificada durante el desbordamiento.',
          'Imponer consecuencias sin comprender el episodio.'
        ],
        skillToTeach: 'Practica en momentos tranquilos cómo pedir ayuda o una pausa.',
        p3ARemember:
          'Practica en momentos tranquilos cómo pedir ayuda o una pausa antes de saturarse.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      subtitle: 'Selecciona la opción que mejor describe lo que está ocurriendo.',
      options: [
        {
          code: 'A',
          stepTag: 'A · MÁS TRANQUILO',
          label: 'Está más tranquilo o empieza a responder.',
          title: 'Está más tranquilo o empieza a responder.',
          avatarImage: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          message:
            'Dale tiempo para recuperarse. Cuando esté disponible, enséñale una forma sencilla de pedir ayuda o una pausa.',
          rememberAfter:
            'No exijas que explique lo ocurrido ni que respire de una manera específica para acompañarlo.',
          primaryCtaLabel: 'Ver qué habilidad enseñarle',
          action: 'P3_TEACH',
          allowPostCloseAbc: false
        },
        {
          code: 'B',
          stepTag: 'B · SIGUE DESBORDADO',
          label: 'Sigue desbordado, pero está seguro.',
          title: 'Sigue desbordado, pero está seguro.',
          avatarImage: '/sos/sos1/p3_sigue.png',
          cardBg: '#FEF7EA',
          cardBorder: '#FAE2B8',
          message:
            'Mantén el ambiente sencillo y supervisa. No añadas preguntas, explicaciones ni exigencias. Comprueba si tiene alguna necesidad sin atender.',
          rememberAfter:
            'Mantén la calma y evita exigir contacto visual, diálogo o abrazos mientras continúa desbordado.',
          primaryCtaLabel: 'Volver a la orientación',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          stepTag: 'C · EMPEORA',
          label: 'Está empeorando.',
          title: 'Está empeorando.',
          avatarImage: '/sos/sos1/p3_empeora.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          message:
            'Revisa inmediatamente su seguridad y posibles señales de malestar o lesión.',
          rememberAfter:
            'Si aparece agresión, autolesión, fuga o un signo médico preocupante, prioriza la protección inmediata.',
          primaryCtaLabel: 'Comprobar seguridad',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          stepTag: 'D · TERMINÓ',
          label: 'La situación terminó.',
          title: 'La situación terminó.',
          avatarImage: '/sos/sos1/p3_termino.png',
          cardBg: '#EEE9FD',
          cardBorder: '#D5C7FA',
          message:
            'Cuando ambos estén recuperados, puedes revisar qué ocurrió para preparar mejor la próxima vez.',
          rememberAfter:
            'El registro ABC es opcional, descriptivo y no afecta el progreso de las diez habilidades.',
          primaryCtaLabel: 'Entender qué pasó · opcional',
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
      rememberText:
        'Ante dificultad respiratoria, pérdida de conciencia, lesión o peligro real, busca ayuda presencial urgente sin demora.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Tiene miedo, pero está seguro',
          label: 'Sí, tiene mucho miedo o angustia, pero está seguro.',
          image: '/sos/sos_miedo.jpg',
          cardBg: '#F3F1FF',
          cardBorder: '#DFD8FE',
          responseMessage: 'Vamos a identificar qué le asustó para orientarte sin presionarlo.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          shortTitle: 'Está pegando o lanzando objetos',
          label: 'Pega, muerde o lanza objetos peligrosos.',
          image: '/sos/sos1/p1_agresion.png',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4',
          responseMessage:
            'Protege a las personas y retira objetos peligrosos si es seguro hacerlo.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-02'
        },
        {
          code: 'C',
          shortTitle: 'Se golpea o se hace daño',
          label: 'Se golpea o se hace daño.',
          image: '/sos/sos1/p1_autolesion.png',
          cardBg: '#EEF8F2',
          cardBorder: '#CDECD9',
          responseMessage: 'Prioriza evitar lesiones y mantenlo supervisado.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-05'
        },
        {
          code: 'D',
          shortTitle: 'Corre hacia un peligro',
          label: 'Sale corriendo hacia un lugar peligroso.',
          image: '/sos/sos_fuga.jpg',
          cardBg: '#FFF9EA',
          cardBorder: '#FBE8BD',
          responseMessage: 'Prioriza impedir la exposición al peligro y solicita apoyo.',
          action: 'REDIRECT_SOS',
          targetSosId: 'SOS-06'
        },
        {
          code: 'E',
          shortTitle: 'Peligro grave o síntomas médicos',
          label: 'Hay peligro grave, síntomas médicos alarmantes o no puedo mantenerlo seguro.',
          image: '/sos/sos1/p1_peligro.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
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
      rememberText:
        'Esta respuesta no diagnostica ansiedad ni obliga a enfrentar el miedo ahora. Elige lo que más se parezca a lo observado.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Separarse de mí',
          label: 'Tenía que separarse de mí o quedarse con otra persona.',
          routeTitle: 'Separación del cuidador',
          iconBadge: 'separation',
          cardBg: '#FDEBF4',
          cardBorder: '#F7D2E6'
        },
        {
          code: 'B',
          shortTitle: 'Algo del ambiente le asustó',
          label: 'Había un ruido, un animal, una persona u otra situación que le asustó.',
          routeTitle: 'Algo del ambiente le asusta',
          iconBadge: 'scary_stimulus',
          cardBg: '#FCF2EC',
          cardBorder: '#F8DBC9'
        },
        {
          code: 'C',
          shortTitle: 'Actividad nueva o temida',
          label: 'Le pidieron enfrentar algo nuevo o que le daba miedo.',
          routeTitle: 'Actividad nueva o temida',
          iconBadge: 'new_activity',
          cardBg: '#E8F3FE',
          cardBorder: '#C7E2FC'
        },
        {
          code: 'D',
          shortTitle: 'Preocupación por algo malo',
          label: 'Contó que algo malo podía pasar o estaba muy preocupado.',
          routeTitle: 'Preocupación por algo malo',
          iconBadge: 'worry',
          cardBg: '#E9EDFE',
          cardBorder: '#CFD7FC'
        },
        {
          code: 'E',
          shortTitle: 'No sé o parece malestar físico',
          label: 'No sé qué lo asustó o parece tener malestar físico.',
          routeTitle: 'No se identifica el motivo o hay malestar',
          image: '/sos/sos1/p2_nose.png',
          cardBg: '#EDF9F3',
          cardBorder: '#C7ECD9'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Separación del cuidador',
        situationHeadline: 'Tenía que separarse de ti o quedarse con otra persona.',
        heroImage: '/sos/sos_miedo.jpg',
        doNow: [
          'Acércate y confirma quién estará con él; no lo dejes solo inesperadamente mientras está intensamente angustiado.',
          'Dale una explicación corta y concreta sobre quién lo cuidará y cuándo habrá un reencuentro comprensible para su edad.',
          'Si la separación puede esperar, prepara una transición breve y predecible cuando esté disponible; si es necesaria, coordina un relevo seguro con el adulto responsable.'
        ],
        doNowStructured: [
          {
            heading: 'Acércate y confirma quién lo cuidará.',
            detail: 'No lo dejes solo inesperadamente mientras está intensamente angustiado.'
          },
          {
            heading: 'Explica el reencuentro de forma concreta.',
            detail: 'Indica en palabras breves quién estará con él y cuándo volverás.'
          },
          {
            heading: 'Prepara una transición o relevo seguro.',
            detail: 'Si puede esperar, hazla breve cuando esté listo; si no, coordina un relevo seguro.'
          }
        ],
        canSay:
          'Estoy contigo ahora. [Nombre] te va a cuidar y volveré después de [momento concreto].',
        avoid:
          'Desaparecer sin avisar, ridiculizar el miedo, amenazar con irte o prolongar despedidas con negociaciones interminables.',
        avoidItems: [
          'Desaparecer sin avisar.',
          'Ridiculizar el miedo o amenazar con irte.',
          'Prolongar despedidas con negociaciones interminables.'
        ],
        skillToTeach:
          'Practica separaciones breves y predecibles en momentos tranquilos, reforzando aproximaciones pequeñas; ajusta el plan si la angustia es intensa o persistente.',
        p3ARemember:
          'En momentos tranquilos, practica separaciones cortas y predecibles reconociendo cada pequeño avance.'
      },
      B: {
        code: 'B',
        title: 'Algo del ambiente le asusta',
        situationHeadline: 'Un ruido, animal, persona o situación le asustó.',
        heroImage: '/sos/sos_miedo.jpg',
        doNow: [
          'Comprueba que el estímulo o la situación no sea realmente peligrosa.',
          'Aumenta la distancia del estímulo o reduce temporalmente su intensidad; permite que se recupere sin obligarlo a acercarse.',
          'Ofrécele una elección sencilla de apoyo, como quedarse a tu lado o ir a un lugar tranquilo.'
        ],
        doNowStructured: [
          {
            heading: 'Verifica que no haya peligro real.',
            detail: 'Comprueba primero que el estímulo o lugar sea seguro.'
          },
          {
            heading: 'Toma distancia sin forzar.',
            detail: 'Reduce temporalmente su intensidad y permite que se recupere sin obligarlo a acercarse.'
          },
          {
            heading: 'Ofrece una elección sencilla de apoyo.',
            detail: 'Por ejemplo, quedarse a tu lado o ir a un lugar más tranquilo.'
          }
        ],
        canSay: 'Eso te asustó. Estamos seguros aquí. Podemos alejarnos un poco.',
        avoid:
          'Obligarlo a tocar, mirar o acercarse a lo que teme, burlarse del miedo o dar garantías falsas.',
        avoidItems: [
          'Obligarlo a tocar, mirar o acercarse a lo que teme.',
          'Burlarse del miedo o minimizarlo.',
          'Dar garantías falsas.'
        ],
        skillToTeach:
          'En otro momento, planifica acercamientos graduales a estímulos seguros, con pasos tolerables y refuerzo del intento.',
        p3ARemember:
          'Solo para estímulos seguros y fuera de la crisis, planifica pequeños pasos graduales reconociendo el intento.'
      },
      C: {
        code: 'C',
        title: 'Actividad nueva o temida',
        situationHeadline: 'Le pidieron enfrentar algo nuevo o que le daba miedo.',
        heroImage: '/sos/sos_miedo.jpg',
        doNow: [
          'Interrumpe la presión para completar la actividad mientras está intensamente angustiado.',
          'Muéstrale el primer paso de manera sencilla y permite observar antes de participar.',
          'Cuando responda, ofrécele intentar un paso pequeño y voluntario; reconoce el intento sin exigir que complete toda la actividad.'
        ],
        doNowStructured: [
          {
            heading: 'Interrumpe la presión ahora.',
            detail: 'No exijas completar la actividad mientras está intensamente angustiado.'
          },
          {
            heading: 'Permite observar el primer paso.',
            detail: 'Muéstrale de manera sencilla cómo se hace antes de pedirle participar.'
          },
          {
            heading: 'Ofrece un paso pequeño y voluntario.',
            detail: 'Cuando responda, reconoce el intento sin exigirle toda la actividad.'
          }
        ],
        canSay: 'Ahora no tienes que hacerlo todo. Primero puedes mirar cómo lo hago.',
        avoid: 'Forzar, sujetar, comparar con otros niños o amenazar para conseguir que lo haga.',
        avoidItems: [
          'Forzarlo o sujetarlo para que participe.',
          'Compararlo con otros niños.',
          'Amenazar para conseguir que lo haga.'
        ],
        skillToTeach:
          'Planifica una progresión gradual de pasos para situaciones seguras y refuerza la participación, sin precipitarla.',
        p3ARemember:
          'Divide lo nuevo en pasos cortos y alcanzables en un momento tranquilo, reforzando cada intento voluntario.'
      },
      D: {
        code: 'D',
        title: 'Preocupación por algo malo',
        situationHeadline: 'Contó que algo malo podía pasar o estaba muy preocupado.',
        heroImage: '/sos/sos_miedo.jpg',
        doNow: [
          'Escucha una frase sobre lo que teme, sin pedirle que repita muchas veces su preocupación.',
          'Dale información breve y verdadera sobre la seguridad presente; evita promesas que no puedes asegurar.',
          'Acompáñalo mientras disminuye la angustia y propón una actividad tranquila y conocida, sin exigir que deje de pensar en el miedo.'
        ],
        doNowStructured: [
          {
            heading: 'Escucha sin interrogar.',
            detail: 'Escucha una frase sobre lo que teme sin pedirle repetirla muchas veces.'
          },
          {
            heading: 'Da información breve y verdadera.',
            detail: 'Confirma la seguridad presente evitando promesas que no puedes asegurar.'
          },
          {
            heading: 'Acompaña con una actividad conocida.',
            detail: 'Propón algo tranquilo sin exigir que deje de pensar en el miedo.'
          }
        ],
        canSay:
          'Entiendo que te preocupa que pase algo malo. Ahora estoy aquí y vamos a comprobar qué es seguro.',
        avoid:
          'Interrogar repetidamente, ridiculizar el temor, discutir largas explicaciones o prometer que nunca ocurrirá nada malo.',
        avoidItems: [
          'Interrogar repetidamente o dar largas explicaciones.',
          'Ridiculizar el temor.',
          'Prometer que nunca ocurrirá nada malo.'
        ],
        skillToTeach:
          'En un momento tranquilo, enséñale a expresar la preocupación y pedir información o ayuda; planifica estrategias proporcionales al miedo.',
        p3ARemember:
          'Comprueba siempre los hechos y el contexto; en calma, practica cómo pedir información o ayuda cuando algo le preocupa.'
      },
      E: {
        code: 'E',
        title: 'No se identifica el motivo o hay malestar',
        situationHeadline: 'No se identifica qué lo asustó o parece tener malestar.',
        heroImage: '/sos/sos_miedo.jpg',
        doNow: [
          'Comprueba si hay dolor, enfermedad, hambre, cansancio, dificultad para respirar u otra necesidad.',
          'Reduce preguntas y estímulos mientras ofreces acompañamiento y observas señales de malestar.',
          'Si hay dolor importante, síntomas persistentes o señales físicas preocupantes, solicita valoración de salud.'
        ],
        doNowStructured: [
          {
            heading: 'Comprueba síntomas y necesidades físicas.',
            detail: 'Revisa dolor, enfermedad, hambre, cansancio o dificultad para respirar.'
          },
          {
            heading: 'Reduce preguntas y estímulos.',
            detail: 'Ofrece acompañamiento cercano mientras observas señales de malestar.'
          },
          {
            heading: 'Solicita valoración de salud si preocupa.',
            detail: 'Ante dolor importante o síntomas persistentes, no atribuyas todo a ansiedad.'
          }
        ],
        canSay: 'No tienes que explicarlo ahora. Voy a comprobar qué necesitas.',
        avoid:
          'Suponer que busca atención, ignorar su angustia, imponer tiempo fuera o atribuir síntomas físicos a ansiedad sin revisarlos.',
        avoidItems: [
          'Suponer que busca atención o ignorar su angustia.',
          'Imponer tiempo fuera.',
          'Atribuir síntomas físicos a ansiedad sin revisarlos.'
        ],
        skillToTeach:
          'Cuando esté recuperado, practica una forma simple de señalar miedo, dolor o necesidad de ayuda.',
        p3ARemember:
          'Cuando esté recuperado, practiquen una forma sencilla de diferenciar y señalar si siente miedo o dolor físico.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      subtitle: 'Selecciona la opción que mejor describe lo que está ocurriendo.',
      options: [
        {
          code: 'A',
          stepTag: 'A · MÁS TRANQUILO',
          label: 'Está más tranquilo o empieza a responder.',
          title: 'Está más tranquilo o empieza a responder.',
          avatarImage: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          message:
            'Dale tiempo para recuperarse. Cuando esté disponible, ayúdalo a expresar qué le asustó y a pedir apoyo.',
          rememberAfter:
            'No fuerces exposición inmediata; deja el afrontamiento gradual para un momento tranquilo y planificado.',
          primaryCtaLabel: 'Ver qué habilidad enseñarle',
          action: 'P3_TEACH',
          allowPostCloseAbc: false
        },
        {
          code: 'B',
          stepTag: 'B · SIGUE ASUSTADO',
          label: 'Sigue muy asustado, pero está seguro.',
          title: 'Sigue muy asustado, pero está seguro.',
          avatarImage: '/sos/sos1/p3_sigue.png',
          cardBg: '#FEF7EA',
          cardBorder: '#FAE2B8',
          message:
            'Permanece disponible. Reduce preguntas y exigencias; comprueba de nuevo que no haya peligro ni una necesidad física.',
          rememberAfter:
            'Evita interrogarlo o exigirle explicaciones mientras sigue asustado; mantén un acompañamiento calmado.',
          primaryCtaLabel: 'Volver a la orientación',
          action: 'P3_STAY'
        },
        {
          code: 'C',
          stepTag: 'C · EMPEORA',
          label: 'Está empeorando.',
          title: 'Está empeorando.',
          avatarImage: '/sos/sos1/p3_empeora.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          message:
            'Comprueba ahora su seguridad y si hay peligro real o síntomas físicos alarmantes.',
          rememberAfter:
            'Si aparecen síntomas físicos alarmantes, agresión, autolesión o fuga, prioriza la seguridad inmediata.',
          primaryCtaLabel: 'Comprobar seguridad',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          stepTag: 'D · TERMINÓ',
          label: 'La situación terminó.',
          title: 'La situación terminó.',
          avatarImage: '/sos/sos1/p3_termino.png',
          cardBg: '#EEE9FD',
          cardBorder: '#D5C7FA',
          message:
            'Cuando ambos estén tranquilos, puedes revisar qué ocurrió para preparar apoyos para la próxima vez.',
          rememberAfter:
            'El registro ABC es opcional, descriptivo y no emite diagnósticos ni altera las diez habilidades.',
          primaryCtaLabel: 'Entender qué pasó · opcional',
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
      rememberText:
        'Nunca retires la supervisión ante una autolesión. Ante episodios nuevos, repetidos o con lesiones, busca valoración profesional.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Ya se detuvo y sin lesiones',
          label: 'Ya no se está golpeando y no observo lesiones.',
          image: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          responseMessage:
            'Podemos continuar con la orientación. Si fue la primera vez o se repite, busca valoración profesional.',
          clinicalBanner:
            'Si fue la primera vez o la conducta se repite, se recomienda valoración profesional.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          shortTitle: 'Sigue golpeándose, pero protegido',
          label: 'Se está golpeando o mordiendo, pero puedo mantenerlo protegido.',
          image: '/sos/sos1/p1_autolesion.png',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4',
          responseMessage:
            'Primero protégelo. No continúes con el análisis hasta que haya dejado de golpearse y esté seguro.',
          action: 'SHOW_PROTECTION'
        },
        {
          code: 'C',
          shortTitle: 'Lesión, alarma o no puedo protegerlo',
          label: 'Está lesionado, tiene síntomas preocupantes o no puedo mantenerlo seguro.',
          iconBadge: 'medical_urgency',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          responseMessage:
            'Busca atención médica urgente. Si existe peligro inmediato o necesitas una respuesta de emergencia, contacta el servicio local de emergencias. No continúes el cuestionario.',
          action: 'SHOW_URGENCY',
          urgencyVariant: 'medical'
        },
        {
          code: 'D',
          shortTitle: 'Posible dolor o enfermedad',
          label: 'Creo que tiene dolor, está enfermo o algo físico está provocando la conducta.',
          iconBadge: 'health_rest',
          cardBg: '#EBF5FE',
          cardBorder: '#CCE5FC',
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
      rememberText:
        'Esta respuesta solo describe lo ocurrido antes y no confirma la causa clínica. Ante recurrencia, busca valoración profesional.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Límite o fin de actividad',
          label: 'Le negaron algo o terminó una actividad.',
          routeTitle: 'Límite o transición',
          image: '/sos/sos1/p2_no.png',
          cardBg: '#FDEBF4',
          cardBorder: '#F7D2E6'
        },
        {
          code: 'B',
          shortTitle: 'Demanda difícil o no deseada',
          label: 'Le pidieron hacer algo difícil o que no quería.',
          routeTitle: 'Demanda difícil o no deseada',
          image: '/sos/sos1/p2_pedi.png',
          cardBg: '#FCF2EC',
          cardBorder: '#F8DBC9'
        },
        {
          code: 'C',
          shortTitle: 'Ruido o sobrecarga ambiental',
          label: 'Había mucho ruido, personas, luces u otros estímulos.',
          routeTitle: 'Ruido o sobrecarga ambiental',
          image: '/sos/sos1/p2_malestar.png',
          cardBg: '#E9EDFE',
          cardBorder: '#CFD7FC'
        },
        {
          code: 'D',
          shortTitle: 'Dolor, cansancio o malestar',
          label: 'Parecía tener dolor, cansancio o malestar físico.',
          routeTitle: 'Dolor, cansancio o malestar físico',
          iconBadge: 'health_rest',
          cardBg: '#E8F3FE',
          cardBorder: '#C7E2FC'
        },
        {
          code: 'E',
          shortTitle: 'No sé o no pudo expresarse',
          label: 'No sé qué ocurrió o no pudo expresar lo que necesitaba.',
          routeTitle: 'No sabe / dificultad para comunicar',
          image: '/sos/sos1/p2_nose.png',
          cardBg: '#EDF9F3',
          cardBorder: '#C7ECD9'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Límite o transición',
        situationHeadline: 'Le negaron algo o terminó una actividad.',
        heroImage: '/sos/sos1/p1_autolesion.png',
        doNow: [
          'Comprueba que está seguro y que no presenta lesiones.',
          'Mantén una respuesta breve y modifica el entorno para prevenir nuevos golpes; no discutas.',
          'No conviertas la autolesión en una negociación. Solicita valoración profesional si se repite.'
        ],
        doNowStructured: [
          {
            heading: 'Comprueba seguridad y lesiones.',
            detail: 'Verifica primero que está seguro y que no presenta lesiones.'
          },
          {
            heading: 'Respuesta breve y entorno seguro.',
            detail: 'Adapta el espacio para prevenir nuevos golpes; no discutas.'
          },
          {
            heading: 'Evita negociar durante el daño.',
            detail: 'Solicita valoración profesional si la conducta se repite.'
          }
        ],
        canSay: 'Sé que querías seguir. Ahora voy a ayudarte a estar seguro.',
        avoid:
          'Ignorar la autolesión, devolver objetos automáticamente para detenerla o imponer tiempo fuera.',
        avoidItems: [
          'Ignorar la autolesión o dejarlo sin supervisión.',
          'Devolver objetos automáticamente para detenerla.',
          'Imponer tiempo fuera o aislamiento.'
        ],
        skillToTeach:
          'Enseñar a pedir ayuda, expresar una negativa o solicitar una alternativa mediante palabras, gestos o apoyos de comunicación.',
        clinicalAdvice:
          'Registra recurrencia y lesiones; busca valoración profesional para establecer las condiciones que desencadenan y mantienen la conducta.',
        p3ARemember:
          'Revisa si quedaron lesiones y consulta con un profesional si es la primera vez o se repite.'
      },
      B: {
        code: 'B',
        title: 'Demanda difícil o no deseada',
        situationHeadline: 'Le pidieron hacer algo difícil o que no quería.',
        heroImage: '/sos/sos1/p1_autolesion.png',
        doNow: [
          'Suspende la exigencia mientras existe riesgo y prioriza la seguridad.',
          'Cuando esté recuperado, comprueba comprensión y dificultad de la tarea.',
          'Con apoyo profesional si se repite, ajusta la exigencia y enseña una manera de pedir ayuda o pausa.'
        ],
        doNowStructured: [
          {
            heading: 'Suspende la exigencia ante el riesgo.',
            detail: 'Prioriza la seguridad física antes de retomar cualquier tarea.'
          },
          {
            heading: 'Revisa comprensión y dificultad.',
            detail: 'Cuando esté recuperado, evalúa si la tarea superaba sus capacidades.'
          },
          {
            heading: 'Ajusta la exigencia y enseña a pedir pausa.',
            detail: 'Busca apoyo profesional si el episodio se repite.'
          }
        ],
        canSay: 'Primero vamos a estar seguros. Después vemos cómo hacerlo con ayuda.',
        avoid:
          'Insistir en la orden durante los golpes o interpretar el episodio automáticamente como desobediencia.',
        avoidItems: [
          'Insistir en la orden durante los golpes.',
          'Interpretar el episodio automáticamente como desobediencia.',
          'Aplicar castigos o aislamiento.'
        ],
        skillToTeach:
          'Pedir una pausa o ayuda, e iniciar una tarea ajustada con apoyos graduales.',
        clinicalAdvice:
          'Valorar si el esfuerzo, la comunicación o la tarea están relacionados con los episodios.',
        p3ARemember:
          'En calma, practica una señal sencilla para pedir pausa o ayuda y consulta a un profesional si se repite.'
      },
      C: {
        code: 'C',
        title: 'Ruido o sobrecarga ambiental',
        situationHeadline: 'Había mucho ruido, personas, luces u otros estímulos.',
        heroImage: '/sos/sos1/p1_autolesion.png',
        doNow: [
          'Retira estímulos evitables y objetos que puedan producir lesiones.',
          'Reduce ruido, luces, personas y demandas no esenciales.',
          'Acompaña sin imponer contacto físico y observa si necesita valoración.'
        ],
        doNowStructured: [
          {
            heading: 'Retira estímulos y objetos riesgosos.',
            detail: 'Despeja elementos duros o evitables que puedan lastimarlo.'
          },
          {
            heading: 'Baja ruido, luces y demandas.',
            detail: 'Ofrece un espacio más tranquilo reduciendo exigencias no esenciales.'
          },
          {
            heading: 'Acompaña sin forzar contacto.',
            detail: 'Mantén supervisión y observa si requiere valoración profesional.'
          }
        ],
        canSay: 'Vamos a un sitio más tranquilo. Estoy cerca.',
        avoid:
          'Forzar abrazos, contacto visual, explicaciones largas o exposición a estímulos durante la autolesión.',
        avoidItems: [
          'Forzar abrazos o contacto visual.',
          'Dar explicaciones largas durante los golpes.',
          'Exponerlo a más estímulos durante la autolesión.'
        ],
        skillToTeach:
          'Enseñar a comunicar sobrecarga, pedir un descanso y usar apoyos ambientales anticipatorios.',
        clinicalAdvice:
          'Explorar patrones sensoriales y otras posibles causas; no atribuir todo a sensibilidad sensorial sin valoración.',
        p3ARemember:
          'Revisa si presenta lesiones y explora con apoyo profesional los factores ambientales o médicos.'
      },
      D: {
        code: 'D',
        title: 'Dolor, cansancio o malestar físico',
        situationHeadline: 'Parecía tener dolor, cansancio o malestar físico.',
        heroImage: '/sos/sos1/p1_autolesion.png',
        doNow: [
          'Comprueba si hay lesión, enfermedad o señales de dolor y protege al niño.',
          'Reduce exigencias y atiende las necesidades básicas.',
          'Solicita evaluación médica; si hay signos de alarma o lesiones importantes, busca urgencias.'
        ],
        doNowStructured: [
          {
            heading: 'Revisa lesiones y señales de dolor.',
            detail: 'Protege al niño mientras verificas si hay enfermedad o malestar físico.'
          },
          {
            heading: 'Atiende necesidades básicas.',
            detail: 'Reduce exigencias y facilita descanso o alivio inmediato.'
          },
          {
            heading: 'Solicita evaluación médica.',
            detail: 'Si hay signos de alarma o lesiones importantes, acude a urgencias.'
          }
        ],
        canSay: 'Parece que algo te molesta. Voy a buscar ayuda.',
        avoid:
          'Tratar la conducta como un desafío, ignorar el dolor o demorar la valoración por seguir instrucciones de la APP.',
        avoidItems: [
          'Tratar la conducta como un desafío.',
          'Ignorar el dolor o malestar.',
          'Demorar la valoración médica por seguir la app.'
        ],
        skillToTeach:
          'Enseñar señales o palabras para indicar dolor o malestar cuando sea posible.',
        clinicalAdvice:
          'Explorar dolor, sueño, enfermedad, molestias sensoriales y cambios recientes de comportamiento.',
        p3ARemember:
          'Prioriza siempre la consulta médica para descartar causas físicas de dolor o malestar.'
      },
      E: {
        code: 'E',
        title: 'No sabe / dificultad para comunicar',
        situationHeadline: 'No se sabe qué ocurrió o no pudo expresar qué necesitaba.',
        heroImage: '/sos/sos1/p1_autolesion.png',
        doNow: [
          'Protege y reduce estímulos y demandas que no sean imprescindibles.',
          'Observa qué estaba ocurriendo sin hacer interpretaciones precipitadas.',
          'Busca evaluación profesional, sobre todo si es recurrente; registra solo hechos observables.'
        ],
        doNowStructured: [
          {
            heading: 'Protege sin asumir el motivo.',
            detail: 'Reduce estímulos y demandas que no sean imprescindibles.'
          },
          {
            heading: 'Observa hechos sin precipitar causas.',
            detail: 'Anota mentalmente qué pasó antes y después sin interpretar intenciones.'
          },
          {
            heading: 'Solicita evaluación profesional.',
            detail: 'Especialmente importante si el episodio es intenso, nuevo o recurrente.'
          }
        ],
        canSay: 'Estoy contigo. Vamos a buscar qué necesitas.',
        avoid:
          'Atribuir intención manipulativa, ignorar autolesiones o imponer consecuencias disciplinarias.',
        avoidItems: [
          'Atribuir intención manipulativa.',
          'Ignorar autolesiones.',
          'Imponer consecuencias disciplinarias o aislamiento.'
        ],
        skillToTeach:
          'Enseñar comunicación funcional individualizada: pedir ayuda, descanso, atención o cambios mediante gestos, imágenes o palabras.',
        clinicalAdvice:
          'Requiere evaluación de posibles factores médicos, del desarrollo y funcionales.',
        p3ARemember:
          'Registra hechos observables si deseas compartirlos en consulta profesional; nunca sustituye la valoración clínica.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      subtitle: 'Selecciona la opción que mejor describe lo que está ocurriendo.',
      options: [
        {
          code: 'A',
          stepTag: 'A · MÁS TRANQUILO Y SEGURO',
          label: 'Ya está más tranquilo y está seguro.',
          title: 'Ya está más tranquilo y está seguro.',
          avatarImage: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          message:
            'Permite que se recupere. Revisa si hay lesiones y busca orientación profesional si la conducta se repite.',
          rememberAfter:
            'Revisa cuidadosamente si hay golpes, marcas o dolor. Considera siempre orientación profesional ante autolesiones.',
          primaryCtaLabel: 'Ver qué habilidad enseñarle',
          action: 'P3_TEACH',
          allowPostCloseAbc: true
        },
        {
          code: 'B',
          stepTag: 'B · PRIORIZAR PROTECCIÓN',
          label: 'Sigue intentando golpearse, pero puedo mantenerlo protegido.',
          title: 'Sigue intentando golpearse, pero está protegido.',
          avatarImage: '/sos/sos1/p3_sigue.png',
          cardBg: '#FEF7EA',
          cardBorder: '#FAE2B8',
          message:
            'Sigue priorizando la seguridad y reduce estímulos o demandas. No lo dejes sin supervisión. Busca apoyo profesional inmediato si persiste.',
          rememberAfter:
            'No intentes inmovilizarlo sin entrenamiento profesional; regresa a la tarjeta de protección y mantén urgencias a mano.',
          primaryCtaLabel: 'Volver a protección inmediata',
          action: 'P3_RETURN_PROTECTION'
        },
        {
          code: 'C',
          stepTag: 'C · URGENCIA INMEDIATA',
          label: 'Está empeorando, se lesionó o ya no puedo protegerlo.',
          title: 'Atención presencial urgente.',
          avatarImage: '/sos/sos1/p3_empeora.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          message:
            'Busca atención presencial urgente. Si hay peligro inmediato, contacta emergencias locales.',
          rememberAfter:
            'No continúes completando cuestionarios ni registros mientras exista lesión o riesgo sin controlar.',
          primaryCtaLabel: 'Ir a urgencias',
          action: 'P3_URGENCY',
          urgencyVariant: 'medical'
        },
        {
          code: 'D',
          stepTag: 'D · TERMINÓ',
          label: 'La situación terminó.',
          title: 'La situación terminó.',
          avatarImage: '/sos/sos1/p3_termino.png',
          cardBg: '#EEE9FD',
          cardBorder: '#D5C7FA',
          message:
            'Comprueba que no haya lesiones. Considera valoración profesional, especialmente si fue intenso, nuevo o recurrente.',
          rememberAfter:
            'El registro ABC incluye verificación de lesiones, es opcional y nunca sustituye una valoración médica o clínica.',
          primaryCtaLabel: 'Entender qué pasó · opcional',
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
      rememberText:
        'Si lo perdiste de vista, inicia la búsqueda de inmediato y contacta autoridades o emergencias locales informando peligros cercanos como agua y tráfico.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Está conmigo y seguro',
          label: 'Está conmigo y ahora está seguro.',
          image: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          responseMessage:
            'Vamos a revisar qué pudo desencadenar que saliera corriendo, para prevenirlo.',
          action: 'GO_P2'
        },
        {
          code: 'B',
          shortTitle: 'Corre hacia un peligro',
          label: 'Lo veo corriendo hacia un peligro.',
          image: '/sos/sos1/p1_peligro.png',
          cardBg: '#FFF9EA',
          cardBorder: '#FBE8BD',
          responseMessage:
            'Actúa para impedir que llegue al peligro solo si puedes hacerlo sin exponerte. Pide ayuda inmediata a otro adulto. Si el riesgo es grave, contacta emergencias.',
          action: 'SHOW_PROTECTION'
        },
        {
          code: 'C',
          shortTitle: 'Lo perdí de vista (Extravío)',
          label: 'Lo perdí de vista o no sé dónde está.',
          iconBadge: 'missing_search',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          responseMessage:
            'Inicia la búsqueda de inmediato y pide ayuda. Contacta los servicios de emergencia o autoridades locales sin esperar. Informa la última ubicación y los peligros cercanos, especialmente agua y vías.',
          action: 'SHOW_MISSING_CHILD'
        },
        {
          code: 'D',
          shortTitle: 'Está herido o cayó',
          label: 'Está herido o cayó en una zona peligrosa.',
          iconBadge: 'medical_urgency',
          cardBg: '#FDF1E9',
          cardBorder: '#F9DAC4',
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
      rememberText:
        'Esta revisión te ayuda a prevenir futuras fugas y solo se realiza cuando tu hijo ya está localizado y fuera de peligro.',
      directTapCards: true,
      options: [
        {
          code: 'A',
          shortTitle: 'Quería llegar a un lugar u objeto',
          label: 'Quería llegar a algo o a un lugar.',
          routeTitle: 'Quería llegar a algo o a un lugar',
          iconBadge: 'reach_place',
          cardBg: '#FFF9EA',
          cardBorder: '#FBE8BD'
        },
        {
          code: 'B',
          shortTitle: 'Evitar una actividad o petición',
          label: 'Intentaba alejarse de una actividad o petición.',
          routeTitle: 'Intentaba alejarse de una actividad o petición',
          image: '/sos/sos1/p2_pedi.png',
          cardBg: '#E8F3FE',
          cardBorder: '#C7E2FC'
        },
        {
          code: 'C',
          shortTitle: 'Mucho ruido o sobrecarga',
          label: 'Había mucho ruido, gente o estímulos.',
          routeTitle: 'Había mucho ruido, gente o estímulos',
          image: '/sos/sos1/p2_malestar.png',
          cardBg: '#E9EDFE',
          cardBorder: '#CFD7FC'
        },
        {
          code: 'D',
          shortTitle: 'Juego, curiosidad o carrera',
          label: 'Parecía juego, curiosidad o una carrera.',
          routeTitle: 'Parecía juego, curiosidad o una carrera',
          image: '/sos/sos_fuga.jpg',
          cardBg: '#FCF2EC',
          cardBorder: '#F8DBC9'
        },
        {
          code: 'E',
          shortTitle: 'No sé o no pudo explicarlo',
          label: 'No sé qué ocurrió o no pudo explicarlo.',
          routeTitle: 'No sé qué ocurrió o no pudo explicarlo',
          image: '/sos/sos1/p2_nose.png',
          cardBg: '#EDF9F3',
          cardBorder: '#C7ECD9'
        }
      ]
    },
    routes: {
      A: {
        code: 'A',
        title: 'Quería llegar a algo o a un lugar',
        situationHeadline: 'Quería llegar a algo atractivo o a un lugar.',
        heroImage: '/sos/sos_fuga.jpg',
        doNow: [
          'Mantén supervisión directa y evita que llegue solo a zonas peligrosas.',
          'Muéstrale cómo pedir ir a ese lugar o acceder al objeto acompañado.',
          'Antes de la próxima salida, anticipa dónde puede ir y cuándo debe darte la mano.'
        ],
        doNowStructured: [
          {
            heading: 'Mantén supervisión directa.',
            detail: 'Evita que llegue solo a zonas peligrosas.'
          },
          {
            heading: 'Muéstrale cómo pedir ir acompañado.',
            detail: 'Enséñale a pedir acceso al lugar o al objeto de la mano contigo.'
          },
          {
            heading: 'Anticipa reglas antes de salir.',
            detail: 'Indica dónde puede ir y cuándo debe darte la mano.'
          }
        ],
        canSay: 'Quieres ir allá. Primero me das la mano y vamos juntos, si es seguro.',
        avoid:
          'Permitir acceso independiente a lugares peligrosos o depender solo de repetir "no corras".',
        avoidItems: [
          'Permitir acceso independiente a lugares peligrosos.',
          'Depender únicamente de repetir «no corras».',
          'Descuidar la supervisión en zonas abiertas.'
        ],
        skillToTeach:
          'Pedir acceso de forma funcional; esperar y desplazarse acompañado.',
        p3ARemember:
          'Practica en entornos seguros cómo pedir ir hacia un lugar dándote la mano antes de avanzar.'
      },
      B: {
        code: 'B',
        title: 'Intentaba alejarse de una actividad o petición',
        situationHeadline: 'Intentaba alejarse de una actividad o petición.',
        heroImage: '/sos/sos_fuga.jpg',
        doNow: [
          'Comprueba que la actividad era adecuada a su capacidad.',
          'Cuando esté disponible, enséñale a pedir ayuda o una pausa breve.',
          'Practica volver acompañado y completar un paso accesible, reforzando esa respuesta.'
        ],
        doNowStructured: [
          {
            heading: 'Revisa si la actividad era alcanzable.',
            detail: 'Comprueba que la exigencia se ajustaba a sus capacidades.'
          },
          {
            heading: 'Enséñale a pedir una pausa.',
            detail: 'Cuando esté disponible, practiquen cómo pedir ayuda o descanso sin huir.'
          },
          {
            heading: 'Vuelve acompañado a un paso breve.',
            detail: 'Refuerza de inmediato cuando regrese contigo y complete un paso accesible.'
          }
        ],
        canSay: 'Si necesitas parar, dime "pausa". No salgas solo; ven conmigo.',
        avoid:
          'Forzar la tarea mientras está alterado o retirar toda exigencia sin revisar por qué huyó.',
        avoidItems: [
          'Forzar la tarea mientras está alterado.',
          'Retirar toda exigencia sin revisar qué ocurrió.',
          'Aplicar tiempo fuera como respuesta a la fuga.'
        ],
        skillToTeach: 'Pedir descanso o ayuda y volver de forma segura.',
        p3ARemember:
          'Practica en calma cómo decir «pausa» o pedir ayuda para no alejarse solo.'
      },
      C: {
        code: 'C',
        title: 'Había mucho ruido, gente o estímulos',
        situationHeadline: 'Había mucho ruido, gente o estímulos intensos.',
        heroImage: '/sos/sos_fuga.jpg',
        doNow: [
          'Llévalo a una zona segura con menos estímulos.',
          'Reduce demandas mientras se recupera y mantén supervisión próxima.',
          'Acuerden una señal para pedir salir acompañado en futuras ocasiones.'
        ],
        doNowStructured: [
          {
            heading: 'Llévalo a una zona segura más tranquila.',
            detail: 'Aléjalo de la sobrecarga manteniendo protección directa.'
          },
          {
            heading: 'Reduce demandas con supervisión próxima.',
            detail: 'Permite que se recupere sin perderlo de vista.'
          },
          {
            heading: 'Acuerden una señal de salida acompañada.',
            detail: 'Para que en próximas salidas pueda pedir salir contigo.'
          }
        ],
        canSay: 'Hay mucho ruido. Puedes decirme "quiero salir". Vamos juntos.',
        avoid: 'Exigir permanencia en un ambiente intolerable o impedir toda pausa.',
        avoidItems: [
          'Exigir permanencia en un ambiente intolerable.',
          'Impedir toda pausa o salida acompañada.',
          'Dejarlo salir sin un adulto.'
        ],
        skillToTeach: 'Comunicar sobrecarga y pedir salida acompañada.',
        p3ARemember:
          'Antes de entrar a sitios ruidosos, acuerden juntos la señal para pedir «quiero salir» contigo.'
      },
      D: {
        code: 'D',
        title: 'Parecía juego, curiosidad o una carrera',
        situationHeadline: 'Parecía juego, curiosidad o ganas de correr.',
        heroImage: '/sos/sos_fuga.jpg',
        doNow: [
          'Interrumpe el acceso a zonas peligrosas y supervisa de cerca.',
          'Practica "alto" y "ven" en un espacio seguro, como un juego breve con refuerzo inmediato.',
          'Anticipa las reglas de seguridad antes de salir.'
        ],
        doNowStructured: [
          {
            heading: 'Interrumpe el acceso a zonas riesgosas.',
            detail: 'Recupera supervisión cercana sin convertirlo en persecución.'
          },
          {
            heading: 'Practica «alto» y «ven» en lugar seguro.',
            detail: 'Entrénalo como un juego breve en espacios seguros con refuerzo inmediato.'
          },
          {
            heading: 'Anticipa las reglas antes de salir.',
            detail: 'Recuerda dónde se camina de la mano y dónde se puede correr.'
          }
        ],
        canSay: 'En la calle caminamos juntos. Practiquemos "alto" aquí donde estamos seguros.',
        avoid:
          'Correr detrás como persecución divertida o practicar "alto" por primera vez frente al tráfico.',
        avoidItems: [
          'Perseguirlo como un juego divertido.',
          'Practicar «alto» por primera vez frente al tráfico.',
          'Castigar sin enseñar la conducta de seguridad.'
        ],
        skillToTeach: 'Detenerse ante una señal y permanecer junto al adulto.',
        p3ARemember:
          'Refuerza enseguida cada vez que se detenga al decir «alto» o camine a tu lado en contextos seguros.'
      },
      E: {
        code: 'E',
        title: 'No sé qué ocurrió o no pudo explicarlo',
        situationHeadline: 'No se identificó qué provocó que saliera corriendo.',
        heroImage: '/sos/sos_fuga.jpg',
        doNow: [
          'Comprueba cansancio, dolor, miedo, necesidades de comunicación y elementos que atrajeron su atención.',
          'Mantén medidas de supervisión y barreras preventivas apropiadas.',
          'Observa antecedentes en próximos episodios seguros, sin atribuir intenciones.'
        ],
        doNowStructured: [
          {
            heading: 'Comprueba necesidades y distractores.',
            detail: 'Revisa cansancio, dolor, miedo o elementos que atrajeron su atención.'
          },
          {
            heading: 'Refuerza supervisión y barreras.',
            detail: 'Asegura puertas, accesos y acompañamiento directo.'
          },
          {
            heading: 'Observa antecedentes sin etiquetar.',
            detail: 'Si las fugas se repiten, prepara un plan familiar y busca valoración especializada.'
          }
        ],
        canSay: 'No salgas solo. Si necesitas algo, ven a buscarme o muéstramelo.',
        avoid:
          'Etiquetarlo como desobediente o decidir una consecuencia sin comprender el episodio.',
        avoidItems: [
          'Etiquetarlo como desobediente.',
          'Imponer castigos sin comprender el episodio.',
          'Confiar solo en advertencias verbales sin barreras de seguridad.'
        ],
        skillToTeach: 'Pedir ayuda, permanecer cerca y utilizar señales de seguridad.',
        p3ARemember:
          'Ante fugas repetidas, prepara un plan de seguridad con los adultos que lo cuidan y solicita valoración profesional.'
      }
    },
    p3: {
      question: '¿Cómo está tu hijo ahora?',
      subtitle: 'Selecciona la opción que mejor describe lo que está ocurriendo.',
      options: [
        {
          code: 'A',
          stepTag: 'A · A SALVO Y TRANQUILO',
          label: 'Está conmigo y está tranquilo.',
          title: 'Está conmigo y está tranquilo.',
          avatarImage: '/sos/sos1/p3_tranquilo.png',
          cardBg: '#EDF8F5',
          cardBorder: '#C6EADF',
          message:
            'Ahora que está a salvo, puedes practicar una señal sencilla: detenerse, venir o pedir que lo acompañes.',
          rememberAfter:
            'Si vuelve a salir corriendo con frecuencia, prepara un plan de seguridad familiar y escolar y consulta valoración profesional.',
          primaryCtaLabel: 'Ver qué habilidad enseñarle',
          action: 'P3_TEACH',
          allowPostCloseAbc: true
        },
        {
          code: 'B',
          stepTag: 'B · SUPERVISIÓN Y PREVENCIÓN',
          label: 'Está conmigo, pero sigue intentando salir corriendo.',
          title: 'Aumentar supervisión y prevención.',
          avatarImage: '/sos/sos1/p3_sigue.png',
          cardBg: '#FEF7EA',
          cardBorder: '#FAE2B8',
          message:
            'Aumenta la supervisión y aléjalo del acceso a zonas peligrosas. Reduce estímulos o demandas que puedan estar provocando nuevas salidas.',
          rememberAfter:
            'Mantén supervisión directa y bloquea accesos riesgosos; no realices registro ABC mientras siga intentando escapar.',
          primaryCtaLabel: 'Volver a la orientación',
          action: 'P3_STAY',
          blockAbc: true
        },
        {
          code: 'C',
          stepTag: 'C · PRIORIZAR SEGURIDAD',
          label: 'Está empeorando o hay un peligro nuevo.',
          title: 'Priorizar la seguridad.',
          avatarImage: '/sos/sos1/p3_empeora.png',
          cardBg: '#FBEAF0',
          cardBorder: '#F5C7D8',
          message:
            'Vuelve a priorizar la seguridad. Si existe peligro grave o no puedes protegerlo, solicita ayuda de emergencia.',
          rememberAfter:
            'Proteger y pedir ayuda presencial tiene prioridad absoluta sobre cualquier pregunta o estrategia.',
          primaryCtaLabel: 'Comprobar seguridad',
          action: 'P3_RECHECK_P1'
        },
        {
          code: 'D',
          stepTag: 'D · EXTRAVÍO INMEDIATO',
          label: 'Lo perdí de vista o ya no sé dónde está.',
          title: 'Búsqueda inmediata · Extravío.',
          avatarBadge: 'missing',
          cardBg: '#FDE8E8',
          cardBorder: '#F5B5B5',
          message:
            'Inicia la búsqueda inmediata y solicita ayuda de emergencia o de las autoridades. No esperes para completar otras preguntas.',
          rememberAfter:
            'Informa su descripción, última ubicación y advierte de inmediato si hay agua o tráfico cerca.',
          primaryCtaLabel: 'Ir a búsqueda inmediata',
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
