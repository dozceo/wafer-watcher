import { cn } from '@/lib/utils';
import { DefectLevel } from '@/types/wafer';

interface StatusIndicatorProps {
  status: DefectLevel;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
};

const statusClasses = {
  pass: 'bg-status-pass text-status-pass',
  warning: 'bg-status-warning text-status-warning',
  critical: 'bg-status-critical text-status-critical',
};

export function StatusIndicator({ 
  status, 
  size = 'md', 
  pulse = false,
  className 
}: StatusIndicatorProps) {
  return (
    <span
      className={cn(
        'rounded-full status-indicator',
        sizeClasses[size],
        statusClasses[status],
        pulse && 'pulse-glow',
        className
      )}
    />
  );
}
