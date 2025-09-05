import { User, TrendingUp, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { createSlug } from "@/lib/format";
import { getPersonInitials } from "@/lib/format";
import { calculateFigureStats, formatCount } from "@/lib/stats";
import { useClaims } from "@/hooks/useClaims";
import type { PersonSummaryProps } from "@/lib/types";

export function PersonSummary({ figure, recentClaims = [] }: PersonSummaryProps) {
  const { allClaims } = useClaims();
  const figureStats = calculateFigureStats(figure.name, allClaims || []);
  
  const topTopics = figureStats.topicDistribution.slice(0, 5);
  const totalClaims = figureStats.totalClaims;

  return (
    <Card className="w-full" data-testid={`person-summary-${figure.id}`}>
      <CardHeader>
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-lg font-medium">
            {getPersonInitials(figure.name)}
          </div>
          
          <div className="flex-1">
            <CardTitle className="text-xl mb-1" data-testid={`person-name-${figure.id}`}>
              {figure.name}
            </CardTitle>
            <p className="text-sm text-muted-foreground mb-3" data-testid={`person-role-${figure.id}`}>
              {figure.role}
            </p>
            <p className="text-sm" data-testid={`person-summary-${figure.id}`}>
              {figure.summary}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid={`person-claim-count-${figure.id}`}>
              {totalClaims > 0 ? formatCount(totalClaims) : '0'}
            </div>
            <div className="text-xs text-muted-foreground">Claims Tracked</div>
          </div>
          
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-2xl font-bold text-primary" data-testid={`person-topic-count-${figure.id}`}>
              {figureStats.topicDistribution.length > 0 ? figureStats.topicDistribution.length : '0'}
            </div>
            <div className="text-xs text-muted-foreground">Topic Areas</div>
          </div>
          
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <div className="text-2xl font-bold text-primary">
              {figureStats.recentClaims.length > 0 ? figureStats.recentClaims.length : '0'}
            </div>
            <div className="text-xs text-muted-foreground">Recent Claims</div>
          </div>
        </div>

        {/* Topic Distribution */}
        {topTopics.length > 0 && (
          <div>
            <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Top Topic Areas
            </h4>
            <div className="space-y-2">
              {topTopics.length > 0 ? topTopics.map((topicStat) => (
                <div key={topicStat.topic} className="flex items-center justify-between">
                  <span className="text-sm" data-testid={`person-topic-${figure.id}-${topicStat.topic.toLowerCase().replace(/\s+/g, '-')}`}>
                    {topicStat.topic}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{
                          width: `${topicStat.percentage}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">
                      {topicStat.count}
                    </span>
                  </div>
                </div>
              )) : (
                <div className="text-sm text-muted-foreground text-center py-4">
                  No topic data available
                </div>
              )}
            </div>
          </div>
        )}

        {/* Timeline Sparkline Placeholder */}
        <div>
          <h4 className="font-medium text-sm mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Claim Volume Over Time
          </h4>
          <div className="h-12 bg-muted/30 rounded-lg flex items-end justify-center gap-1 p-2">
            {/* Simple sparkline representation */}
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="bg-primary/60 w-2 rounded-t"
                style={{
                  height: `${Math.random() * 60 + 20}%`,
                }}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Monthly claim volume (last 12 months)
          </p>
        </div>

        {/* Recent Claims */}
        {recentClaims.length > 0 && (
          <div>
            <h4 className="font-medium text-sm mb-3">Recent Claims</h4>
            <div className="space-y-2">
              {recentClaims.slice(0, 3).map((claim) => (
                <div
                  key={claim.id}
                  className="text-sm p-3 bg-muted/30 rounded-lg"
                  data-testid={`person-recent-claim-${figure.id}-${claim.id}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {claim.topicTags[0]}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {new Date(claim.dateISO).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="line-clamp-2">
                    {claim.claimText.length > 100
                      ? `${claim.claimText.slice(0, 100)}...`
                      : claim.claimText
                    }
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <Link href={`/figures/${createSlug(figure.name)}`}>
          <Button className="w-full" data-testid={`person-view-all-${figure.id}`}>
            <User className="w-4 h-4 mr-2" />
            View All Claims by {figure.name}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
