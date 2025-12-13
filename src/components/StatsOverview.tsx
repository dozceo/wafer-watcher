import { Card, CardContent } from '@/components/ui/card';
import { Wafer } from '@/types/wafer';
import { cn } from '@/lib/utils';
import { Activity, AlertTriangle, CheckCircle2, XCircle, TrendingUp } from 'lucide-react';

interface StatsOverviewProps {
  wafers: Wafer[];
  className?: string;
}

export function StatsOverview({ wafers, className }: StatsOverviewProps) {
  const stats = {
    total: wafers.length,
    pass: wafers.filter(w => w.defectLevel === 'pass').length,
    warning: wafers.filter(w => w.defectLevel === 'warning').length,
    critical: wafers.filter(w => w.defectLevel === 'critical').length,
    avgYield: wafers.reduce((sum, w) => sum + w.yieldPrediction, 0) / wafers.length,
  };

  const statCards = [
    {
      label: 'Total Inspected',
      value: stats.total,
      icon: Activity,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Passed',
      value: stats.pass,
      icon: CheckCircle2,
      color: 'text-status-pass',
      bgColor: 'bg-status-pass/10',
    },
    {
      label: 'Warnings',
      value: stats.warning,
      icon: AlertTriangle,
      color: 'text-status-warning',
      bgColor: 'bg-status-warning/10',
    },
    {
      label: 'Critical',
      value: stats.critical,
      icon: XCircle,
      color: 'text-status-critical',
      bgColor: 'bg-status-critical/10',
    },
    {
      label: 'Avg Yield',
      value: `${stats.avgYield.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-status-info',
      bgColor: 'bg-status-info/10',
    },
  ];

  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-5 gap-4', className)}>
      {statCards.map((stat) => (
        <Card key={stat.label} className="glass-panel">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', stat.bgColor)}>
                <stat.icon className={cn('w-5 h-5', stat.color)} />
              </div>
              <div>
                <p className="text-2xl font-semibold font-mono">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
