import { useState } from "react";
import { Search, BookOpen, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/EmptyState";
import { SEO } from "@/components/SEO";

interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
  sources?: string[];
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Ballot Harvesting",
    category: "Elections",
    definition: "The practice of collecting absentee or mail-in ballots from voters by third parties, which is legal in some states under specific regulations but prohibited in others. Often mischaracterized in political discourse as inherently fraudulent.",
    relatedTerms: ["Mail-in Voting", "Absentee Ballot"],
    sources: ["National Conference of State Legislatures"]
  },
  {
    term: "Section 3 of the 14th Amendment",
    category: "Constitutional Law",
    definition: "The 'Insurrection Clause' that prohibits individuals who have engaged in insurrection or rebellion against the United States from holding federal or state office, unless Congress removes the disability by a two-thirds vote.",
    relatedTerms: ["Insurrection", "Constitutional Disability"],
    sources: ["U.S. Constitution", "Congressional Research Service"]
  },
  {
    term: "National Guard Deployment",
    category: "Government Operations",
    definition: "The activation of National Guard units by state governors for domestic purposes or by federal authorities for federal missions. Distinguished from active military deployment by different legal authorities and command structures.",
    relatedTerms: ["Posse Comitatus Act", "State of Emergency"],
    sources: ["Department of Defense", "National Guard Bureau"]
  },
  {
    term: "Mail-in Voting",
    category: "Elections", 
    definition: "A voting process where ballots are distributed and returned by mail, used by all states in some form. Security measures include signature verification, ballot tracking, and post-election audits to ensure integrity.",
    relatedTerms: ["Absentee Ballot", "Vote by Mail", "Ballot Harvesting"],
    sources: ["Election Assistance Commission", "Brennan Center for Justice"]
  },
  {
    term: "Sanctuary Policies",
    category: "Immigration",
    definition: "Local or state laws that limit cooperation between local law enforcement and federal immigration authorities. These policies vary widely in scope and do not prevent federal immigration enforcement.",
    relatedTerms: ["Immigration Enforcement", "Federal Preemption"],
    sources: ["Congressional Research Service", "Migration Policy Institute"]
  },
  {
    term: "Posse Comitatus Act",
    category: "Constitutional Law",
    definition: "Federal law that generally prohibits the use of the U.S. military for domestic law enforcement, with specific exceptions for situations like insurrection or when authorized by Congress.",
    relatedTerms: ["National Guard Deployment", "Military Domestic Operations"],
    sources: ["18 U.S.C. § 1385", "Congressional Research Service"]
  },
  {
    term: "Vote by Mail",
    category: "Elections",
    definition: "Electoral systems where all registered voters receive ballots by mail automatically. Currently used in several states with robust security measures including signature verification and audit procedures.",
    relatedTerms: ["Mail-in Voting", "Universal Vote by Mail"],
    sources: ["National Conference of State Legislatures"]
  },
  {
    term: "Signature Verification",
    category: "Elections",
    definition: "The process of comparing signatures on mail-in ballot envelopes with signatures on file to verify voter identity. Standards and procedures vary by jurisdiction but typically include multiple levels of review.",
    relatedTerms: ["Mail-in Voting", "Election Security"],
    sources: ["Election Assistance Commission"]
  },
  {
    term: "Post-Election Audit",
    category: "Elections", 
    definition: "Procedures conducted after elections to verify the accuracy of results by examining paper records, typically involving statistical sampling or full recounts of selected contests or jurisdictions.",
    relatedTerms: ["Election Security", "Risk-Limiting Audit"],
    sources: ["Verified Voting", "Election Assistance Commission"]
  },
  {
    term: "Defund the Police",
    category: "Public Policy",
    definition: "A political slogan advocating for reallocating portions of police budgets to social services, education, and community programs. Interpretations range from reform to complete abolition, with most proposals focusing on budget reallocation rather than elimination.",
    relatedTerms: ["Police Reform", "Community Policing"],
    sources: ["Brookings Institution", "Urban Institute"]
  },
  {
    term: "Critical Race Theory",
    category: "Education",
    definition: "An academic framework examining how race and racism intersect with law and policy. Often mischaracterized in political discourse as being taught in K-12 schools, though it is primarily a graduate-level academic concept.",
    relatedTerms: ["Educational Curriculum", "Diversity Education"],
    sources: ["American Bar Association", "National Education Association"]
  },
  {
    term: "Gain-of-Function Research",
    category: "Public Health",
    definition: "Scientific research that aims to increase the virulence, drug resistance, or transmissibility of pathogens to better understand potential pandemic threats. Subject to specific oversight and safety protocols.",
    relatedTerms: ["Virology", "Biosafety", "Pandemic Preparedness"],
    sources: ["National Institutes of Health", "Centers for Disease Control"]
  }
];

export default function Glossary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Get unique categories
  const categories = Array.from(new Set(glossaryTerms.map(term => term.category))).sort();

  // Filter terms
  const filteredTerms = glossaryTerms.filter(term => {
    const matchesSearch = searchQuery === "" || 
      term.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      term.definition.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || term.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <SEO 
        title="Glossary" 
        description="Definitions of key terms, legal frameworks, and concepts in political discourse. Authoritative explanations with sources for election law, constitutional principles, and more." 
      />
      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 py-16">
          <div className="max-w-4xl">
            <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight mb-4">
              Glossary
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Key terms, concepts, and legal frameworks frequently referenced in political discourse and fact-checking. 
              Each definition includes context and authoritative sources for further reading.
            </p>
            
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-2xl">
              <div className="relative flex-1">
                <Input
                  type="search"
                  placeholder="Search terms and definitions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="glossary-search"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                data-testid="glossary-category-filter"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        {/* Results Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-headline font-semibold text-2xl mb-2">
              {searchQuery || selectedCategory !== "all" ? "Filtered Results" : "All Terms"}
            </h2>
            <p className="text-muted-foreground" data-testid="glossary-count">
              {filteredTerms.length} term{filteredTerms.length !== 1 ? 's' : ''}
              {searchQuery ? ` matching "${searchQuery}"` : ''}
              {selectedCategory !== "all" ? ` in ${selectedCategory}` : ''}
            </p>
          </div>
          
          {/* Category Overview */}
          <div className="hidden lg:flex flex-wrap gap-2">
            {categories.map(category => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer text-xs"
                onClick={() => setSelectedCategory(category === selectedCategory ? "all" : category)}
                data-testid={`category-badge-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category} ({glossaryTerms.filter(t => t.category === category).length})
              </Badge>
            ))}
          </div>
        </div>

        {/* Terms Grid */}
        {filteredTerms.length === 0 ? (
          <EmptyState
            title="No terms found"
            description={
              searchQuery 
                ? `No terms match "${searchQuery}". Try different search terms or browse by category.`
                : "No terms available in the selected category."
            }
            action={{
              label: "Clear Search",
              onClick: () => {
                setSearchQuery("");
                setSelectedCategory("all");
              }
            }}
            icon={<BookOpen className="w-12 h-12 text-muted-foreground/50" />}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTerms.map((term, index) => (
              <Card key={term.term} className="hover:shadow-md transition-shadow" data-testid={`term-card-${index}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2" data-testid={`term-title-${index}`}>
                        {term.term}
                      </CardTitle>
                      <Badge variant="outline" className="text-xs" data-testid={`term-category-${index}`}>
                        {term.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed" data-testid={`term-definition-${index}`}>
                    {term.definition}
                  </p>
                  
                  {/* Related Terms */}
                  {term.relatedTerms && term.relatedTerms.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm mb-2">Related Terms</h4>
                      <div className="flex flex-wrap gap-1">
                        {term.relatedTerms.map(relatedTerm => (
                          <Badge
                            key={relatedTerm}
                            variant="secondary"
                            className="text-xs cursor-pointer hover:bg-accent"
                            onClick={() => setSearchQuery(relatedTerm)}
                            data-testid={`related-term-${index}-${relatedTerm.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            {relatedTerm}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Sources */}
                  {term.sources && term.sources.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm mb-2">Sources</h4>
                      <div className="space-y-1">
                        {term.sources.map((source, sourceIndex) => (
                          <div
                            key={sourceIndex}
                            className="text-xs text-muted-foreground flex items-center gap-1"
                            data-testid={`term-source-${index}-${sourceIndex}`}
                          >
                            <ExternalLink className="w-3 h-3" />
                            {source}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Help Section */}
        <section className="mt-16 pt-16 border-t border-border">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-headline font-semibold text-2xl mb-4">
              Suggest a Term
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Is there a term or concept frequently used in political discourse that should be included in our glossary? 
              We welcome suggestions for terms that would help readers better understand fact-checks and political claims.
            </p>
            <Button variant="outline" data-testid="suggest-term-button">
              <BookOpen className="w-4 h-4 mr-2" />
              Suggest a Term
            </Button>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}
