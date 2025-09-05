import { useParams, Link } from "wouter";
import { ArrowLeft, Share, Download, ExternalLink, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { LadderChain } from "@/components/LadderChain";
import { ClaimCard } from "@/components/ClaimCard";
import { EmptyState } from "@/components/EmptyState";
import { createSlug, formatDate } from "@/lib/format";
import { calculateLadderTimeSpan } from "@/lib/stats";
import { useClaims } from "@/hooks/useClaims";
import { useState } from "react";
import seedData from "@/data/seed.json";
import type { Ladder } from "@/lib/types";
import { SEO } from "@/components/SEO";

export default function LadderDetail() {
  const { slug } = useParams();
  const [selectedSourceClaimId, setSelectedSourceClaimId] = useState<string | null>(null);
  
  const ladders = seedData.ladders.map(ladder => ({...ladder, createdAt: null})) as Ladder[];
  const ladder = ladders.find(l => createSlug(l.title) === slug);
  
  const { claims } = useClaims();
  
  if (!ladder) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <EmptyState
          title="Case study not found"
          description="The case study you're looking for doesn't exist or may have been removed."
          action={{
            label: "Browse Case Studies",
            onClick: () => window.location.href = "/case-studies"
          }}
        />
      </div>
    );
  }

  // Get related claims
  const relatedClaims = claims.filter(claim => 
    ladder.relatedClaims && ladder.relatedClaims.includes(claim.id)
  );

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: ladder.title,
          text: ladder.description,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or share failed, fall back to clipboard
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      // TODO: Show toast notification
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
    }
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF export functionality
    console.log("Export PDF functionality would be implemented here");
  };

  const handleOpenSourceModal = (claimId: string) => {
    setSelectedSourceClaimId(claimId);
  };

  return (
    <>
      <SEO 
        title={ladder.title} 
        description={`Case study: ${ladder.description.slice(0, 120)}...`} 
      />
      <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto max-w-screen-2xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/case-studies">
              <Button variant="ghost" size="sm" data-testid="back-to-case-studies">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Case Studies
              </Button>
            </Link>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={handleShare} data-testid="share-ladder-button">
                <Share className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm" onClick={handleExportPDF} data-testid="export-pdf-button">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-screen-2xl px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Ladder Header */}
            <div>
              <h1 className="font-headline font-bold text-3xl md:text-4xl mb-4" data-testid="ladder-detail-title">
                {ladder.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed" data-testid="ladder-detail-description">
                {ladder.description}
              </p>
            </div>

            {/* Ladder Chain Visualization */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Chain of Events</span>
                  <Badge variant="secondary">
                    {ladder.steps.length} steps
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LadderChain ladder={ladder} orientation="vertical" />
              </CardContent>
            </Card>

            {/* Detailed Steps */}
            <section>
              <h2 className="font-headline font-semibold text-2xl mb-6">Detailed Analysis</h2>
              <div className="space-y-6">
                {ladder.steps.map((step, index) => (
                  <Card key={step.id} data-testid={`ladder-step-detail-${index}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </div>
                          <div>
                            <CardTitle className="text-lg">{step.title}</CardTitle>
                            <div className="flex items-center gap-3 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {step.type.charAt(0).toUpperCase() + step.type.slice(1)}
                              </Badge>
                              <span className="text-sm text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {formatDate(step.dateISO)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {step.summary}
                      </p>
                      
                      {step.sources.length > 0 && (
                        <div>
                          <h4 className="font-medium text-sm mb-2">Supporting Sources</h4>
                          <div className="flex flex-wrap gap-2">
                            {step.sources.map((source, sourceIndex) => (
                              <Button
                                key={sourceIndex}
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                data-testid={`step-source-${index}-${sourceIndex}`}
                              >
                                <ExternalLink className="w-3 h-3 mr-1" />
                                Source {sourceIndex + 1}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Related Claims */}
            {relatedClaims.length > 0 && (
              <section>
                <h2 className="font-headline font-semibold text-2xl mb-6">Related Claims</h2>
                <div className="space-y-6">
                  {relatedClaims.map((claim) => (
                    <ClaimCard
                      key={claim.id}
                      claim={claim}
                      onOpenSourceModal={handleOpenSourceModal}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Ladder Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Case Study Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Steps</span>
                  <span className="font-medium">{ladder.steps.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Related Claims</span>
                  <span className="font-medium">{ladder.relatedClaims?.length || 0}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Time Span</span>
                  <span className="font-medium">
                    {calculateLadderTimeSpan(ladder).displayText}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Step Types */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Step Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                {['claim', 'action', 'outcome'].map((type) => {
                  const count = ladder.steps.filter(step => step.type === type).length;
                  return count > 0 ? (
                    <div key={type} className="flex justify-between items-center py-2">
                      <span className="text-sm capitalize">{type}s</span>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  ) : null;
                })}
              </CardContent>
            </Card>

            {/* Navigation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" size="sm" className="w-full" data-testid="view-timeline-button">
                  View on Timeline
                </Button>
                <Button variant="outline" size="sm" className="w-full" data-testid="similar-cases-button">
                  Find Similar Cases
                </Button>
                <Separator />
                <div className="text-xs text-muted-foreground">
                  <p className="mb-1">Methodology</p>
                  <Link href="/about">
                    <Button variant="ghost" size="sm" className="text-xs p-0 h-auto">
                      Learn about our verification process →
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Feedback */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Feedback</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p className="mb-3">
                  Notice an error or have additional evidence for this case study?
                </p>
                <Button variant="outline" size="sm" className="w-full" data-testid="report-issue-button">
                  Report an Issue
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
