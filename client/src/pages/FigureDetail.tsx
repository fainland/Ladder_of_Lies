import { useParams, Link } from "wouter";
import { ArrowLeft, User, TrendingUp, BarChart3, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClaimCard } from "@/components/ClaimCard";
import { EmptyState, LoadingState } from "@/components/EmptyState";
import { getPersonInitials, createSlug, formatDate } from "@/lib/format";
import { calculateFigureStats, formatCount } from "@/lib/stats";
import { useClaims } from "@/hooks/useClaims";
import { useState } from "react";
import seedData from "@/data/seed.json";
import type { Figure } from "@/lib/types";
import { SEO } from "@/components/SEO";

export default function FigureDetail() {
  const { slug } = useParams();
  const [selectedSourceClaimId, setSelectedSourceClaimId] = useState<string | null>(null);
  
  const figures = seedData.figures.map(figure => ({...figure, createdAt: null})) as Figure[];
  const figure = figures.find(f => createSlug(f.name) === slug);
  
  const { claims, isLoading, error } = useClaims(
    figure ? { person: figure.name } : undefined
  );

  if (isLoading) return <LoadingState />;
  if (error) return <EmptyState title="Error loading data" description="Please try again later." />;

  if (!figure) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <EmptyState
          title="Figure not found"
          description="The public figure you're looking for doesn't exist or may have been removed."
          action={{
            label: "Browse All Figures",
            onClick: () => window.location.href = "/figures"
          }}
        />
      </div>
    );
  }

  // Calculate dynamic figure statistics
  const figureStats = calculateFigureStats(figure.name, claims);
  const topTopics = figureStats.topicDistribution.slice(0, 10);
  const totalClaims = figureStats.totalClaims;
  const claimsByYear = claims.reduce((acc, claim) => {
    const year = new Date(claim.dateISO).getFullYear();
    acc[year] = (acc[year] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  const recentClaims = claims
    .sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime())
    .slice(0, 10);

  const handleOpenSourceModal = (claimId: string) => {
    setSelectedSourceClaimId(claimId);
  };

  return (
    <>
      <SEO 
        title={figure.name} 
        description={`View ${figure.name}'s claim history and fact-check record. ${figure.role} - ${totalClaims} claims tracked with detailed rebuttals and sources.`} 
      />
      <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto max-w-screen-2xl px-4 py-4">
          <Link href="/figures">
            <Button variant="ghost" size="sm" data-testid="back-to-figures">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Figures
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto max-w-screen-2xl px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Figure Header */}
          <div className="flex flex-col lg:flex-row gap-8 mb-8">
            <div className="flex-1">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center text-2xl font-medium flex-shrink-0">
                  {getPersonInitials(figure.name)}
                </div>
                <div className="flex-1">
                  <h1 className="font-headline font-bold text-3xl md:text-4xl mb-2" data-testid="figure-detail-name">
                    {figure.name}
                  </h1>
                  <p className="text-lg text-muted-foreground mb-4" data-testid="figure-detail-role">
                    {figure.role}
                  </p>
                  <p className="text-muted-foreground leading-relaxed" data-testid="figure-detail-summary">
                    {figure.summary}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary" data-testid="figure-total-claims">
                      {totalClaims > 0 ? formatCount(totalClaims) : '0'}
                    </div>
                    <div className="text-sm text-muted-foreground">Claims Tracked</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary" data-testid="figure-topic-areas">
                      {figureStats.topicDistribution.length > 0 ? figureStats.topicDistribution.length : '0'}
                    </div>
                    <div className="text-sm text-muted-foreground">Topic Areas</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="claims" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="claims" data-testid="claims-tab">Recent Claims</TabsTrigger>
              <TabsTrigger value="topics" data-testid="topics-tab">Topics</TabsTrigger>
              <TabsTrigger value="trends" data-testid="trends-tab">Trends</TabsTrigger>
            </TabsList>

            {/* Recent Claims Tab */}
            <TabsContent value="claims" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline font-semibold text-2xl">Recent Claims</h2>
                  <p className="text-muted-foreground" data-testid="claims-count">
                    {claims.length} claim{claims.length !== 1 ? 's' : ''} tracked
                  </p>
                </div>
              </div>

              {claims.length === 0 ? (
                <EmptyState
                  title="No claims tracked"
                  description="No claims have been tracked for this figure yet."
                  icon={<User className="w-12 h-12 text-muted-foreground/50" />}
                />
              ) : (
                <div className="space-y-6">
                  {recentClaims.map((claim) => (
                    <ClaimCard
                      key={claim.id}
                      claim={claim}
                      onOpenSourceModal={handleOpenSourceModal}
                    />
                  ))}
                  
                  {recentClaims.length < claims.length && (
                    <div className="text-center">
                      <Button variant="outline" data-testid="load-more-claims">
                        Load More Claims
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </TabsContent>

            {/* Topics Tab */}
            <TabsContent value="topics" className="space-y-6">
              <div>
                <h2 className="font-headline font-semibold text-2xl mb-2">Topic Breakdown</h2>
                <p className="text-muted-foreground">
                  Distribution of claims across different topic areas.
                </p>
              </div>

              {topTopics.length === 0 ? (
                <EmptyState
                  title="No topic data available"
                  description="Topic analysis will appear here once claims are tracked."
                  icon={<BarChart3 className="w-12 h-12 text-muted-foreground/50" />}
                />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {topTopics.map((topicStat) => (
                    <Card key={topicStat.topic} data-testid={`figure-topic-${topicStat.topic.toLowerCase().replace(/\s+/g, '-')}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{topicStat.topic}</CardTitle>
                          <Badge variant="secondary">{topicStat.count}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Percentage of Claims</span>
                            <span>{topicStat.percentage}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary rounded-full h-2 transition-all"
                              style={{ width: `${topicStat.percentage}%` }}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Trends Tab */}
            <TabsContent value="trends" className="space-y-6">
              <div>
                <h2 className="font-headline font-semibold text-2xl mb-2">Claim Trends</h2>
                <p className="text-muted-foreground">
                  Timeline analysis of claim frequency and patterns.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Claims by Year
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {Object.keys(claimsByYear).length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Timeline analysis will appear here once claims are tracked.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {Object.entries(claimsByYear)
                        .sort(([a], [b]) => parseInt(b) - parseInt(a))
                        .map(([year, count]) => (
                          <div key={year} className="flex items-center justify-between">
                            <div className="font-medium">{year}</div>
                            <div className="flex items-center gap-3">
                              <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-primary rounded-full transition-all"
                                  style={{
                                    width: `${(count / Math.max(...Object.values(claimsByYear))) * 100}%`,
                                  }}
                                />
                              </div>
                              <span className="text-sm font-medium w-8 text-right">{count}</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {claims.length === 0 ? (
                    <div className="text-center py-4 text-muted-foreground">
                      <p>No recent activity to display.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recentClaims.slice(0, 5).map((claim) => (
                        <div
                          key={claim.id}
                          className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                          data-testid={`recent-activity-${claim.id}`}
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs">
                                {claim.topicTags[0]}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(claim.dateISO)}
                              </span>
                            </div>
                            <p className="text-sm line-clamp-2">
                              {claim.claimText.length > 100
                                ? `${claim.claimText.slice(0, 100)}...`
                                : claim.claimText}
                            </p>
                          </div>
                          <Link href={`/claim/${claim.id}`}>
                            <Button variant="ghost" size="sm" className="ml-3">
                              View
                            </Button>
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
    </>
  );
}
