import { useState } from "react";
import { ExternalLink, AlertTriangle, Info, FileText, Link2, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { formatDate, getPersonInitials, getTierColor, getTierLabel, formatSourceDomain } from "@/lib/format";
import type { ClaimCardProps } from "@/lib/types";

export function ClaimCard({ claim, onOpenSourceModal, onAddToLadder }: ClaimCardProps) {
  const [isContextOpen, setIsContextOpen] = useState(false);

  const handleSourceClick = () => {
    onOpenSourceModal(claim.id);
  };

  const handleAddToLadder = () => {
    if (onAddToLadder) {
      onAddToLadder(claim.id);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Claim by ${claim.person}`,
          text: claim.claimText,
          url: window.location.href + `#${claim.id}`,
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
      await navigator.clipboard.writeText(window.location.href + `#${claim.id}`);
      // TODO: Show toast notification
    } catch (err) {
      console.error("Failed to copy to clipboard:", err);
    }
  };

  return (
    <article
      className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow animate-fade-in"
      id={claim.id}
      data-testid={`claim-card-${claim.id}`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-xs font-medium">
            {getPersonInitials(claim.person)}
          </div>
          <span className="font-medium text-sm" data-testid={`claim-person-${claim.id}`}>
            {claim.person}
          </span>
        </div>
        <span className="text-xs text-muted-foreground" data-testid={`claim-role-${claim.id}`}>
          {claim.roleAtTime}
        </span>
        <span className="text-xs text-muted-foreground" data-testid={`claim-date-${claim.id}`}>
          {formatDate(claim.dateISO)}
        </span>
        <div className="flex gap-1">
          {claim.topicTags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs"
              data-testid={`claim-topic-${claim.id}-${tag.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tag}
            </Badge>
          ))}
          <Badge
            className={`text-xs font-medium ${getTierColor(claim.tier)}`}
            data-testid={`claim-tier-${claim.id}`}
          >
            {getTierLabel(claim.tier)}
          </Badge>
        </div>
      </div>

      {/* Claim Text */}
      <blockquote
        className="text-lg leading-relaxed mb-6 pl-4 border-l-4 border-muted"
        data-testid={`claim-text-${claim.id}`}
      >
        "{claim.claimText}"
      </blockquote>

      {/* Rebuttal */}
      <div className="mb-6">
        <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          Fact Check
        </h4>
        <p className="text-sm text-muted-foreground mb-3" data-testid={`claim-rebuttal-${claim.id}`}>
          {claim.rebuttalSummary}
        </p>
        <div className="flex flex-wrap gap-2">
          {claim.rebuttalSources.slice(0, 3).map((source, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={handleSourceClick}
              className="inline-flex items-center gap-1 px-2 py-1 h-auto text-xs font-medium hover:bg-info/20 transition-colors"
              data-testid={`claim-source-${claim.id}-${index}`}
            >
              <ExternalLink className="w-3 h-3" />
              {formatSourceDomain(source.url)}
            </Button>
          ))}
          {claim.rebuttalSources.length > 3 && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleSourceClick}
              className="inline-flex items-center gap-1 px-2 py-1 h-auto text-xs font-medium"
              data-testid={`claim-more-sources-${claim.id}`}
            >
              +{claim.rebuttalSources.length - 3} more sources
            </Button>
          )}
        </div>
      </div>

      {/* Context (Collapsible) */}
      <Collapsible open={isContextOpen} onOpenChange={setIsContextOpen} className="mb-6">
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            className="w-full justify-start p-0 h-auto font-medium text-sm mb-2 flex items-center gap-2 hover:text-primary transition-colors"
            data-testid={`claim-context-toggle-${claim.id}`}
          >
            <Info className="w-4 h-4" />
            Why This Matters
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-2">
          <p className="text-sm text-muted-foreground pl-6" data-testid={`claim-context-${claim.id}`}>
            {claim.contextSummary}
          </p>
        </CollapsibleContent>
      </Collapsible>

      {/* Actions */}
      <div className="border-t border-border pt-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleAddToLadder}
              className="text-sm text-primary hover:underline font-medium p-0 h-auto"
              data-testid={`claim-add-ladder-${claim.id}`}
            >
              Add to Ladder
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors p-0 h-auto"
              data-testid={`claim-view-ladder-${claim.id}`}
            >
              View Ladder
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors p-0 h-auto inline-flex items-center gap-1"
              data-testid={`claim-share-${claim.id}`}
            >
              <Share className="w-3 h-3" />
              Share
            </Button>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard()}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors font-mono p-0 h-auto inline-flex items-center gap-1"
            data-testid={`claim-permalink-${claim.id}`}
          >
            <Link2 className="w-3 h-3" />
            Permalink
          </Button>
        </div>
      </div>
    </article>
  );
}
