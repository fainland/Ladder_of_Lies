import type { Claim, Figure, Ladder } from "@/lib/types";

// Core statistics calculations
export interface DatasetStats {
  totalClaims: number;
  totalFigures: number;
  totalLadders: number;
  claimsByTier: Record<string, number>;
  claimsByTopic: Record<string, number>;
  claimsByPerson: Record<string, number>;
  claimsByYear: Record<string, number>;
  recentClaimsCount: number;
}

export interface FigureStats {
  totalClaims: number;
  topicDistribution: Array<{ topic: string; count: number; percentage: number }>;
  claimsByYear: Record<number, number>;
  recentClaims: Claim[];
  tierBreakdown: Record<string, number>;
}

export interface TopicStats {
  totalCount: number;
  figures: string[];
  recentActivity: number;
  trending: boolean;
}

// Calculate comprehensive dataset statistics
export function calculateDatasetStats(
  claims: Claim[], 
  figures: Figure[], 
  ladders: Ladder[]
): DatasetStats {
  const totalClaims = claims.length;
  const totalFigures = figures.length;
  const totalLadders = ladders.length;

  // Claims by tier
  const claimsByTier = claims.reduce((acc, claim) => {
    acc[claim.tier] = (acc[claim.tier] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Claims by topic
  const claimsByTopic = claims.reduce((acc, claim) => {
    claim.topicTags.forEach(topic => {
      acc[topic] = (acc[topic] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  // Claims by person
  const claimsByPerson = claims.reduce((acc, claim) => {
    acc[claim.person] = (acc[claim.person] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Claims by year
  const claimsByYear = claims.reduce((acc, claim) => {
    const year = new Date(claim.dateISO).getFullYear().toString();
    acc[year] = (acc[year] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Recent claims (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentClaimsCount = claims.filter(claim => 
    new Date(claim.dateISO) >= thirtyDaysAgo
  ).length;

  return {
    totalClaims,
    totalFigures,
    totalLadders,
    claimsByTier,
    claimsByTopic,
    claimsByPerson,
    claimsByYear,
    recentClaimsCount,
  };
}

// Calculate statistics for a specific figure
export function calculateFigureStats(
  figureName: string, 
  allClaims: Claim[]
): FigureStats {
  const figureClaims = allClaims.filter(claim => claim.person === figureName);
  const totalClaims = figureClaims.length;

  // Topic distribution
  const topicCounts = figureClaims.reduce((acc, claim) => {
    claim.topicTags.forEach(topic => {
      acc[topic] = (acc[topic] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const topicDistribution = Object.entries(topicCounts)
    .map(([topic, count]) => ({
      topic,
      count,
      percentage: totalClaims > 0 ? Math.round((count / totalClaims) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Claims by year
  const claimsByYear = figureClaims.reduce((acc, claim) => {
    const year = new Date(claim.dateISO).getFullYear();
    acc[year] = (acc[year] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  // Recent claims (most recent 10)
  const recentClaims = figureClaims
    .sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime())
    .slice(0, 10);

  // Tier breakdown
  const tierBreakdown = figureClaims.reduce((acc, claim) => {
    acc[claim.tier] = (acc[claim.tier] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return {
    totalClaims,
    topicDistribution,
    claimsByYear,
    recentClaims,
    tierBreakdown,
  };
}

// Calculate topic-specific statistics
export function calculateTopicStats(
  topic: string, 
  claims: Claim[], 
  figures: Figure[]
): TopicStats {
  const topicClaims = claims.filter(claim => 
    claim.topicTags.includes(topic)
  );
  
  const totalCount = topicClaims.length;
  
  // Unique figures who made claims in this topic
  const figureNames = new Set(topicClaims.map(claim => claim.person));
  
  // Recent activity (last 90 days)
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
  const recentActivity = topicClaims.filter(claim => 
    new Date(claim.dateISO) >= ninetyDaysAgo
  ).length;

  // Trending if more than 20% of claims are recent
  const trending = totalCount > 0 && (recentActivity / totalCount) > 0.2;

  return {
    totalCount,
    figures: Array.from(figureNames).sort(),
    recentActivity,
    trending,
  };
}

// Get percentage of claims that are false vs misleading vs unfounded
export function getTierPercentages(claims: Claim[]): Record<string, number> {
  const total = claims.length;
  if (total === 0) return {};

  const tierCounts = claims.reduce((acc, claim) => {
    acc[claim.tier] = (acc[claim.tier] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(tierCounts).reduce((acc, [tier, count]) => {
    acc[tier] = Math.round((count / total) * 100);
    return acc;
  }, {} as Record<string, number>);
}

// Get top N topics by claim count
export function getTopTopics(claims: Claim[], limit: number = 5): Array<{ topic: string; count: number }> {
  const topicCounts = claims.reduce((acc, claim) => {
    claim.topicTags.forEach(topic => {
      acc[topic] = (acc[topic] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(topicCounts)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

// Get top N figures by claim count
export function getTopFigures(claims: Claim[], limit: number = 5): Array<{ person: string; count: number }> {
  const personCounts = claims.reduce((acc, claim) => {
    acc[claim.person] = (acc[claim.person] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return Object.entries(personCounts)
    .map(([person, count]) => ({ person, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

// Calculate time span for a ladder
export function calculateLadderTimeSpan(ladder: Ladder): { days: number; displayText: string } {
  if (!ladder.steps || ladder.steps.length === 0) {
    return { days: 0, displayText: 'No timeline data' };
  }

  if (ladder.steps.length === 1) {
    return { days: 1, displayText: '1 day' };
  }

  const sortedSteps = ladder.steps.sort((a, b) => 
    new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime()
  );

  const firstDate = new Date(sortedSteps[0].dateISO);
  const lastDate = new Date(sortedSteps[sortedSteps.length - 1].dateISO);
  
  const diffTime = Math.abs(lastDate.getTime() - firstDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let displayText: string;
  if (diffDays < 30) {
    displayText = `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
  } else if (diffDays < 365) {
    const months = Math.round(diffDays / 30);
    displayText = `${months} month${months !== 1 ? 's' : ''}`;
  } else {
    const years = Math.round(diffDays / 365);
    displayText = `${years} year${years !== 1 ? 's' : ''}`;
  }

  return { days: diffDays, displayText };
}

// Utility to check if dataset has data
export function hasData(claims: Claim[], figures: Figure[], ladders: Ladder[]): boolean {
  return claims.length > 0 || figures.length > 0 || ladders.length > 0;
}

// Format large numbers with appropriate suffixes
export function formatCount(count: number): string {
  if (count === 0) return '0';
  if (count < 1000) return count.toString();
  if (count < 1000000) return `${(count / 1000).toFixed(1)}k`;
  return `${(count / 1000000).toFixed(1)}M`;
}

// Get the last updated date from the dataset
export function getLastUpdated(claims: Claim[]): string {
  if (claims.length === 0) return 'No data available';

  const sortedClaims = claims.sort((a, b) => 
    new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime()
  );

  return new Date(sortedClaims[0].dateISO).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}