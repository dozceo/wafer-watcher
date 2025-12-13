export type DefectLevel = 'high' | 'low' | 'none';

export type DefectType = 
  | 'center'
  | 'donut'
  | 'edge_ring'
  | 'scratch'
  | 'loc'
  | 'random'
  | 'near_full'
  | 'none';

export interface DefectInfo {
  type: DefectType;
  label: string;
  explanation: string;
  cause: string;
  yieldImprovement: string;
  level: DefectLevel;
}

export const DEFECT_CATALOG: Record<DefectType, Omit<DefectInfo, 'type'>> = {
  center: {
    label: 'Center',
    explanation: 'Cluster of defects in the middle',
    cause: 'RF impedance mismatch or uniformity issues in deposition/etching',
    yieldImprovement: 'Check RF matching network, recalibrate plasma uniformity, inspect showerhead for clogging',
    level: 'high',
  },
  donut: {
    label: 'Donut',
    explanation: 'A ring of defects with a clear center',
    cause: 'Heat transfer issues or electrostatic chuck problems',
    yieldImprovement: 'Inspect ESC for damage, verify helium backside cooling, check thermal uniformity',
    level: 'high',
  },
  edge_ring: {
    label: 'Edge-Ring',
    explanation: 'A ring of defects around the wafer perimeter',
    cause: 'Edge bead removal failure or clamping issues',
    yieldImprovement: 'Adjust edge exclusion zone, recalibrate EBR process, inspect edge ring consumables',
    level: 'high',
  },
  scratch: {
    label: 'Scratch',
    explanation: 'A straight or curved line of defects',
    cause: 'Mechanical handling errors (robot arm scraping the wafer)',
    yieldImprovement: 'Recalibrate robot arm, check end effector alignment, inspect transfer chamber',
    level: 'high',
  },
  loc: {
    label: 'Loc (Local)',
    explanation: 'A "blob" or cluster in one specific area',
    cause: 'Localized particle contamination',
    yieldImprovement: 'Identify contamination source, perform particle mapping, clean chamber',
    level: 'high',
  },
  random: {
    label: 'Random',
    explanation: 'Defects scattered like salt and pepper',
    cause: 'Typically normal yield loss (dust, impurities)',
    yieldImprovement: 'Maintain cleanroom protocols, routine preventive maintenance, filter replacement',
    level: 'low',
  },
  near_full: {
    label: 'Near-Full',
    explanation: 'Almost the entire wafer is defective',
    cause: 'Catastrophic process failure',
    yieldImprovement: 'Halt production, full equipment diagnostic, root cause analysis required',
    level: 'high',
  },
  none: {
    label: 'None',
    explanation: 'No distinct pattern (Good wafer)',
    cause: 'Normal production',
    yieldImprovement: 'Continue standard process - wafer meets quality standards',
    level: 'none',
  },
};

export interface DefectAnalysis {
  type: DefectType;
  info: DefectInfo;
  confidence: number;
  defectCount: number;
}

export interface AgentInsight {
  agentId: string;
  agentName: string;
  agreed: boolean;
  confidence: number;
  reasoning: string;
}

export interface Wafer {
  id: string;
  lotId: string;
  waferId: string;
  timestamp: Date;
  defectLevel: DefectLevel;
  defectCount: number;
  yieldPrediction: number;
  analysis: DefectAnalysis;
  agentInsights: AgentInsight[];
  recursionOccurred: boolean;
  processingTime: number;
}
