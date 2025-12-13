import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { WaferMap } from '@/components/WaferMap';
import { AgentInsightPanel } from '@/components/AgentInsightPanel';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusIndicator } from '@/components/StatusIndicator';
import { mockWafers } from '@/data/mockWafers';
import { cn } from '@/lib/utils';
import { 
  ArrowLeft, 
  Clock, 
  Cpu, 
  Target, 
  AlertTriangle,
  Zap,
  FileText,
  TrendingUp,
  Wrench,
  Info
} from 'lucide-react';

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

const levelLabels = {
  none: 'Good',
  low: 'Low Risk',
  high: 'High Risk',
};

const WaferDetail = () => {
  const { id } = useParams<{ id: string }>();
  const wafer = mockWafers.find((w) => w.id === id);

  if (!wafer) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-6 py-8">
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold mb-2">Wafer Not Found</h2>
            <p className="text-muted-foreground mb-4">The wafer you are looking for does not exist.</p>
            <Link to="/" className="text-primary hover:underline">
              Return to Overview
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const { analysis } = wafer;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Overview
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold font-mono">{wafer.waferId}</h1>
              <StatusIndicator 
                status={wafer.defectLevel} 
                size="lg" 
                pulse={wafer.defectLevel === 'high'} 
              />
              <Badge variant={wafer.defectLevel} className="uppercase">
                {levelLabels[wafer.defectLevel]}
              </Badge>
            </div>
            <p className="text-muted-foreground">
              {wafer.lotId} • Inspected {formatDate(wafer.timestamp)}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-2xl font-semibold font-mono text-primary">
                {wafer.yieldPrediction.toFixed(1)}%
              </p>
              <p className="text-xs text-muted-foreground">Yield Prediction</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Wafer Map & Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wafer Map */}
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Wafer Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center py-4">
                  <WaferMap 
                    defectType={analysis.type}
                    defectLevel={wafer.defectLevel}
                    className="w-72 h-72"
                  />
                </div>
                <div className="mt-4 p-3 rounded-lg bg-secondary/50 border border-border/50">
                  <div className="flex items-center gap-2 text-sm">
                    <Info className="w-4 h-4 text-status-info" />
                    <span className="text-muted-foreground">Pattern:</span>
                    <span className="font-medium">{analysis.info.label}</span>
                    <span className="text-muted-foreground">—</span>
                    <span className="text-muted-foreground">{analysis.info.explanation}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Analysis Output - The Key Section */}
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Analysis Output
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Level of Defect */}
                <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="data-label">Level of Defect</span>
                      <p className={cn(
                        'text-2xl font-semibold mt-1',
                        wafer.defectLevel === 'high' && 'text-status-critical',
                        wafer.defectLevel === 'low' && 'text-status-warning',
                        wafer.defectLevel === 'none' && 'text-status-pass',
                      )}>
                        {wafer.defectLevel === 'high' ? 'HIGH' : wafer.defectLevel === 'low' ? 'LOW' : 'NONE'}
                      </p>
                    </div>
                    <div className={cn(
                      'w-16 h-16 rounded-xl flex items-center justify-center',
                      wafer.defectLevel === 'high' && 'bg-status-critical/20',
                      wafer.defectLevel === 'low' && 'bg-status-warning/20',
                      wafer.defectLevel === 'none' && 'bg-status-pass/20',
                    )}>
                      {wafer.defectLevel === 'high' && <AlertTriangle className="w-8 h-8 text-status-critical" />}
                      {wafer.defectLevel === 'low' && <AlertTriangle className="w-8 h-8 text-status-warning" />}
                      {wafer.defectLevel === 'none' && <TrendingUp className="w-8 h-8 text-status-pass" />}
                    </div>
                  </div>
                </div>

                {/* Type of Defect */}
                <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                  <span className="data-label">Type of Defect</span>
                  <p className="text-xl font-semibold mt-1">{analysis.info.label}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {analysis.info.explanation}
                  </p>
                </div>

                {/* Root Cause */}
                <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                  <span className="data-label">Root Cause</span>
                  <p className="text-foreground mt-2 leading-relaxed">
                    {analysis.info.cause}
                  </p>
                </div>

                {/* How to Improve Yield */}
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench className="w-4 h-4 text-primary" />
                    <span className="data-label text-primary">How to Improve Yield</span>
                  </div>
                  <p className="text-foreground leading-relaxed">
                    {analysis.info.yieldImprovement}
                  </p>
                </div>

                {/* Confidence */}
                <div className="p-4 rounded-lg bg-secondary/30 border border-border/50">
                  <span className="data-label">Detection Confidence</span>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          'h-full transition-all duration-500 rounded-full',
                          analysis.confidence >= 85 ? 'bg-status-pass' :
                          analysis.confidence >= 70 ? 'bg-status-warning' : 'bg-status-critical'
                        )}
                        style={{ width: `${analysis.confidence}%` }}
                      />
                    </div>
                    <span className="font-mono text-xl font-semibold min-w-[60px] text-right">
                      {analysis.confidence.toFixed(0)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Processing Info */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="glass-panel">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-mono text-lg font-medium">
                        {wafer.processingTime.toFixed(0)}ms
                      </p>
                      <p className="text-xs text-muted-foreground">Processing Time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="glass-panel">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Cpu className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-mono text-lg font-medium">
                        {wafer.agentInsights.length}
                      </p>
                      <p className="text-xs text-muted-foreground">Agents Used</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="glass-panel">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-mono text-lg font-medium">
                        {wafer.defectCount}
                      </p>
                      <p className="text-xs text-muted-foreground">Defects Found</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Agent Insights */}
          <div>
            <AgentInsightPanel 
              insights={wafer.agentInsights}
              recursionOccurred={wafer.recursionOccurred}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default WaferDetail;
