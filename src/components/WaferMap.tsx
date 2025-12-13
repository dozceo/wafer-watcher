import { cn } from '@/lib/utils';
import { DefectAnalysis, DefectLevel } from '@/types/wafer';

interface WaferMapProps {
  defectLevel: DefectLevel;
  analysis: DefectAnalysis | null;
  className?: string;
}

export function WaferMap({ defectLevel, analysis, className }: WaferMapProps) {
  const defectColor = {
    pass: 'rgba(52, 211, 153, 0.8)',
    warning: 'rgba(251, 191, 36, 0.8)',
    critical: 'rgba(248, 113, 113, 0.8)',
  }[defectLevel];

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
              
              const isDefectZone = analysis && 
                Math.abs((x + 4) / 100 - analysis.location.x) < analysis.location.radius * 1.5 &&
                Math.abs((y + 4) / 100 - analysis.location.y) < analysis.location.radius * 1.5;
              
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
                    isDefectZone 
                      ? 'fill-status-critical/40 stroke-status-critical/60' 
                      : 'fill-primary/5 stroke-border/30'
                  )}
                  strokeWidth={0.3}
                />
              );
            })
          )}
        </svg>

        {/* Defect highlight overlay */}
        {analysis && (
          <div
            className="absolute rounded-full animate-pulse"
            style={{
              left: `${analysis.location.x * 100}%`,
              top: `${analysis.location.y * 100}%`,
              width: `${analysis.location.radius * 200}%`,
              height: `${analysis.location.radius * 200}%`,
              transform: 'translate(-50%, -50%)',
              background: `radial-gradient(circle, ${defectColor} 0%, transparent 70%)`,
              boxShadow: `0 0 30px ${defectColor}`,
            }}
          />
        )}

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
