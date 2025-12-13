import { Wafer, DefectLevel, DefectType, DEFECT_CATALOG, DefectInfo } from '@/types/wafer';

const defectTypes: DefectType[] = [
  'center', 'donut', 'edge_ring', 'scratch', 'loc', 'random', 'near_full', 'none'
];

const agentNames = [
  'Vision Analyzer',
  'Pattern Matcher',
  'Defect Classifier',
  'Yield Predictor',
  'Root Cause Agent',
];

function generateAgentInsights(defectType: DefectType, confidence: number) {
  const numAgents = Math.floor(Math.random() * 3) + 3;
  const catalog = DEFECT_CATALOG[defectType];
  
  return agentNames.slice(0, numAgents).map((name, i) => {
    const agentConfidence = confidence + (Math.random() * 20 - 10);
    const agreed = agentConfidence > 50 || defectType === 'none';
    return {
      agentId: `agent-${i + 1}`,
      agentName: name,
      agreed,
      confidence: Math.min(100, Math.max(0, agentConfidence)),
      reasoning: agreed 
        ? defectType === 'none' 
          ? 'Analysis confirms clean wafer with no detectable defect patterns.'
          : `Detected ${catalog.label} pattern. ${catalog.explanation}. Root cause analysis points to: ${catalog.cause}`
        : `Pattern classification uncertain. Additional analysis cycles recommended for confirmation.`,
    };
  });
}

function getDefectInfo(type: DefectType): DefectInfo {
  const catalog = DEFECT_CATALOG[type];
  return {
    type,
    ...catalog,
  };
}

function generateWafer(index: number): Wafer {
  // Weighted random selection - more "none" and "random" as they're common
  const weights = {
    none: 0.35,
    random: 0.20,
    center: 0.08,
    donut: 0.08,
    edge_ring: 0.08,
    scratch: 0.08,
    loc: 0.08,
    near_full: 0.05,
  };
  
  let rand = Math.random();
  let defectType: DefectType = 'none';
  for (const [type, weight] of Object.entries(weights)) {
    rand -= weight;
    if (rand <= 0) {
      defectType = type as DefectType;
      break;
    }
  }

  const info = getDefectInfo(defectType);
  const defectLevel = info.level;
  
  const confidence = defectType === 'none' 
    ? 92 + Math.random() * 8 
    : 70 + Math.random() * 25;
  
  const defectCount = defectType === 'none' 
    ? 0 
    : defectType === 'near_full'
    ? Math.floor(Math.random() * 500) + 200
    : defectType === 'random'
    ? Math.floor(Math.random() * 30) + 5
    : Math.floor(Math.random() * 50) + 10;

  const yieldPrediction = defectType === 'none' 
    ? 95 + Math.random() * 5 
    : defectType === 'near_full'
    ? 5 + Math.random() * 15
    : defectType === 'random'
    ? 75 + Math.random() * 15
    : 40 + Math.random() * 35;

  const hoursAgo = Math.floor(Math.random() * 48);
  const timestamp = new Date(Date.now() - hoursAgo * 60 * 60 * 1000);

  return {
    id: `wafer-${String(index).padStart(4, '0')}`,
    lotId: `LOT-${String(Math.floor(index / 25) + 1).padStart(3, '0')}`,
    waferId: `W${String((index % 25) + 1).padStart(2, '0')}`,
    timestamp,
    defectLevel,
    defectCount,
    yieldPrediction,
    analysis: {
      type: defectType,
      info,
      confidence,
      defectCount,
    },
    agentInsights: generateAgentInsights(defectType, confidence),
    recursionOccurred: defectType !== 'none' && Math.random() > 0.6,
    processingTime: Math.random() * 2000 + 500,
  };
}

export const mockWafers: Wafer[] = Array.from({ length: 50 }, (_, i) => generateWafer(i + 1))
  .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
