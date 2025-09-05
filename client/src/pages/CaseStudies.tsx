import { ArrowRight, Calendar, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LadderChain } from "@/components/LadderChain";
import { formatDate } from "@/lib/format";
import seedData from "@/data/seed.json";
import type { Ladder } from "@/lib/types";
import { SEO } from "@/components/SEO";

export default function CaseStudies() {
  const ladders = seedData.ladders.map(ladder => ({...ladder, createdAt: null})) as Ladder[];
  const featuredLadder = ladders[0]; // First ladder as featured

  return (
    <>
      <SEO 
        title="Case Studies" 
        description="Explore thematic chains showing how false claims were used to justify subsequent actions and policy decisions. Each ladder traces the progression from misinformation to real-world consequences." 
      />
      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 py-16">
          <div className="max-w-4xl">
            <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight mb-4">
              Case Studies
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Explore thematic chains showing how false claims were used to justify subsequent actions and policy decisions. Each "ladder" traces the progression from initial misinformation to real-world consequences.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-destructive/20 rounded-full"></div>
                <span>Claims</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-warning/20 rounded-full"></div>
                <span>Actions</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-info/20 rounded-full"></div>
                <span>Outcomes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        {/* Featured Ladder */}
        {featuredLadder && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-headline font-semibold text-2xl mb-2">Featured Case Study</h2>
                <p className="text-muted-foreground">
                  A detailed examination of how claims escalated into policy actions.
                </p>
              </div>
              <Badge variant="secondary" className="hidden sm:flex">
                Featured
              </Badge>
            </div>

            <Card className="bg-gradient-to-br from-card to-muted/20 border-2">
              <CardContent className="p-8">
                <LadderChain ladder={featuredLadder} />
              </CardContent>
            </Card>
          </section>
        )}

        {/* All Ladders Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-headline font-semibold text-2xl mb-2">All Case Studies</h2>
              <p className="text-muted-foreground">
                Browse all documented ladder chains in our database.
              </p>
            </div>
            <div className="text-sm text-muted-foreground">
              {ladders.length} case stud{ladders.length !== 1 ? 'ies' : 'y'} available
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ladders.map((ladder) => (
              <Card
                key={ladder.id}
                className="hover:shadow-lg transition-shadow cursor-pointer group"
                data-testid={`case-study-card-${ladder.id}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 group-hover:text-primary transition-colors">
                        {ladder.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {ladder.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors ml-4 flex-shrink-0" />
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Ladder Preview */}
                  <div className="space-y-3 mb-6">
                    {ladder.steps.slice(0, 3).map((step, index) => (
                      <div
                        key={step.id}
                        className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg"
                        data-testid={`case-study-step-${ladder.id}-${index}`}
                      >
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {step.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge
                              variant="outline"
                              className="text-xs"
                            >
                              {step.type.charAt(0).toUpperCase() + step.type.slice(1)}
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(step.dateISO)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                    {ladder.steps.length > 3 && (
                      <div className="text-center">
                        <Badge variant="outline" className="text-xs">
                          +{ladder.steps.length - 3} more steps
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{ladder.steps.length} steps</span>
                      <span>{ladder.relatedClaims?.length || 0} related claims</span>
                    </div>
                    <Link href={`/ladder/${ladder.id}`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs"
                        data-testid={`view-case-study-${ladder.id}`}
                      >
                        <ExternalLink className="w-3 h-3 mr-1" />
                        View Full Case
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 pt-16 border-t border-border">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="font-headline font-semibold text-xl mb-4">
              Help Us Build More Case Studies
            </h3>
            <p className="text-muted-foreground mb-6">
              Know of connections between claims and policy actions that we haven't documented? 
              Submit a tip to help us track these important patterns.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/submit">
                <Button data-testid="submit-tip-button">
                  Submit a Tip
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" data-testid="methodology-button">
                  Our Methodology
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}
