import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { WaferCard } from '@/components/WaferCard';
import { StatsOverview } from '@/components/StatsOverview';
import { mockWafers } from '@/data/mockWafers';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { DefectLevel } from '@/types/wafer';
import { cn } from '@/lib/utils';
import { Search, Filter, RefreshCw } from 'lucide-react';

const filterOptions: { value: DefectLevel | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'none', label: 'Good' },
  { value: 'low', label: 'Low Risk' },
  { value: 'high', label: 'High Risk' },
];

const Index = () => {
  const [filter, setFilter] = useState<DefectLevel | 'all'>('all');
  const [search, setSearch] = useState('');

  const filteredWafers = useMemo(() => {
    return mockWafers.filter((wafer) => {
      const matchesFilter = filter === 'all' || wafer.defectLevel === filter;
      const matchesSearch = search === '' || 
        wafer.waferId.toLowerCase().includes(search.toLowerCase()) ||
        wafer.lotId.toLowerCase().includes(search.toLowerCase()) ||
        wafer.analysis.info.label.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold tracking-tight">Wafer Inspection Overview</h2>
          <p className="text-muted-foreground mt-1">
            Real-time monitoring of wafer defect detection and yield analysis
          </p>
        </div>

        {/* Stats */}
        <StatsOverview wafers={mockWafers} className="mb-8" />

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search wafer, lot, or defect type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-secondary/50 border-border/50"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <div className="flex gap-1">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
                    filter === option.value
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <button className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm">Refresh</span>
          </button>
        </div>

        {/* Results count */}
        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary" className="font-mono">
            {filteredWafers.length} wafers
          </Badge>
          {filter !== 'all' && (
            <Badge variant={filter}>
              {filterOptions.find(o => o.value === filter)?.label}
            </Badge>
          )}
        </div>

        {/* Wafer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredWafers.map((wafer, index) => (
            <div
              key={wafer.id}
              className="slide-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <WaferCard wafer={wafer} />
            </div>
          ))}
        </div>

        {filteredWafers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No wafers found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
