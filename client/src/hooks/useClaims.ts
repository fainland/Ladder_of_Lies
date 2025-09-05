import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Claim, ClaimFilters } from "@/lib/types";
import seedData from "@/data/seed.json";

// For now, we'll use the seed data directly
// TODO: Replace with actual API calls when backend is implemented
function fetchClaims(): Promise<Claim[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Add default values for required fields that might be null
      const claimsWithDefaults = seedData.claims.map(claim => ({
        ...claim,
        createdAt: claim.createdAt || new Date().toISOString(),
        relatedActions: claim.relatedActions || [],
        media: claim.media || []
      }));
      resolve(claimsWithDefaults as Claim[]);
    }, 100);
  });
}

export function useClaims(filters?: ClaimFilters) {
  const { data: allClaims = [], isLoading, error } = useQuery({
    queryKey: ["claims"],
    queryFn: fetchClaims,
  });

  // Filter claims based on passed filters parameter
  const filteredClaims = useMemo(() => {
    let result = [...allClaims];

    // Search filter
    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (claim) =>
          claim.claimText.toLowerCase().includes(searchLower) ||
          claim.person.toLowerCase().includes(searchLower) ||
          claim.rebuttalSummary.toLowerCase().includes(searchLower) ||
          claim.contextSummary.toLowerCase().includes(searchLower)
      );
    }

    // Topic filters
    if (filters?.topics && filters.topics.length > 0) {
      result = result.filter((claim) =>
        claim.topicTags.some((tag) => filters.topics!.includes(tag))
      );
    }

    // Person filter
    if (filters?.person) {
      result = result.filter((claim) => claim.person === filters.person);
    }

    // Tier filter
    if (filters?.tier && filters.tier.length > 0) {
      result = result.filter((claim) => filters.tier!.includes(claim.tier));
    }

    // Date range filters
    if (filters?.dateFrom) {
      result = result.filter((claim) => claim.dateISO >= filters.dateFrom!);
    }

    if (filters?.dateTo) {
      result = result.filter((claim) => claim.dateISO <= filters.dateTo!);
    }

    // Sort claims by date (newest first by default)
    result.sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime());

    return result;
  }, [allClaims, filters]);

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
