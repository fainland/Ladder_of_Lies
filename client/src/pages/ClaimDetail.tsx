import { useParams, Link } from "wouter";
import { ArrowLeft, Calendar, MapPin, ExternalLink, Share, Bookmark, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useClaimById } from "@/hooks/useClaims";
import { SourceModal } from "@/components/SourceModal";
import { EmptyState, LoadingState } from "@/components/EmptyState";
import { formatDate, getPersonInitials, getTierColor, getTierLabel } from "@/lib/format";
import { useState } from "react";

export default function ClaimDetail() {
  const { slug } = useParams();
  const [isSourceModalOpen, setIsSourceModalOpen] = useState(false);
  const claim = useClaimById(slug || "");

  if (!claim) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <EmptyState
          title="Claim not found"
          description="The claim you're looking for doesn't exist or may have been removed."
          action={{
            label: "Return to Timeline",
            onClick: () => window.location.href = "/"
          }}
        />
      </div>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Claim by ${claim.person}`,
          text: claim.claimText,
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

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto max-w-screen-2xl px-4 py-4">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="back-to-timeline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Timeline
            </Button>
          </Link>
        </div>
      </div>

      <div className="container mx-auto max-w-screen-2xl px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Main Claim Card */}
          <Card className="mb-8">
            <CardHeader>
              {/* Person & Metadata */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-lg font-medium">
                    {getPersonInitials(claim.person)}
                  </div>
                  <div>
                    <h2 className="font-medium text-lg" data-testid="claim-detail-person">
                      {claim.person}
                    </h2>
                    <p className="text-sm text-muted-foreground" data-testid="claim-detail-role">
                      {claim.roleAtTime}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1" data-testid="claim-detail-date">
                    <Calendar className="w-4 h-4" />
                    {formatDate(claim.dateISO)}
                  </div>
                  <div className="flex items-center gap-1" data-testid="claim-detail-location">
                    <MapPin className="w-4 h-4" />
                    {claim.location}
                  </div>
                </div>
              </div>

              {/* Topic Tags & Tier */}
              <div className="flex flex-wrap gap-2 mb-6">
                {claim.topicTags.map((tag) => (
                  <Badge key={tag} variant="secondary" data-testid={`claim-detail-topic-${tag.toLowerCase().replace(/\s+/g, '-')}`}>
                    {tag}
                  </Badge>
                ))}
                <Badge className={getTierColor(claim.tier)} data-testid="claim-detail-tier">
                  {getTierLabel(claim.tier)}
                </Badge>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="sm" onClick={handleShare} data-testid="share-claim-button">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm" data-testid="bookmark-claim-button">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Bookmark
                </Button>
                <Button variant="outline" size="sm" data-testid="flag-claim-button">
                  <Flag className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-8">
              {/* The Claim */}
              <section>
                <h3 className="font-headline font-semibold text-xl mb-4">The Claim</h3>
                <blockquote className="text-lg leading-relaxed pl-6 border-l-4 border-muted bg-muted/20 p-6 rounded-r-lg" data-testid="claim-detail-text">
                  "{claim.claimText}"
                </blockquote>
              </section>

              <Separator />

              {/* Fact Check */}
              <section>
                <h3 className="font-headline font-semibold text-xl mb-4">Fact Check</h3>
                <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-6">
                  <p className="text-muted-foreground leading-relaxed mb-4" data-testid="claim-detail-rebuttal">
                    {claim.rebuttalSummary}
                  </p>
                  
                  <div>
                    <h4 className="font-medium mb-3">Sources Used</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {claim.rebuttalSources.map((source, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-background border border-border rounded-lg"
                          data-testid={`claim-detail-source-${index}`}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{source.title}</p>
                            <p className="text-xs text-muted-foreground">{source.publisher}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setIsSourceModalOpen(true)}
                            className="ml-2 flex-shrink-0"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsSourceModalOpen(true)}
                      className="mt-4"
                      data-testid="view-all-sources-button"
                    >
                      View All Sources & Citations
                    </Button>
                  </div>
                </div>
              </section>

              <Separator />

              {/* Context & Impact */}
              <section>
                <h3 className="font-headline font-semibold text-xl mb-4">Why This Matters</h3>
                <p className="text-muted-foreground leading-relaxed" data-testid="claim-detail-context">
                  {claim.contextSummary}
                </p>
              </section>

              {/* Related Actions */}
              {claim.relatedActions && claim.relatedActions.length > 0 && (
                <>
                  <Separator />
                  <section>
                    <h3 className="font-headline font-semibold text-xl mb-4">Related Actions</h3>
                    <div className="space-y-4">
                      {claim.relatedActions && claim.relatedActions.map((action, index) => (
                        <Card key={index} data-testid={`claim-detail-action-${index}`}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <Calendar className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">
                                    {formatDate(action.dateISO)}
                                  </span>
                                </div>
                                <p className="font-medium mb-2">{action.action}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </CardContent>
          </Card>

          {/* Related Claims Section */}
          <section>
            <h3 className="font-headline font-semibold text-xl mb-6">More from {claim.person}</h3>
            <div className="text-center py-8 text-muted-foreground bg-muted/20 rounded-lg">
              <p>Related claims would appear here in a full implementation.</p>
              <Link href="/figures">
                <Button variant="outline" size="sm" className="mt-4" data-testid="view-all-claims-button">
                  View All Claims by {claim.person}
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </div>

      {/* Source Modal */}
      <SourceModal
        isOpen={isSourceModalOpen}
        onClose={() => setIsSourceModalOpen(false)}
        sources={claim.rebuttalSources}
        claimId={claim.id}
      />
    </div>
  );
}
