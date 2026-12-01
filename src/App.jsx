import React, { useState } from 'react';
import Layout from './components/Layout';
import HomeDashboard from './components/HomeDashboard';
import CoachChatScreen from './components/CoachChatScreen';
import SosFlowScreen from './components/SosFlowScreen';
import LearnHubScreen from './components/LearnHubScreen';
import SkillExperienceScreen from './components/SkillExperienceScreen';
import ConectaSkillScreen from './components/ConectaSkillScreen';
import HablaClaroSkillScreen from './components/HablaClaroSkillScreen';
import ElogiaSkillScreen from './components/ElogiaSkillScreen';
import MotivaSkillScreen from './components/MotivaSkillScreen';
import DaEjemploSkillScreen from './components/DaEjemploSkillScreen';
import PractiquenJuntosSkillScreen from './components/PractiquenJuntosSkillScreen';
import AnticipateSkillScreen from './components/AnticipateSkillScreen';
import PonLimitesSkillScreen from './components/PonLimitesSkillScreen';
import EnsenaQueHacerSkillScreen from './components/EnsenaQueHacerSkillScreen';
import SeConstanteSkillScreen from './components/SeConstanteSkillScreen';
import PlanScreen from './components/PlanScreen';
import ProgressScreen from './components/ProgressScreen';
import RegisterPracticeScreen from './components/RegisterPracticeScreen';
import EmergencyButton from './components/EmergencyButton';
import { getSkillById } from './data/learnBank';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [currentScreen, setCurrentScreen] = useState(null); // 'sos' | 'registerPractice' | null
  const [selectedSkill, setSelectedSkill] = useState(null); // Objeto de habilidad activa en el wizard
  const [selectedSkillInitialStep, setSelectedSkillInitialStep] = useState(null);
  const [practiceSkillId, setPracticeSkillId] = useState('conecta');
  const [progressInitialSkillId, setProgressInitialSkillId] = useState(null);

  const handleActionClick = (actionId) => {
    if (actionId === 'help') {
      setSelectedSkill(null);
      setCurrentScreen('sos');
    } else if (actionId === 'learn') {
      setActiveTab('aprender');
      setSelectedSkill(null);
      setCurrentScreen(null);
    } else if (actionId === 'plan') {
      setActiveTab('plan');
      setSelectedSkill(null);
      setCurrentScreen(null);
    }
  };

  const handleStartRegisterPractice = (skillId = 'conecta') => {
    setPracticeSkillId(skillId);
    setCurrentScreen('registerPractice');
  };

  const renderContent = () => {
    // 1. Módulo SOS (mismo flujo para botón flotante SOS y «Ayúdame ahora»)
    if (currentScreen === 'sos') {
      return (
        <SosFlowScreen
          onBack={() => setCurrentScreen(null)}
        />
      );
    }

    // 2. Pantalla de registro de práctica (5 preguntas + feedback clínico)
    if (currentScreen === 'registerPractice') {
      return (
        <RegisterPracticeScreen
          skillId={practiceSkillId}
          onBack={() => setCurrentScreen(null)}
          onComplete={() => {
            setCurrentScreen(null);
            setActiveTab('plan');
          }}
          onGoToPlan={() => {
            setCurrentScreen(null);
            setActiveTab('plan');
          }}
          onGoToProgress={(targetSkillId) => {
            setCurrentScreen(null);
            setProgressInitialSkillId(targetSkillId || practiceSkillId);
            setActiveTab('progreso');
          }}
          onReviewSkill={(targetSkillId, initialStep = 3) => {
            setCurrentScreen(null);
            setSelectedSkillInitialStep(initialStep);
            setSelectedSkill(getSkillById(targetSkillId || practiceSkillId));
          }}
        />
      );
    }

    // 3. Experiencia guiada de habilidad
    if (selectedSkill) {
      // Habilidad 1: Conecta y juega
      if (selectedSkill.id === 'conecta') {
        return (
          <ConectaSkillScreen
            initialStep={selectedSkillInitialStep}
            onBack={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
            }}
            onComplete={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 2: Elogia
      if (selectedSkill.id === 'elogia') {
        return (
          <ElogiaSkillScreen
            initialStep={selectedSkillInitialStep}
            onBack={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
            }}
            onComplete={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 3: Habla claro
      if (selectedSkill.id === 'habla_claro') {
        return (
          <HablaClaroSkillScreen
            onBack={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
            }}
            onComplete={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setSelectedSkillInitialStep(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 4: Motiva
      if (selectedSkill.id === 'motiva') {
        return (
          <MotivaSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 5: Da ejemplo
      if (selectedSkill.id === 'da_ejemplo') {
        return (
          <DaEjemploSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 6: Practiquen juntos
      if (selectedSkill.id === 'practiquen_juntos') {
        return (
          <PractiquenJuntosSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 7: Anticípate
      if (selectedSkill.id === 'anticipate') {
        return (
          <AnticipateSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 8: Pon límites
      if (selectedSkill.id === 'pon_limites') {
        return (
          <PonLimitesSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 9: Enseña qué hacer
      if (selectedSkill.id === 'ensena_que_hacer') {
        return (
          <EnsenaQueHacerSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Habilidad 10: Sé constante
      if (selectedSkill.id === 'se_constante') {
        return (
          <SeConstanteSkillScreen
            onBack={() => setSelectedSkill(null)}
            onComplete={() => {
              setSelectedSkill(null);
              setActiveTab('aprender');
            }}
            onGoToPlan={() => {
              setSelectedSkill(null);
              setActiveTab('plan');
            }}
          />
        );
      }

      // Otras habilidades usan la experiencia de alta fidelidad SkillExperienceScreen
      return (
        <SkillExperienceScreen
          skill={selectedSkill}
          onBack={() => setSelectedSkill(null)}
          onComplete={() => {
            setSelectedSkill(null);
            setActiveTab('aprender');
          }}
          onGoToPlan={() => {
            setSelectedSkill(null);
            setActiveTab('plan');
          }}
          onExploreOther={() => setSelectedSkill(null)}
        />
      );
    }

    // 4. Catálogo "Quiero aprender" (10 Habilidades Prácticas con Conecta y Juega de #1)
    if (activeTab === 'aprender') {
      return (
        <LearnHubScreen
          onSelectSkill={(skill) => setSelectedSkill(skill)}
          onBack={() => setActiveTab('inicio')}
        />
      );
    }

    // 5. Mi Plan (Prácticas pendientes, realizadas e historial)
    if (activeTab === 'plan') {
      return (
        <PlanScreen
          onRegisterPractice={handleStartRegisterPractice}
          onExploreSkills={() => setActiveTab('aprender')}
        />
      );
    }

    // 6. Mi Progreso (Resumen de aprendizajes, detalle y comparativa de prácticas)
    if (activeTab === 'progreso') {
      return (
        <ProgressScreen
          initialSkillId={progressInitialSkillId}
          onClearInitialSkill={() => setProgressInitialSkillId(null)}
          onSelectSkillToLearn={(skill) => {
            setSelectedSkillInitialStep(null);
            setSelectedSkill(skill);
          }}
          onRegisterPractice={handleStartRegisterPractice}
        />
      );
    }

    // 7. Chat con el Coach
    if (activeTab === 'coach') {
      return <CoachChatScreen onBack={() => setActiveTab('inicio')} />;
    }

    // 8. Pantalla de inicio por defecto
    return <HomeDashboard onActionClick={handleActionClick} />;
  };

  const isFullViewScreen = currentScreen === 'sos' || 
                           currentScreen === 'registerPractice' || 
                           activeTab === 'coach' || 
                           Boolean(selectedSkill) || 
                           activeTab === 'aprender' || 
                           activeTab === 'plan' || 
                           activeTab === 'progreso';

  const shouldHideBottomNav = Boolean(selectedSkill) || 
                              currentScreen === 'registerPractice' || 
                              currentScreen === 'sos';

  const showFloatingSosButton =
    ['inicio', 'plan', 'aprender', 'progreso'].includes(activeTab) &&
    currentScreen === null &&
    selectedSkill === null;

  return (
    <Layout 
      hideHeader={isFullViewScreen} 
      hideBottomNav={shouldHideBottomNav}
      activeTab={activeTab} 
      onTabChange={(tab) => {
        setCurrentScreen(null);
        setSelectedSkill(null);
        setSelectedSkillInitialStep(null);
        if (tab !== 'progreso') setProgressInitialSkillId(null);
        setActiveTab(tab);
      }}
      floatingAction={
        showFloatingSosButton ? (
          <EmergencyButton onClick={() => handleActionClick('help')} />
        ) : null
      }
    >
      {renderContent()}
    </Layout>
  );
}
