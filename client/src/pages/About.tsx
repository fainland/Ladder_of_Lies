import { CheckCircle, Shield, Users, FileText, Mail, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { SEO } from "@/components/SEO";

const faqItems = [
  {
    question: "How do you determine what qualifies as a 'false' or 'misleading' claim?",
    answer: "We use a three-tier system: 'False' for factually incorrect statements contradicted by evidence, 'Misleading' for statements that are technically accurate but presented in a way that creates false impressions, and 'Unfounded' for claims lacking sufficient evidence. Each determination is based on primary sources and expert analysis."
  },
  {
    question: "What is your political bias and funding model?",
    answer: "Ladder of Lies operates as a non-partisan fact-checking organization. We are funded through grants from journalism foundations and do not accept political donations. Our methodology focuses on verifiable facts rather than political opinions or subjective interpretations."
  },
  {
    question: "How do you handle corrections and disputes?",
    answer: "We have a transparent corrections process. If errors are identified, we issue corrections with timestamps and explanations. Disputed ratings are reviewed by our editorial board, and we provide clear channels for feedback and challenges to our findings."
  },
  {
    question: "Why focus on 'ladders' connecting claims to actions?",
    answer: "The 'ladder' concept helps illustrate how misinformation doesn't exist in isolation—it's often used to justify policy decisions or actions. By tracing these connections, we can better understand the real-world impact of false or misleading claims."
  },
  {
    question: "How can I contribute or report a claim?",
    answer: "We accept tips through our secure submission form. Include the claim, source, date, and any supporting evidence. Our editorial team reviews all submissions, though we cannot fact-check every claim due to resource constraints."
  },
];

export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <SEO 
        title="About" 
        description="Learn about our methodology, verification process, and mission to track false claims and their real-world consequences. Non-partisan fact-checking with transparent sources." 
      />
      <div className="min-h-screen bg-background">
      {/* Demo Content Disclosure */}
      <div role="note" className="bg-muted/30 border-b border-border">
        <div className="container mx-auto max-w-screen-2xl px-4 py-3">
          <div className="text-sm text-muted-foreground">
            This is demonstration copy. All counts and metrics are computed from dataset entries; nothing is hard-coded.
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 py-16">
          <div className="max-w-4xl">
            <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight mb-4">
              About Ladder of Lies
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A non-partisan initiative dedicated to tracking verifiably false or misleading public claims 
              and documenting their connection to policy actions and democratic processes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" data-testid="methodology-cta">
                <FileText className="w-4 h-4 mr-2" />
                Our Methodology
              </Button>
              <Button variant="outline" size="lg" data-testid="contact-cta">
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        {/* Mission Statement */}
        <section className="mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline font-semibold text-3xl mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              To create a comprehensive, searchable database of false or misleading public claims by high-authority figures, 
              showing clear connections between misinformation and the policy actions or societal impacts that followed. 
              We believe that accountability in public discourse is essential for democratic governance.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Badge variant="secondary" className="px-3 py-1">Transparency</Badge>
              <Badge variant="secondary" className="px-3 py-1">Accountability</Badge>
              <Badge variant="secondary" className="px-3 py-1">Non-partisan</Badge>
              <Badge variant="secondary" className="px-3 py-1">Source-driven</Badge>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="mb-16" id="methodology">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-headline font-semibold text-3xl mb-8 text-center">
              Editorial Standards & Methodology
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Sourcing Policy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2">Primary Sources Priority</h4>
                    <p className="text-sm text-muted-foreground">
                      We prioritize official government documents, court records, scientific studies, 
                      and direct statements from authoritative sources.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Source Verification</h4>
                    <p className="text-sm text-muted-foreground">
                      All sources are archived and verified. We maintain permanent records 
                      with timestamps and access dates for accountability.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm mb-2">Multiple Corroboration</h4>
                    <p className="text-sm text-muted-foreground">
                      Claims are verified against multiple independent sources when possible 
                      to ensure accuracy and completeness.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    Rating Rubric
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-destructive rounded-full"></div>
                      <h4 className="font-medium text-sm">False</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Factually incorrect statements directly contradicted by credible evidence.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-warning rounded-full"></div>
                      <h4 className="font-medium text-sm">Misleading</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Statements that are technically accurate but presented in ways that create false impressions.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 bg-muted-foreground rounded-full"></div>
                      <h4 className="font-medium text-sm">Unfounded</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Claims lacking sufficient credible evidence to support their accuracy.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Standards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Corrections Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    We maintain a transparent corrections policy with public accountability for any errors.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Prompt correction of factual errors</li>
                    <li>• Clear timestamps and explanations</li>
                    <li>• Public correction notices</li>
                    <li>• Editorial board review process</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Editorial Independence</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our editorial decisions are independent of political influence or financial pressure.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Non-partisan editorial board</li>
                    <li>• Transparent funding sources</li>
                    <li>• Clear conflicts of interest policy</li>
                    <li>• Independent fact-checking standards</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quality Assurance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Multiple layers of review ensure accuracy and adherence to our standards.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Multi-editor review process</li>
                    <li>• External expert consultation</li>
                    <li>• Peer review for complex claims</li>
                    <li>• Regular methodology audits</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-headline font-semibold text-3xl mb-8 text-center">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <Collapsible
                  key={index}
                  open={openFaq === index}
                  onOpenChange={(open) => setOpenFaq(open ? index : null)}
                >
                  <CollapsibleTrigger asChild>
                    <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium text-left pr-4" data-testid={`faq-question-${index}`}>
                            {item.question}
                          </h3>
                          <div className="text-muted-foreground">
                            {openFaq === index ? "−" : "+"}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-6 pb-4">
                      <p className="text-muted-foreground leading-relaxed" data-testid={`faq-answer-${index}`}>
                        {item.answer}
                      </p>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </div>
        </section>

        {/* Team & Contact */}
        <section className="mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-headline font-semibold text-3xl mb-8 text-center">
              How to Contribute
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Submit Tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Help us identify claims that warrant fact-checking. We accept tips through our secure form.
                  </p>
                  <Button variant="outline" className="w-full" data-testid="submit-tips-button">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Submit a Tip
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-primary" />
                    General Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Questions about our methodology, corrections, or general inquiries.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>Email: editorial@ladderoflies.org</div>
                    <div>Tips: tips@ladderoflies.org</div>
                    <div>Corrections: corrections@ladderoflies.org</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Legal & Licensing */}
        <section className="pt-16 border-t border-border">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-headline font-semibold text-2xl mb-6">
              Transparency & Licensing
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-muted-foreground">
              <div>
                <h4 className="font-medium text-foreground mb-2">Open Data</h4>
                <p>
                  Our database is available under Creative Commons Attribution 4.0, 
                  promoting transparency and enabling research.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">Funding</h4>
                <p>
                  Supported by journalism foundations and individual donors. 
                  We do not accept political or corporate funding that could influence our editorial independence.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}
