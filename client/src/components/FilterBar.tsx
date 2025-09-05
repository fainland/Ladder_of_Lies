import { useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import type { FilterBarProps } from "@/lib/types";

export function FilterBar({ filters, onFiltersChange, availableTopics, availablePeople }: FilterBarProps) {
  const isMobile = useIsMobile();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const handleSearchChange = (value: string) => {
    onFiltersChange({ ...filters, search: value });
  };

  const handleTopicToggle = (topic: string) => {
    const newTopics = filters.topics.includes(topic)
      ? filters.topics.filter(t => t !== topic)
      : [...filters.topics, topic];
    onFiltersChange({ ...filters, topics: newTopics });
  };

  const handlePersonChange = (person: string) => {
    onFiltersChange({ ...filters, person: person === "all" ? "" : person });
  };

  const handleTimeRangeChange = (timeRange: string) => {
    onFiltersChange({ ...filters, timeRange });
  };

  const handleSortChange = (sortBy: string) => {
    onFiltersChange({ ...filters, sortBy });
  };

  const clearFilters = () => {
    onFiltersChange({
      search: "",
      topics: [],
      person: "",
      timeRange: "all",
      sortBy: "newest",
    });
  };

  const hasActiveFilters = filters.search || filters.topics.length > 0 || filters.person || filters.timeRange !== "all";

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search - Mobile only in filters */}
      {isMobile && (
        <div>
          <label htmlFor="mobile-search" className="block text-sm font-medium mb-2">
            Search
          </label>
          <div className="relative">
            <Input
              id="mobile-search"
              type="search"
              placeholder="Search claims..."
              value={filters.search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10"
              data-testid="mobile-filter-search"
              aria-describedby="mobile-search-help"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
          </div>
          <div id="mobile-search-help" className="sr-only">
            Type to search through claims by text, person, or topic
          </div>
        </div>
      )}

      {/* Topics */}
      <div>
        <div className="block text-sm font-medium mb-2" id="topics-label">
          Topics
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby="topics-label" aria-describedby="topics-help">
          {availableTopics.map((topic) => (
            <Button
              key={topic}
              variant={filters.topics.includes(topic) ? "default" : "outline"}
              size="sm"
              onClick={() => handleTopicToggle(topic)}
              className="text-xs"
              data-testid={`filter-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`}
              aria-pressed={filters.topics.includes(topic)}
              role="button"
            >
              {topic}
            </Button>
          ))}
        </div>
        <div id="topics-help" className="sr-only">
          Select one or more topics to filter claims. Selected topics will be highlighted.
        </div>
      </div>

      {/* Person */}
      <div>
        <label htmlFor="person-select" className="block text-sm font-medium mb-2">
          Person
        </label>
        <Select value={filters.person || "all"} onValueChange={handlePersonChange}>
          <SelectTrigger id="person-select" data-testid="filter-person-select" aria-describedby="person-help">
            <SelectValue placeholder="All Figures" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Figures</SelectItem>
            {availablePeople.map((person) => (
              <SelectItem key={person} value={person} data-testid={`filter-person-${person.toLowerCase().replace(/\s+/g, '-')}`}>
                {person}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div id="person-help" className="sr-only">
          Filter claims by the person who made them
        </div>
      </div>

      {/* Time Range */}
      <div>
        <label htmlFor="timerange-select" className="block text-sm font-medium mb-2">
          Time Range
        </label>
        <Select value={filters.timeRange} onValueChange={handleTimeRangeChange}>
          <SelectTrigger id="timerange-select" data-testid="filter-timerange-select" aria-describedby="timerange-help">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Time</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="6m">Last 6 months</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
            <SelectItem value="2020-2024">2020-2024</SelectItem>
          </SelectContent>
        </Select>
        <div id="timerange-help" className="sr-only">
          Filter claims by when they were made
        </div>
      </div>

      {/* Sort */}
      <div>
        <label htmlFor="sort-select" className="block text-sm font-medium mb-2">
          Sort By
        </label>
        <Select value={filters.sortBy} onValueChange={handleSortChange}>
          <SelectTrigger id="sort-select" data-testid="filter-sort-select" aria-describedby="sort-help">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="impact">Impact Level</SelectItem>
          </SelectContent>
        </Select>
        <div id="sort-help" className="sr-only">
          Choose how to order the claims in the timeline
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={clearFilters}
          className="w-full"
          data-testid="clear-filters-button"
          aria-describedby="clear-filters-help"
        >
          <X className="w-4 h-4 mr-2" aria-hidden="true" />
          Clear Filters
        </Button>
      )}
      {hasActiveFilters && (
        <div id="clear-filters-help" className="sr-only">
          Remove all active filters and show all claims
        </div>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <div className="mb-6">
        {/* Active filters display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Active filters">
            {filters.search && (
              <Badge variant="secondary" className="flex items-center gap-1" data-testid="active-filter-search">
                Search: {filters.search}
                <button
                  className="ml-1 hover:bg-muted/50 rounded-sm p-0.5"
                  onClick={() => handleSearchChange("")}
                  aria-label={`Remove search filter: ${filters.search}`}
                  type="button"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </Badge>
            )}
            {filters.topics.map((topic) => (
              <Badge key={topic} variant="secondary" className="flex items-center gap-1" data-testid={`active-filter-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`}>
                {topic}
                <button
                  className="ml-1 hover:bg-muted/50 rounded-sm p-0.5"
                  onClick={() => handleTopicToggle(topic)}
                  aria-label={`Remove topic filter: ${topic}`}
                  type="button"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </Badge>
            ))}
            {filters.person && (
              <Badge variant="secondary" className="flex items-center gap-1" data-testid="active-filter-person">
                {filters.person}
                <button
                  className="ml-1 hover:bg-muted/50 rounded-sm p-0.5"
                  onClick={() => handlePersonChange("all")}
                  aria-label={`Remove person filter: ${filters.person}`}
                  type="button"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </Badge>
            )}
          </div>
        )}

        {/* Mobile filter sheet */}
        <Sheet open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
          <SheetTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full" 
              data-testid="mobile-filters-trigger"
              aria-describedby="mobile-filters-help"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" aria-hidden="true" />
              Filters
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-2" aria-label={`${filters.topics.length + (filters.search ? 1 : 0) + (filters.person ? 1 : 0)} active filters`}>
                  {filters.topics.length + (filters.search ? 1 : 0) + (filters.person ? 1 : 0)}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <div id="mobile-filters-help" className="sr-only">
            Open filter panel to refine the claims shown in the timeline
          </div>
          <SheetContent side="bottom" className="h-[90vh]">
            <SheetHeader>
              <SheetTitle>Filter Claims</SheetTitle>
            </SheetHeader>
            <div className="mt-6 overflow-y-auto">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    );
  }

  // Desktop version - sidebar content
  return (
    <div className="bg-card border border-border rounded-2xl p-6" data-testid="desktop-filter-bar">
      <h3 className="font-headline font-semibold text-lg mb-4">Filters</h3>
      <FilterContent />
    </div>
  );
}
