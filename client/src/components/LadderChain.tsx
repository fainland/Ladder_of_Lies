import { ArrowRight, ArrowDown, ExternalLink, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDateShort } from "@/lib/format";
import type { LadderChainProps } from "@/lib/types";

export function LadderChain({ ladder, orientation = "vertical", compact = false }: LadderChainProps) {
  const ArrowIcon = orientation === "horizontal" ? ArrowRight : ArrowDown;

  const getStepIcon = (type: string) => {
    switch (type) {
      case "claim":
        return "💬";
      case "action":
        return "⚡";
      case "outcome":
        return "🎯";
      default:
        return "📄";
    }
  };

  const getStepColor = (type: string) => {
    switch (type) {
      case "claim":
        return "bg-destructive/10 text-destructive";
      case "action":
        return "bg-warning/10 text-warning";
      case "outcome":
        return "bg-info/10 text-info";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  return (
    <div
      className={`w-full ${!compact ? "space-y-6" : "space-y-4"}`}
      data-testid={`ladder-chain-${ladder.id}`}
    >
      {/* Ladder Header */}
      {!compact && (
        <div className="mb-6">
          <h3 className="font-headline font-semibold text-xl mb-2" data-testid={`ladder-title-${ladder.id}`}>
            {ladder.title}
          </h3>
          <p className="text-muted-foreground" data-testid={`ladder-description-${ladder.id}`}>
            {ladder.description}
          </p>
        </div>
      )}

      {/* Chain Steps */}
      <div
        className={`
          ${orientation === "horizontal" 
            ? "flex items-center gap-4 overflow-x-auto pb-4" 
            : "flex flex-col"
          }
        `}
        data-testid={`ladder-steps-${ladder.id}`}
      >
        {ladder.steps.map((step, index) => (
          <div
            key={step.id}
            className={`
              flex items-center
              ${orientation === "horizontal" ? "flex-col" : ""}
            `}
          >
            {/* Step Card */}
            <Card
              className={`
                hover:shadow-md transition-shadow cursor-pointer
                ${orientation === "horizontal" 
                  ? "w-64 flex-shrink-0" 
                  : "w-full"
                }
                ${compact ? "p-3" : ""}
              `}
              data-testid={`ladder-step-${ladder.id}-${index}`}
            >
              <CardContent className={compact ? "p-4" : "p-6"}>
                {/* Step Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-lg">{getStepIcon(step.type)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        className={`text-xs ${getStepColor(step.type)}`}
                        data-testid={`ladder-step-type-${ladder.id}-${index}`}
                      >
                        {step.type.charAt(0).toUpperCase() + step.type.slice(1)}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDateShort(step.dateISO)}
                      </span>
                    </div>
                    <h4
                      className={`font-medium ${compact ? "text-sm" : "text-base"}`}
                      data-testid={`ladder-step-title-${ladder.id}-${index}`}
                    >
                      {step.title}
                    </h4>
                  </div>
                </div>

                {/* Step Summary */}
                <p
                  className={`text-muted-foreground mb-3 ${compact ? "text-xs" : "text-sm"}`}
                  data-testid={`ladder-step-summary-${ladder.id}-${index}`}
                >
                  {step.summary}
                </p>

                {/* Step Sources */}
                {step.sources.length > 0 && (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs text-primary hover:underline p-0 h-auto"
                      data-testid={`ladder-step-sources-${ladder.id}-${index}`}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      {step.sources.length} source{step.sources.length !== 1 ? 's' : ''}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Arrow (if not last step) */}
            {index < ladder.steps.length - 1 && (
              <div
                className={`
                  flex items-center justify-center text-muted-foreground
                  ${orientation === "horizontal" 
                    ? "mx-2 my-4" 
                    : "my-4 mx-auto"
                  }
                `}
                data-testid={`ladder-arrow-${ladder.id}-${index}`}
              >
                <ArrowIcon className="w-6 h-6" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Related Claims */}
      {!compact && ladder.relatedClaims && ladder.relatedClaims.length > 0 && (
        <div className="mt-8 pt-6 border-t border-border">
          <h4 className="font-medium text-sm mb-3">Related Claims</h4>
          <div className="flex flex-wrap gap-2">
            {ladder.relatedClaims.map((claimId, index) => (
              <Button
                key={claimId}
                variant="outline"
                size="sm"
                className="text-xs"
                data-testid={`ladder-related-claim-${ladder.id}-${index}`}
              >
                View Claim #{index + 1}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {!compact && (
        <div className="flex gap-3 pt-4">
          <Button
            variant="outline"
            size="sm"
            data-testid={`ladder-share-${ladder.id}`}
          >
            Share Ladder
          </Button>
          <Button
            variant="outline"
            size="sm"
            data-testid={`ladder-export-${ladder.id}`}
          >
            Export PDF
          </Button>
        </div>
      )}
    </div>
  );
}
