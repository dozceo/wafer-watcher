import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AgentInsight } from '@/types/wafer';
import { cn } from '@/lib/utils';
import { Bot, CheckCircle, XCircle, RefreshCw, Brain } from 'lucide-react';

interface AgentInsightPanelProps {
  insights: AgentInsight[];
  recursionOccurred: boolean;
  className?: string;
}

export function AgentInsightPanel({ 
  insights, 
  recursionOccurred,
  className 
}: AgentInsightPanelProps) {
  const agreedCount = insights.filter(i => i.agreed).length;
  const consensusPercentage = (agreedCount / insights.length) * 100;
  const averageConfidence = insights.reduce((sum, i) => sum + i.confidence, 0) / insights.length;

  return (
    <Card className={cn('glass-panel', className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Agent Insights
          </CardTitle>
          {recursionOccurred && (
            <Badge variant="info" className="flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />
              Recursion
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Consensus Overview */}
        <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Agent Consensus</span>
            <span className="font-mono text-sm text-primary">
              {agreedCount}/{insights.length} agreed
            </span>
          </div>
          <Progress 
            value={consensusPercentage} 
            className="h-2 bg-muted"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>Average Confidence: {averageConfidence.toFixed(1)}%</span>
            <span className={cn(
              consensusPercentage >= 80 ? 'text-status-pass' :
              consensusPercentage >= 50 ? 'text-status-warning' : 'text-status-critical'
            )}>
              {consensusPercentage >= 80 ? 'Strong' : 
               consensusPercentage >= 50 ? 'Moderate' : 'Weak'} Consensus
            </span>
          </div>
        </div>

        {/* Recursion Info */}
        {recursionOccurred && (
          <div className="p-3 rounded-lg bg-status-info/10 border border-status-info/20">
            <div className="flex items-start gap-2">
              <RefreshCw className="w-4 h-4 text-status-info mt-0.5" />
              <div>
                <p className="text-sm font-medium text-status-info">Recursive Analysis Performed</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Initial classification uncertainty triggered additional analysis cycles to improve accuracy.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Individual Agent Cards */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground">Agent Breakdown</h4>
          {insights.map((insight) => (
            <div
              key={insight.agentId}
              className={cn(
                'p-3 rounded-lg border transition-all duration-200',
                insight.agreed 
                  ? 'bg-status-pass/5 border-status-pass/20' 
                  : 'bg-status-warning/5 border-status-warning/20'
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center',
                    insight.agreed ? 'bg-status-pass/20' : 'bg-status-warning/20'
                  )}>
                    <Bot className={cn(
                      'w-4 h-4',
                      insight.agreed ? 'text-status-pass' : 'text-status-warning'
                    )} />
                  </div>
                  <div>
                    <span className="text-sm font-medium">{insight.agentName}</span>
                    <div className="flex items-center gap-1 mt-0.5">
                      {insight.agreed ? (
                        <CheckCircle className="w-3 h-3 text-status-pass" />
                      ) : (
                        <XCircle className="w-3 h-3 text-status-warning" />
                      )}
                      <span className="text-xs text-muted-foreground">
                        {insight.agreed ? 'Agreed' : 'Disagreed'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-sm font-medium">
                    {insight.confidence.toFixed(0)}%
                  </span>
                  <p className="text-xs text-muted-foreground">confidence</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                {insight.reasoning}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
