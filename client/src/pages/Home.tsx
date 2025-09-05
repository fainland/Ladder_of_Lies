import { useState, useEffect, useRef } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useIsMobile } from "@/hooks/use-mobile";
import { useClaims } from "@/hooks/useClaims";
import { ClaimCard } from "@/components/ClaimCard";
import { FilterBar } from "@/components/FilterBar";
import { SourceModal } from "@/components/SourceModal";
import { NoClaimsFound, LoadingState, ErrorState } from "@/components/EmptyState";
import { formatYear } from "@/lib/format";
import { calculateDatasetStats, hasData, formatCount } from "@/lib/stats";
import type { FilterState } from "@/lib/types";
import seedData from "@/data/seed.json";
import { SEO } from "@/components/SEO";

export default function Home() {
  const isMobile = useIsMobile();
  const [location] = useLocation();
  const [selectedSourceClaimId, setSelectedSourceClaimId] = useState<string | null>(null);
  const parentRef = useRef<HTMLDivElement>(null);
  
  // Initialize filters
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    topics: [],
    person: "",
    timeRange: "all",
    sortBy: "newest",
  });

  // Update filters from URL parameters and sync back to URL
  useEffect(() => {
    const handleLocationChange = () => {
      const params = new URLSearchParams(window.location.search);
      const searchParam = params.get('search') || '';
      const topicsParam = params.get('topics')?.split(',').filter(Boolean) || [];
      const personParam = params.get('person') || '';
      const timeRangeParam = params.get('timeRange') || 'all';
      const sortByParam = params.get('sortBy') || 'newest';
      
      setFilters(prev => {
        const newFilters = {
          search: searchParam,
          topics: topicsParam,
          person: personParam,
          timeRange: timeRangeParam,
          sortBy: sortByParam,
        };
        
        // Only update if something actually changed
        if (JSON.stringify(prev) !== JSON.stringify(newFilters)) {
          return newFilters;
        }
        return prev;
      });
    };

    const handleCustomUrlChange = (event: CustomEvent) => {
      handleLocationChange();
    };

    // Run immediately on mount and location changes
    handleLocationChange();
    
    // Listen to multiple URL change events
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('urlChanged', handleCustomUrlChange as EventListener);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('urlChanged', handleCustomUrlChange as EventListener);
    };
  }, [location]);

  // Sync filter changes back to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.topics.length > 0) params.set('topics', filters.topics.join(','));
    if (filters.person) params.set('person', filters.person);
    if (filters.timeRange !== 'all') params.set('timeRange', filters.timeRange);
    if (filters.sortBy !== 'newest') params.set('sortBy', filters.sortBy);
    
    const newUrl = `/${params.toString() ? '?' + params.toString() : ''}`;
    if (window.location.pathname + window.location.search !== newUrl) {
      window.history.replaceState({}, '', newUrl);
    }
  }, [filters]);

  // Convert FilterState to ClaimFilters format
  const claimFilters = {
    search: filters.search || undefined,
    topics: filters.topics.length > 0 ? filters.topics : undefined,
    person: filters.person || undefined,
  };

  const {
    claims,
    claimsByYear,
    allClaims,
    isLoading,
    error,
    availableTopics,
    availablePeople,
    totalCount,
    totalAllClaims,
  } = useClaims(claimFilters);

  // Calculate dynamic statistics
  const datasetStats = calculateDatasetStats(allClaims, seedData.figures as any[], seedData.ladders as any[]);

  const handleOpenSourceModal = (claimId: string) => {
    setSelectedSourceClaimId(claimId);
  };

  const handleCloseSourceModal = () => {
    setSelectedSourceClaimId(null);
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      topics: [],
      person: "",
      timeRange: "all",
      sortBy: "newest",
    });
  };

  const selectedClaim = selectedSourceClaimId 
    ? claims.find(c => c.id === selectedSourceClaimId)
    : null;

  const hasActiveFilters = filters.search || filters.topics.length > 0 || filters.person || filters.timeRange !== "all";

  // Flatten claims for virtualization while preserving year information
  const flattenedClaims = Object.entries(claimsByYear)
    .sort(([a], [b]) => parseInt(b) - parseInt(a))
    .flatMap(([year, yearClaims]) => [
      { type: 'year' as const, year, id: `year-${year}` },
      ...yearClaims.map(claim => ({ type: 'claim' as const, claim, id: claim.id }))
    ]);

  // Set up virtualizer
  const rowVirtualizer = useVirtualizer({
    count: flattenedClaims.length,
    getScrollElement: () => parentRef.current,
    estimateSize: (index) => {
      const item = flattenedClaims[index];
      return item?.type === 'year' ? 120 : 280; // Year markers are smaller than claim cards
    },
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState onRetry={() => window.location.reload()} />;

  return (
    <>
      <SEO title="Home" description="Track false claims and the policy ladders they enabled. A comprehensive database of verifiably false public claims by high-authority figures." />
      <div className="min-h-screen bg-background">
      {/* Demo Content Disclosure */}
      <div role="note" className="bg-muted/30 border-b border-border">
        <div className="container mx-auto max-w-screen-2xl px-4 py-3">
          <div className="text-sm text-muted-foreground">
            This is demonstration copy. All counts and metrics are computed from dataset entries; nothing is hard-coded.
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-background to-muted">
        <div className="container mx-auto max-w-screen-2xl px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="font-headline font-bold text-4xl md:text-6xl tracking-tight mb-6 text-balance">
              Climb the record.<br />
              <span className="text-primary">See the pattern.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A comprehensive database tracking verifiably false or misleading public claims by high-authority figures and the policy actions they enabled.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="px-6 py-3" data-testid="browse-ladders-button">
                Browse Ladders
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="px-6 py-3" data-testid="how-we-verify-button">
                How We Verify
              </Button>
            </div>
          </div>
        </div>
        
        {/* Animated ladder pattern */}
        <div className="absolute right-0 top-0 w-32 h-full opacity-5 ladder-stripe"></div>
      </section>

      <div className="container mx-auto max-w-screen-2xl px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-80 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Filter Controls */}
              <FilterBar
                filters={filters}
                onFiltersChange={setFilters}
                availableTopics={availableTopics}
                availablePeople={availablePeople}
              />
              
              {/* Featured Ladder - Desktop Only */}
              {!isMobile && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Featured Ladder</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <h4 className="font-medium text-sm">Mail-In Voting Fraud → Election Contest</h4>
                    <p className="text-sm text-muted-foreground">
                      Explore how claims about mail-in voting fraud were used to justify contesting the 2020 election results.
                    </p>
                    <Button variant="ghost" size="sm" className="text-sm text-primary hover:underline p-0">
                      View Ladder →
                    </Button>
                  </CardContent>
                </Card>
              )}
              
              {/* Stats - Desktop Only */}
              {!isMobile && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Database Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary" data-testid="total-claims-stat">
                          {hasData(allClaims, seedData.figures as any[], seedData.ladders as any[]) ? formatCount(datasetStats.totalClaims) : '0'}
                        </div>
                        <div className="text-xs text-muted-foreground">Claims Tracked</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary" data-testid="total-ladders-stat">
                          {hasData(allClaims, seedData.figures as any[], seedData.ladders as any[]) ? formatCount(datasetStats.totalLadders) : '0'}
                        </div>
                        <div className="text-xs text-muted-foreground">Ladders Mapped</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </aside>

          {/* Main Timeline */}
          <main className="flex-1 min-w-0" id="main-content">
            {/* Timeline Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-headline font-semibold text-2xl">Claims Timeline</h2>
                <p className="text-muted-foreground mt-1" data-testid="claims-count">
                  {totalCount} claim{totalCount !== 1 ? 's' : ''} 
                  {hasActiveFilters ? ' match your filters' : ' in database'}
                </p>
              </div>
              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters} data-testid="clear-filters-header">
                  Clear Filters
                </Button>
              )}
            </div>

            {/* Claims Timeline */}
            {totalCount === 0 ? (
              <NoClaimsFound onClearFilters={clearFilters} />
            ) : (
              <div ref={parentRef} className="h-[70vh] overflow-auto">
                <div style={{ height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
                  {rowVirtualizer.getVirtualItems().map((virtualItem) => {
                    const item = flattenedClaims[virtualItem.index];
                    
                    if (item.type === 'year') {
                      return (
                        <div
                          key={item.id}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            transform: `translateY(${virtualItem.start}px)`,
                          }}
                        >
                          {/* Year Marker */}
                          <div className="sticky top-24 z-10 bg-background/80 backdrop-blur-sm border-b border-border mb-8">
                            <div className="py-3">
                              <h3 className="font-headline font-bold text-lg tracking-wide uppercase" data-testid={`year-marker-${item.year}`}>
                                {item.year}
                              </h3>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    
                    return (
                      <div
                        key={item.id}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          transform: `translateY(${virtualItem.start}px)`,
                        }}
                        className="pb-6"
                      >
                        <ClaimCard
                          claim={item.claim}
                          onOpenSourceModal={handleOpenSourceModal}
                        />
                      </div>
                    );
                  })}
                </div>
                
                {/* Load More placeholder - outside virtualized container */}
                <div className="text-center mt-12">
                  <Button variant="outline" className="px-6 py-3" data-testid="load-more-button">
                    Load More Claims
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Showing {totalCount} of {totalAllClaims} claims
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Source Modal */}
      <SourceModal
        isOpen={!!selectedSourceClaimId}
        onClose={handleCloseSourceModal}
        sources={selectedClaim?.rebuttalSources || []}
        claimId={selectedSourceClaimId || ""}
      />
    </div>
    </>
  );
}
