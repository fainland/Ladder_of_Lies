import type { Claim, Figure, Ladder, Source, RelatedAction, LadderStep } from "@shared/schema";

export type { Claim, Figure, Ladder, Source, RelatedAction, LadderStep };

export interface FilterState {
  search: string;
  topics: string[];
  person: string;
  timeRange: string;
  sortBy: string;
}

export interface ClaimFilters {
  search?: string;
  topics?: string[];
  person?: string;
  dateFrom?: string;
  dateTo?: string;
  tier?: string[];
}

export interface PaginationState {
  page: number;
  limit: number;
  total: number;
}

export interface ClaimCardProps {
  claim: Claim;
  onOpenSourceModal: (claimId: string) => void;
  onAddToLadder?: (claimId: string) => void;
}

export interface SourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  sources: Source[];
  claimId: string;
}

export interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableTopics: string[];
  availablePeople: string[];
}

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: React.ReactNode;
}

export interface PersonSummaryProps {
  figure: Figure;
  recentClaims?: Claim[];
}

export interface LadderChainProps {
  ladder: Ladder;
  orientation?: "horizontal" | "vertical";
  compact?: boolean;
}

export interface ThemeContextType {
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
  resolvedTheme: "light" | "dark";
}
