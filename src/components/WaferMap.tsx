import { cn } from '@/lib/utils';
import { DefectType, DefectLevel } from '@/types/wafer';

interface WaferMapProps {
  defectType: DefectType;
  defectLevel: DefectLevel;
  className?: string;
}

export function WaferMap({ defectType, defectLevel, className }: WaferMapProps) {
  return (
    <div className={cn('relative aspect-square', className)}>
      {/* Wafer background with grid */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-secondary to-muted wafer-grid overflow-hidden border-2 border-border">
        {/* Wafer surface */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-muted/50 to-secondary/50 backdrop-blur-sm" />
        
        {/* Die grid pattern */}
        <svg className="absolute inset-4" viewBox="0 0 100 100">
          {/* Create a grid of dies */}
          {Array.from({ length: 10 }).map((_, row) =>
            Array.from({ length: 10 }).map((_, col) => {
              const x = col * 10 + 1;
              const y = row * 10 + 1;
              const centerX = 50;
              const centerY = 50;
              const distance = Math.sqrt(
                Math.pow(x + 4 - centerX, 2) + Math.pow(y + 4 - centerY, 2)
              );
              
              // Only show dies within the circular wafer
              if (distance > 42) return null;
              
              // Determine if this die is defective based on pattern type
              let isDefective = false;
              
              switch (defectType) {
                case 'center':
                  isDefective = distance < 15;
                  break;
                case 'donut':
                  isDefective = distance > 15 && distance < 28;
                  break;
                case 'edge_ring':
                  isDefective = distance > 35;
                  break;
                case 'scratch':
                  // Diagonal scratch pattern
                  isDefective = Math.abs((x + 4) - (y + 4)) < 8 && distance < 40;
                  break;
                case 'loc':
                  // Local cluster in one quadrant
                  isDefective = x > 50 && x < 80 && y > 20 && y < 50;
                  break;
                case 'random':
                  // Random pattern
                  isDefective = Math.random() < 0.15;
                  break;
                case 'near_full':
                  // Almost all dies defective
                  isDefective = Math.random() < 0.85;
                  break;
                case 'none':
                default:
                  isDefective = false;
              }
              
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width={8}
                  height={8}
                  rx={0.5}
                  className={cn(
                    'transition-all duration-300',
                    isDefective 
                      ? 'fill-status-critical/60 stroke-status-critical/80' 
                      : 'fill-primary/5 stroke-border/30'
                  )}
                  strokeWidth={0.3}
                />
              );
            })
          )}
        </svg>

        {/* Notch indicator */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-2 bg-background rounded-t-sm" />
      </div>

      {/* Labels */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground font-mono">
        TOP
      </div>
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground font-mono">
        NOTCH
      </div>
    </div>
  );
}
