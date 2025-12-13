import { Wafer, DefectLevel, DefectType } from '@/types/wafer';

const defectTypes: DefectType[] = [
  'scratch', 'particle', 'pattern_defect', 'edge_chip', 'contamination', 'void', 'crack'
];

const defectCauses: Record<DefectType, string[]> = {
  scratch: ['Handling damage', 'Tool contact', 'Transport abrasion'],
  particle: ['Cleanroom contamination', 'Process residue', 'Equipment particle'],
  pattern_defect: ['Lithography error', 'Mask defect', 'Focus variation'],
  edge_chip: ['Mechanical stress', 'Handling error', 'Edge exclusion failure'],
  contamination: ['Chemical residue', 'Metal contamination', 'Organic film'],
  void: ['Deposition fault', 'Gas bubble', 'Incomplete fill'],
  crack: ['Thermal stress', 'Mechanical overload', 'Crystal defect'],
};

const yieldActions: Record<DefectLevel, string[]> = {
  pass: ['Continue to next step', 'Log for tracking', 'No action required'],
  warning: ['Rework recommended', 'Quality review', 'Conditional proceed'],
  critical: ['Scrap wafer', 'Halt lot', 'Engineering review required'],
};

const agentNames = [
  'Vision Analyzer',
  'Pattern Matcher',
  'Defect Classifier',
  'Yield Predictor',
  'Root Cause Agent',
];

function generateAgentInsights(defectLevel: DefectLevel, confidence: number) {
  const numAgents = Math.floor(Math.random() * 3) + 3;
  return agentNames.slice(0, numAgents).map((name, i) => {
    const agentConfidence = confidence + (Math.random() * 20 - 10);
    const agreed = agentConfidence > 50 || defectLevel === 'pass';
    return {
      agentId: `agent-${i + 1}`,
      agentName: name,
      agreed,
      confidence: Math.min(100, Math.max(0, agentConfidence)),
      reasoning: agreed 
        ? `Analysis confirms ${defectLevel === 'pass' ? 'clean wafer' : 'defect presence'} with high certainty based on pattern analysis.`
        : `Uncertainty in classification due to edge case pattern. Recommend manual review.`,
    };
  });
}

function generateWafer(index: number): Wafer {
  const defectLevel: DefectLevel = 
    Math.random() > 0.7 ? 'critical' : 
    Math.random() > 0.5 ? 'warning' : 'pass';
  
  const defectType = defectTypes[Math.floor(Math.random() * defectTypes.length)];
  const confidence = defectLevel === 'pass' 
    ? 85 + Math.random() * 15 
    : 60 + Math.random() * 35;
  
  const analysis = defectLevel !== 'pass' ? {
    type: defectType,
    cause: defectCauses[defectType][Math.floor(Math.random() * defectCauses[defectType].length)],
    yieldAction: yieldActions[defectLevel][Math.floor(Math.random() * yieldActions[defectLevel].length)],
    confidence,
    location: {
      x: Math.random() * 0.6 + 0.2,
      y: Math.random() * 0.6 + 0.2,
      radius: Math.random() * 0.1 + 0.05,
    },
  } : null;

  const hoursAgo = Math.floor(Math.random() * 48);
  const timestamp = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);

  return {
    id: `wafer-${String(index).padStart(4, '0')}`,
    lotId: `LOT-${String(Math.floor(index / 25) + 1).padStart(3, '0')}`,
    waferId: `W${String((index % 25) + 1).padStart(2, '0')}`,
    timestamp,
    defectLevel,
    defectCount: defectLevel === 'pass' ? 0 : Math.floor(Math.random() * 15) + 1,
    yieldPrediction: defectLevel === 'pass' ? 95 + Math.random() * 5 : 
      defectLevel === 'warning' ? 70 + Math.random() * 20 : 30 + Math.random() * 30,
    analysis,
    agentInsights: generateAgentInsights(defectLevel, confidence),
    recursionOccurred: Math.random() > 0.7,
    processingTime: Math.random() * 2000 + 500,
  };
}

export const mockWafers: Wafer[] = Array.from({ length: 50 }, (_, i) => generateWafer(i + 1))
  .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
