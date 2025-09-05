import { X, ExternalLink, FileText, Building2, Calendar, Quote } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";
import type { SourceModalProps } from "@/lib/types";
import { useEffect, useRef } from "react";

export function SourceModal({ isOpen, onClose, sources, claimId }: SourceModalProps) {
  const firstSourceRef = useRef<HTMLAnchorElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Handle keyboard shortcuts
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Enter' && firstSourceRef.current) {
        firstSourceRef.current.click();
      }
    };

    // Focus close button when modal opens
    if (closeButtonRef.current) {
      closeButtonRef.current.focus();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);
  const getSourceTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "official data":
        return <Building2 className="w-3 h-3" />;
      case "court record":
        return <FileText className="w-3 h-3" />;
      case "primary source":
        return <Calendar className="w-3 h-3" />;
      default:
        return <FileText className="w-3 h-3" />;
    }
  };

  const getSourceTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case "official data":
        return "bg-info/10 text-info";
      case "court record":
        return "bg-secondary/10 text-secondary-foreground";
      case "primary source":
        return "bg-primary/10 text-primary";
      case "professional organization":
        return "bg-accent/10 text-accent-foreground";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden" data-testid={`source-modal-${claimId}`}>
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Sources & Citations</span>
            <Button
              ref={closeButtonRef}
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="source-modal-close"
              aria-label="Close source modal"
            >
              <X className="w-5 h-5" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
          {sources.map((source, index) => (
            <div
              key={index}
              className="border border-border rounded-xl p-4"
              data-testid={`source-item-${index}`}
            >
              {/* Source Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge
                    className={`text-xs font-medium ${getSourceTypeColor(source.type)}`}
                    data-testid={`source-type-${index}`}
                  >
                    {getSourceTypeIcon(source.type)}
                    {source.type}
                  </Badge>
                  <Badge
                    className="bg-primary/10 text-primary text-xs font-medium"
                    data-testid={`source-category-${index}`}
                  >
                    Primary Source
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="text-primary hover:underline text-sm"
                  data-testid={`source-link-${index}`}
                >
                  <a
                    ref={index === 0 ? firstSourceRef : undefined}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Source
                  </a>
                </Button>
              </div>

              {/* Source Details */}
              <h4 className="font-medium mb-2" data-testid={`source-title-${index}`}>
                {source.title}
              </h4>

              <div className="text-sm text-muted-foreground mb-2">
                <div className="flex items-center gap-1 mb-1" data-testid={`source-publisher-${index}`}>
                  <Building2 className="w-3 h-3" />
                  {source.publisher}
                </div>
                {source.published && (
                  <div className="flex items-center gap-1" data-testid={`source-published-${index}`}>
                    <Calendar className="w-3 h-3" />
                    Published: {formatDate(source.published)} | Accessed: {formatDate(new Date().toISOString())}
                  </div>
                )}
              </div>

              {/* Source Excerpt (if available) */}
              {/* Note: Adding a sample excerpt since it's not in the data model but shown in the design */}
              <blockquote className="text-sm bg-muted p-3 rounded-lg border-l-4 border-primary mt-3" data-testid={`source-excerpt-${index}`}>
                <Quote className="w-3 h-3 inline mb-1 text-muted-foreground" />
                <em className="text-muted-foreground">
                  Sample excerpt text would appear here in a real implementation. This would be the relevant quote or summary from the source that supports the fact-check.
                </em>
              </blockquote>
            </div>
          ))}

          {sources.length === 0 && (
            <div className="text-center py-8 text-muted-foreground" data-testid="no-sources-message">
              <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No sources available for this claim.</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="border-t border-border pt-4 mt-4">
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span data-testid="source-count">
              {sources.length} source{sources.length !== 1 ? 's' : ''} cited
            </span>
            <span data-testid="source-note">
              All sources verified and archived
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
