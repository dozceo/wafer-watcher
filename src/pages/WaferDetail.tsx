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
  TrendingUp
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
            <p className="text-muted-foreground mb-4">The wafer you're looking for doesn't exist.</p>
            <Link to="/" className="text-primary hover:underline">
              Return to Overview
            </Link>
          </div>
        </main>
      </div>
    );
  }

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
                pulse={wafer.defectLevel === 'critical'} 
              />
              <Badge variant={wafer.defectLevel} className="uppercase">
                {wafer.defectLevel}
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
                    defectLevel={wafer.defectLevel} 
                    analysis={wafer.analysis}
                    className="w-72 h-72"
                  />
                </div>
                {wafer.analysis && (
                  <div className="mt-4 p-3 rounded-lg bg-secondary/50 border border-border/50">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <AlertTriangle className="w-4 h-4 text-status-warning" />
                      Defect detected at position ({(wafer.analysis.location.x * 100).toFixed(0)}%, {(wafer.analysis.location.y * 100).toFixed(0)}%)
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Analysis Output */}
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Analysis Output
                </CardTitle>
              </CardHeader>
              <CardContent>
                {wafer.analysis ? (
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <span className="data-label">Defect Type</span>
                        <p className="text-lg font-medium capitalize mt-1">
                          {wafer.analysis.type.replace('_', ' ')}
                        </p>
                      </div>
                      <div>
                        <span className="data-label">Root Cause</span>
                        <p className="text-sm text-foreground mt-1">
                          {wafer.analysis.cause}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <span className="data-label">Yield Action</span>
                        <p className={cn(
                          'text-sm font-medium mt-1',
                          wafer.defectLevel === 'critical' && 'text-status-critical',
                          wafer.defectLevel === 'warning' && 'text-status-warning',
                        )}>
                          {wafer.analysis.yieldAction}
                        </p>
                      </div>
                      <div>
                        <span className="data-label">Confidence</span>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary transition-all duration-500"
                              style={{ width: `${wafer.analysis.confidence}%` }}
                            />
                          </div>
                          <span className="font-mono text-sm font-medium">
                            {wafer.analysis.confidence.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-status-pass/10 flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-8 h-8 text-status-pass" />
                    </div>
                    <p className="text-lg font-medium text-status-pass">No Defects Detected</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Wafer passed all inspection criteria
                    </p>
                  </div>
                )}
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
