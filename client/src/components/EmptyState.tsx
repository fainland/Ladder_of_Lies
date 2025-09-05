import { AlertCircle, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EmptyStateProps } from "@/lib/types";

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  const defaultIcon = <Search className="w-12 h-12 text-muted-foreground/50" />;

  return (
    <div className="text-center py-16" data-testid="empty-state">
      <div className="flex justify-center mb-4">
        {icon || defaultIcon}
      </div>
      <h3 className="text-lg font-medium text-foreground mb-2" data-testid="empty-state-title">
        {title}
      </h3>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto" data-testid="empty-state-description">
        {description}
      </p>
      {action && (
        <Button onClick={action.onClick} variant="outline" data-testid="empty-state-action">
          {action.label}
        </Button>
      )}
    </div>
  );
}

export function NoClaimsFound({ onClearFilters }: { onClearFilters: () => void }) {
  return (
    <EmptyState
      title="No claims match these filters"
      description="Try adjusting your search terms or clearing some filters to see more results."
      action={{
        label: "Clear Filters",
        onClick: onClearFilters,
      }}
      icon={<Filter className="w-12 h-12 text-muted-foreground/50" />}
    />
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyState
      title="Something went wrong"
      description="We encountered an error while loading the claims. Please try again."
      action={onRetry ? {
        label: "Try Again",
        onClick: onRetry,
      } : undefined}
      icon={<AlertCircle className="w-12 h-12 text-destructive/50" />}
    />
  );
}

export function LoadingState() {
  return (
    <div className="text-center py-16" data-testid="loading-state">
      <div className="flex justify-center mb-4">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-muted-foreground">Loading claims...</p>
    </div>
  );
}
