import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Claim, ClaimFilters } from "@/lib/types";
import seedData from "@/data/seed.json";

// For now, we'll use the seed data directly
// TODO: Replace with actual API calls when backend is implemented
function fetchClaims(): Promise<Claim[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(seedData.claims as Claim[]);
    }, 100);
  });
}

export function useClaims(filters?: ClaimFilters) {
  const [currentFilters, setCurrentFilters] = useState<ClaimFilters>(filters || {});

  const { data: allClaims = [], isLoading, error } = useQuery({
    queryKey: ["claims"],
    queryFn: fetchClaims,
  });

  // Filter claims based on current filters
  const filteredClaims = useMemo(() => {
    let result = [...allClaims];

    // Search filter
    if (currentFilters.search) {
      const searchLower = currentFilters.search.toLowerCase();
      result = result.filter(
        (claim) =>
          claim.claimText.toLowerCase().includes(searchLower) ||
          claim.person.toLowerCase().includes(searchLower) ||
          claim.rebuttalSummary.toLowerCase().includes(searchLower) ||
          claim.contextSummary.toLowerCase().includes(searchLower)
      );
    }

    // Topic filters
    if (currentFilters.topics && currentFilters.topics.length > 0) {
      result = result.filter((claim) =>
        claim.topicTags.some((tag) => currentFilters.topics!.includes(tag))
      );
    }

    // Person filter
    if (currentFilters.person) {
      result = result.filter((claim) => claim.person === currentFilters.person);
    }

    // Tier filter
    if (currentFilters.tier && currentFilters.tier.length > 0) {
      result = result.filter((claim) => currentFilters.tier!.includes(claim.tier));
    }

    // Date range filters
    if (currentFilters.dateFrom) {
      result = result.filter((claim) => claim.dateISO >= currentFilters.dateFrom!);
    }

    if (currentFilters.dateTo) {
      result = result.filter((claim) => claim.dateISO <= currentFilters.dateTo!);
    }

    // Sort claims by date (newest first by default)
    result.sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime());

    return result;
  }, [allClaims, currentFilters]);

  // Group claims by year for timeline display
  const claimsByYear = useMemo(() => {
    const groups: Record<string, Claim[]> = {};
    
    filteredClaims.forEach((claim) => {
      const year = new Date(claim.dateISO).getFullYear().toString();
      if (!groups[year]) {
        groups[year] = [];
      }
      groups[year].push(claim);
    });

    return groups;
  }, [filteredClaims]);

  // Get available filter options
  const availableTopics = useMemo(() => {
    const topics = new Set<string>();
    allClaims.forEach((claim) => {
      claim.topicTags.forEach((tag) => topics.add(tag));
    });
    return Array.from(topics).sort();
  }, [allClaims]);

  const availablePeople = useMemo(() => {
    const people = new Set<string>();
    allClaims.forEach((claim) => {
      people.add(claim.person);
    });
    return Array.from(people).sort();
  }, [allClaims]);

  const availableTiers = useMemo(() => {
    const tiers = new Set<string>();
    allClaims.forEach((claim) => {
      tiers.add(claim.tier);
    });
    return Array.from(tiers).sort();
  }, [allClaims]);

  return {
    claims: filteredClaims,
    claimsByYear,
    allClaims,
    isLoading,
    error,
    filters: currentFilters,
    setFilters: setCurrentFilters,
    availableTopics,
    availablePeople,
    availableTiers,
    totalCount: filteredClaims.length,
    totalAllClaims: allClaims.length,
  };
}

export function useClaimById(id: string) {
  const { data: allClaims = [] } = useQuery({
    queryKey: ["claims"],
    queryFn: fetchClaims,
  });

  return useMemo(() => {
    return allClaims.find((claim) => claim.id === id);
  }, [allClaims, id]);
}
