import React, { useState, useCallback } from 'react';
import RoleSelection from './components/RoleSelection';
import StageView from './components/StageView';
import EndingScreen from './components/EndingScreen';
import { roles, stages, consequences, endings } from './data/gameData';

function clampMetrics(metrics) {
  return {
    usLead: Math.max(0, Math.min(100, metrics.usLead)),
    safetyRisk: Math.max(0, Math.min(100, metrics.safetyRisk)),
    publicTrust: Math.max(0, Math.min(100, metrics.publicTrust)),
    agiProgress: Math.max(0, Math.min(100, metrics.agiProgress)),
  };
}

function determineEnding(metrics) {
  if (metrics.safetyRisk >= 100) return endings.catastrophic;
  if (metrics.agiProgress >= 100) return endings.uncontrolled;
  if (metrics.publicTrust > 60 && metrics.safetyRisk < 50) return endings.aligned;
  if (metrics.usLead > 70) return endings.dominance;
  if (metrics.safetyRisk > 70 || metrics.publicTrust < 30) return endings.raceToBottom;
  return endings.truce;
}

const GAME_PHASES = {
  ROLE_SELECT: 'ROLE_SELECT',
  STAGE: 'STAGE',
  ENDING: 'ENDING',
};

export default function App() {
  const [phase, setPhase] = useState(GAME_PHASES.ROLE_SELECT);
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [metrics, setMetrics] = useState(null);
  const [previousMetrics, setPreviousMetrics] = useState(null);
  const [currentConsequence, setCurrentConsequence] = useState(null);
  const [choicesMade, setChoicesMade] = useState([]);
  const [ending, setEnding] = useState(null);

  const handleRoleSelect = useCallback((roleId) => {
    const role = roles[roleId];
    setSelectedRole(role);
    setMetrics({ ...role.startingMetrics });
    setPreviousMetrics(null);
    setCurrentStageIndex(0);
    setChoicesMade([]);
    setCurrentConsequence(null);
    setEnding(null);
    setPhase(GAME_PHASES.STAGE);
  }, []);

  const handleDecision = useCallback(
    (optionId) => {
      const stageId = stages[currentStageIndex].id;
      const consequence = consequences[selectedRole.id][stageId][optionId];
      const optionLabel = stages[currentStageIndex].options.find((o) => o.id === optionId).label;

      setPreviousMetrics({ ...metrics });

      const newMetrics = clampMetrics({
        usLead: metrics.usLead + consequence.deltas.usLead,
        safetyRisk: metrics.safetyRisk + consequence.deltas.safetyRisk,
        publicTrust: metrics.publicTrust + consequence.deltas.publicTrust,
        agiProgress: metrics.agiProgress + consequence.deltas.agiProgress,
      });

      setMetrics(newMetrics);
      setCurrentConsequence(consequence);
      setChoicesMade((prev) => [...prev, optionLabel]);

      // Check for early ending conditions
      if (newMetrics.safetyRisk >= 100 || newMetrics.agiProgress >= 100) {
        // Still show consequence, ending triggers on continue
      }
    },
    [currentStageIndex, selectedRole, metrics]
  );

  const handleContinue = useCallback(() => {
    setCurrentConsequence(null);
    setPreviousMetrics(null);

    // Check early endings
    if (metrics.safetyRisk >= 100 || metrics.agiProgress >= 100) {
      setEnding(determineEnding(metrics));
      setPhase(GAME_PHASES.ENDING);
      return;
    }

    // Check if we've completed all stages
    if (currentStageIndex >= stages.length - 1) {
      setEnding(determineEnding(metrics));
      setPhase(GAME_PHASES.ENDING);
      return;
    }

    setCurrentStageIndex((prev) => prev + 1);
  }, [currentStageIndex, metrics]);

  const handleRestart = useCallback(() => {
    setPhase(GAME_PHASES.ROLE_SELECT);
    setSelectedRole(null);
    setCurrentStageIndex(0);
    setMetrics(null);
    setPreviousMetrics(null);
    setCurrentConsequence(null);
    setChoicesMade([]);
    setEnding(null);
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0a1628' }}>
      {phase === GAME_PHASES.ROLE_SELECT && (
        <RoleSelection roles={roles} onSelect={handleRoleSelect} />
      )}

      {phase === GAME_PHASES.STAGE && selectedRole && (
        <StageView
          stage={stages[currentStageIndex]}
          role={selectedRole}
          metrics={metrics}
          previousMetrics={previousMetrics}
          consequence={currentConsequence}
          onDecision={handleDecision}
          onContinue={handleContinue}
          isLastStage={currentStageIndex >= stages.length - 1}
          choicesMade={choicesMade}
        />
      )}

      {phase === GAME_PHASES.ENDING && ending && (
        <EndingScreen
          ending={ending}
          metrics={metrics}
          role={selectedRole}
          choicesMade={choicesMade}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
