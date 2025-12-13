import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Cpu, LayoutDashboard, Activity } from 'lucide-react';

export function Header() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Overview', icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-border/50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
            <Cpu className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="font-semibold text-foreground tracking-tight">WaferSense</h1>
            <p className="text-xs text-muted-foreground">Defect Detection System</p>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                location.pathname === path
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-status-pass/10 border border-status-pass/20">
            <Activity className="w-4 h-4 text-status-pass" />
            <span className="text-xs font-medium text-status-pass">System Online</span>
          </div>
        </div>
      </div>
    </header>
  );
}
