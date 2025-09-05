import { useState } from "react";
import { Link } from "wouter";
import { User, TrendingUp, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PersonSummary } from "@/components/PersonSummary";
import { EmptyState, LoadingState } from "@/components/EmptyState";
import { getPersonInitials } from "@/lib/format";
import { useClaims } from "@/hooks/useClaims";
import seedData from "@/data/seed.json";
import type { Figure } from "@/lib/types";
import { SEO } from "@/components/SEO";

export default function Figures() {
  const [searchQuery, setSearchQuery] = useState("");
  const figures = seedData.figures.map(figure => ({...figure, createdAt: null})) as Figure[];
  const { allClaims, isLoading } = useClaims();

  // Filter figures based on search
  const filteredFigures = figures.filter((figure) =>
    figure.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    figure.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get recent claims for each figure
  const getRecentClaimsForFigure = (figureName: string) => {
    return allClaims
      .filter((claim) => claim.person === figureName)
      .sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime())
      .slice(0, 3);
  };

  if (isLoading) return <LoadingState />;

  return (
    <>
      <SEO 
        title="Figures" 
        description="Browse public figures and their fact-checked claims. View detailed profiles, claim statistics, and verification records for politicians, officials, and other high-authority figures." 
      />
      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 py-16">
          <div className="max-w-4xl">
            <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight mb-4">
              Public Figures
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Profiles of high-authority individuals whose public statements we track and verify. 
              Each profile includes claim statistics, topical breakdowns, and links to related case studies.
            </p>
            
            {/* Search */}
            <div className="relative max-w-md">
              <Input
                type="search"
                placeholder="Search figures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="figures-search"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-headline font-semibold text-2xl mb-2">
              {searchQuery ? "Search Results" : "All Figures"}
            </h2>
            <p className="text-muted-foreground" data-testid="figures-count">
              {filteredFigures.length} figure{filteredFigures.length !== 1 ? 's' : ''} 
              {searchQuery ? ` matching "${searchQuery}"` : ' in database'}
            </p>
          </div>
          
          {/* Summary Stats */}
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">
                {allClaims.length}
              </div>
              <div>Total Claims</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-foreground">
                {figures.length}
              </div>
              <div>Tracked Figures</div>
            </div>
          </div>
        </div>

        {/* Figures Grid */}
        {filteredFigures.length === 0 ? (
          <EmptyState
            title={searchQuery ? "No figures found" : "No figures available"}
            description={
              searchQuery 
                ? `No figures match "${searchQuery}". Try adjusting your search terms.`
                : "No public figures are currently being tracked in our database."
            }
            action={searchQuery ? {
              label: "Clear Search",
              onClick: () => setSearchQuery("")
            } : undefined}
            icon={<User className="w-12 h-12 text-muted-foreground/50" />}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredFigures.map((figure) => (
              <div key={figure.id} data-testid={`figure-card-${figure.id}`}>
                <PersonSummary
                  figure={figure}
                  recentClaims={getRecentClaimsForFigure(figure.name)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Featured Section */}
        {!searchQuery && (
          <section className="mt-16 pt-16 border-t border-border">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h3 className="font-headline font-semibold text-2xl mb-4">
                  Understanding Our Approach
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  We focus on tracking claims made by individuals in positions of public authority 
                  whose statements can influence policy, public opinion, or democratic processes. 
                  Our methodology prioritizes factual accuracy and source verification.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Selection Criteria
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We track statements from elected officials, cabinet members, 
                      and other high-authority figures whose claims can influence public policy.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Verification Process
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Each claim is fact-checked using primary sources, official data, 
                      and established verification methodologies before inclusion.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <ArrowRight className="w-5 h-5 text-primary" />
                      Impact Tracking
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We document how false or misleading claims were used to justify 
                      subsequent actions or policy decisions.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center mt-8">
                <Link href="/about">
                  <Button variant="outline" data-testid="learn-more-methodology">
                    Learn More About Our Methodology
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
    </>
  );
}
