export type DefectLevel = 'pass' | 'warning' | 'critical';

export type DefectType = 
  | 'scratch'
  | 'particle'
  | 'pattern_defect'
  | 'edge_chip'
  | 'contamination'
  | 'void'
  | 'crack';

export interface DefectAnalysis {
  type: DefectType;
  cause: string;
  yieldAction: string;
  confidence: number;
  location: { x: number; y: number; radius: number };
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
  analysis: DefectAnalysis | null;
  agentInsights: AgentInsight[];
  recursionOccurred: boolean;
  processingTime: number;
}
