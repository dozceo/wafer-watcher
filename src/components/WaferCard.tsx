import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatusIndicator } from '@/components/StatusIndicator';
import { Wafer } from '@/types/wafer';
import { cn } from '@/lib/utils';
import { Clock, Cpu, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

interface WaferCardProps {
  wafer: Wafer;
  className?: string;
}

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

const levelIcons = {
  none: CheckCircle2,
  low: AlertTriangle,
  high: XCircle,
};

const levelLabels = {
  none: 'Good',
  low: 'Low Risk',
  high: 'High Risk',
};

export function WaferCard({ wafer, className }: WaferCardProps) {
  const Icon = levelIcons[wafer.defectLevel];

  return (
    <Link to={`/wafer/${wafer.id}`}>
      <Card 
        className={cn(
          'glass-panel hover:border-primary/50 transition-all duration-300 cursor-pointer group',
          'hover:shadow-glow hover:-translate-y-0.5',
          className
        )}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center',
                wafer.defectLevel === 'none' && 'bg-status-pass/10',
                wafer.defectLevel === 'low' && 'bg-status-warning/10',
                wafer.defectLevel === 'high' && 'bg-status-critical/10',
              )}>
                <Icon className={cn(
                  'w-5 h-5',
                  wafer.defectLevel === 'none' && 'text-status-pass',
                  wafer.defectLevel === 'low' && 'text-status-warning',
                  wafer.defectLevel === 'high' && 'text-status-critical',
                )} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-medium text-foreground">
                    {wafer.waferId}
                  </span>
                  <StatusIndicator 
                    status={wafer.defectLevel} 
                    size="sm" 
                    pulse={wafer.defectLevel === 'high'} 
                  />
                </div>
                <span className="text-xs text-muted-foreground">{wafer.lotId}</span>
              </div>
            </div>
            
            <Badge variant={wafer.defectLevel} className="uppercase text-[10px]">
              {levelLabels[wafer.defectLevel]}
            </Badge>
          </div>

          {/* Defect Type */}
          <div className="mt-3 px-2 py-1.5 rounded bg-secondary/50 border border-border/50">
            <span className="text-xs text-muted-foreground">Type: </span>
            <span className="text-xs font-medium text-foreground">
              {wafer.analysis.info.label}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            <div>
              <span className="data-label">Defects</span>
              <p className="data-value">{wafer.defectCount}</p>
            </div>
            <div>
              <span className="data-label">Yield</span>
              <p className="data-value">{wafer.yieldPrediction.toFixed(1)}%</p>
            </div>
            <div>
              <span className="data-label">Confidence</span>
              <p className="data-value">
                {wafer.analysis.confidence.toFixed(0)}%
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {formatTimeAgo(wafer.timestamp)}
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              {wafer.agentInsights.length} agents
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
