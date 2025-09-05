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
          <label className="block text-sm font-medium mb-2">Search</label>
          <div className="relative">
            <Input
              type="search"
              placeholder="Search claims..."
              value={filters.search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10"
              data-testid="mobile-filter-search"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      )}

      {/* Topics */}
      <div>
        <label className="block text-sm font-medium mb-2">Topics</label>
        <div className="flex flex-wrap gap-2">
          {availableTopics.map((topic) => (
            <Button
              key={topic}
              variant={filters.topics.includes(topic) ? "default" : "outline"}
              size="sm"
              onClick={() => handleTopicToggle(topic)}
              className="text-xs"
              data-testid={`filter-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {topic}
            </Button>
          ))}
        </div>
      </div>

      {/* Person */}
      <div>
        <label className="block text-sm font-medium mb-2">Person</label>
        <Select value={filters.person || "all"} onValueChange={handlePersonChange}>
          <SelectTrigger data-testid="filter-person-select">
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
      </div>

      {/* Time Range */}
      <div>
        <label className="block text-sm font-medium mb-2">Time Range</label>
        <Select value={filters.timeRange} onValueChange={handleTimeRangeChange}>
          <SelectTrigger data-testid="filter-timerange-select">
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
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium mb-2">Sort By</label>
        <Select value={filters.sortBy} onValueChange={handleSortChange}>
          <SelectTrigger data-testid="filter-sort-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="impact">Impact Level</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={clearFilters}
          className="w-full"
          data-testid="clear-filters-button"
        >
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <div className="mb-6">
        {/* Active filters display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-4">
            {filters.search && (
              <Badge variant="secondary" className="flex items-center gap-1" data-testid="active-filter-search">
                Search: {filters.search}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => handleSearchChange("")}
                />
              </Badge>
            )}
            {filters.topics.map((topic) => (
              <Badge key={topic} variant="secondary" className="flex items-center gap-1" data-testid={`active-filter-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`}>
                {topic}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => handleTopicToggle(topic)}
                />
              </Badge>
            ))}
            {filters.person && (
              <Badge variant="secondary" className="flex items-center gap-1" data-testid="active-filter-person">
                {filters.person}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => handlePersonChange("all")}
                />
              </Badge>
            )}
          </div>
        )}

        {/* Mobile filter sheet */}
        <Sheet open={isFiltersOpen} onOpenChange={setIsFiltersOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full" data-testid="mobile-filters-trigger">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-2">
                  {filters.topics.length + (filters.search ? 1 : 0) + (filters.person ? 1 : 0)}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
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
