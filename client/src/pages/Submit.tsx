import { useState } from "react";
import { Send, Shield, AlertTriangle, CheckCircle, FileText, Calendar, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SEO } from "@/components/SEO";

const submitSchema = z.object({
  claimText: z.string().min(10, "Claim text must be at least 10 characters"),
  person: z.string().min(1, "Person who made the claim is required"),
  personRole: z.string().min(1, "Person's role is required"),
  dateOfClaim: z.string().min(1, "Date of claim is required"),
  source: z.string().url("Please provide a valid URL").min(1, "Source URL is required"),
  location: z.string().min(1, "Location where claim was made is required"),
  category: z.string().min(1, "Please select a category"),
  additionalContext: z.string().optional(),
  supportingEvidence: z.string().optional(),
  tipsterEmail: z.string().email("Please provide a valid email address").optional().or(z.literal("")),
  agreeToTerms: z.boolean().refine(val => val === true, "You must agree to the terms"),
});

type SubmitForm = z.infer<typeof submitSchema>;

export default function Submit() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<SubmitForm>({
    resolver: zodResolver(submitSchema),
    defaultValues: {
      claimText: "",
      person: "",
      personRole: "",
      dateOfClaim: "",
      source: "",
      location: "",
      category: "",
      additionalContext: "",
      supportingEvidence: "",
      tipsterEmail: "",
      agreeToTerms: false,
    },
  });

  const onSubmit = async (data: SubmitForm) => {
    setIsSubmitting(true);
    
    // TODO: Replace with actual API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      console.log("Tip submitted:", data);
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="w-full max-w-2xl">
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-2xl font-headline font-semibold mb-4">
              Thank You for Your Tip
            </h1>
            <p className="text-muted-foreground mb-6">
              Your submission has been received and will be reviewed by our editorial team. 
              We appreciate your contribution to holding public figures accountable.
            </p>
            <div className="space-y-3 text-sm text-muted-foreground mb-6">
              <p>• Tips are reviewed within 5-7 business days</p>
              <p>• We cannot fact-check every submission due to resource constraints</p>
              <p>• You'll be notified if we publish a fact-check based on your tip</p>
            </div>
            <Button onClick={() => window.location.href = "/"} data-testid="return-home-button">
              Return to Timeline
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Submit a Tip" 
        description="Report false or misleading claims by public figures. Secure tip submission form for fact-checking leads with evidence and sources." 
      />
      <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-br from-background to-muted/30">
        <div className="container mx-auto max-w-screen-2xl px-4 py-16">
          <div className="max-w-4xl">
            <h1 className="font-headline font-bold text-4xl md:text-5xl tracking-tight mb-4">
              Submit a Tip
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Help us identify potentially false or misleading claims by high-authority figures. 
              Your tips help us prioritize which statements to fact-check and investigate.
            </p>
            
            {/* Privacy Notice */}
            <Alert className="max-w-2xl">
              <Shield className="h-4 w-4" />
              <AlertDescription>
                <strong>Privacy Notice:</strong> Tips are handled confidentially. Your email is optional 
                and used only for follow-up questions. We do not share tipster information publicly.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Submission Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Tip Submission Form
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Claim Details */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-lg border-b border-border pb-2">Claim Details</h3>
                      
                      <div>
                        <Label htmlFor="claimText">Claim or Statement <span className="text-destructive">*</span></Label>
                        <Textarea
                          id="claimText"
                          placeholder="Provide the exact quote or paraphrase the claim as accurately as possible..."
                          className="mt-1"
                          rows={4}
                          data-testid="claim-text-input"
                          {...form.register("claimText")}
                        />
                        {form.formState.errors.claimText && (
                          <p className="text-destructive text-sm mt-1">{form.formState.errors.claimText.message}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="person">Person Who Made Claim <span className="text-destructive">*</span></Label>
                          <Input
                            id="person"
                            placeholder="e.g., Donald Trump"
                            className="mt-1"
                            data-testid="person-input"
                            {...form.register("person")}
                          />
                          {form.formState.errors.person && (
                            <p className="text-destructive text-sm mt-1">{form.formState.errors.person.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="personRole">Person's Role at Time <span className="text-destructive">*</span></Label>
                          <Input
                            id="personRole"
                            placeholder="e.g., President, Senator, etc."
                            className="mt-1"
                            data-testid="person-role-input"
                            {...form.register("personRole")}
                          />
                          {form.formState.errors.personRole && (
                            <p className="text-destructive text-sm mt-1">{form.formState.errors.personRole.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="dateOfClaim">Date of Claim <span className="text-destructive">*</span></Label>
                          <Input
                            id="dateOfClaim"
                            type="date"
                            className="mt-1"
                            data-testid="date-input"
                            {...form.register("dateOfClaim")}
                          />
                          {form.formState.errors.dateOfClaim && (
                            <p className="text-destructive text-sm mt-1">{form.formState.errors.dateOfClaim.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="location">Location/Context <span className="text-destructive">*</span></Label>
                          <Input
                            id="location"
                            placeholder="e.g., Rally in Phoenix, Twitter post, etc."
                            className="mt-1"
                            data-testid="location-input"
                            {...form.register("location")}
                          />
                          {form.formState.errors.location && (
                            <p className="text-destructive text-sm mt-1">{form.formState.errors.location.message}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="source">Source URL <span className="text-destructive">*</span></Label>
                        <Input
                          id="source"
                          type="url"
                          placeholder="https://example.com/article-or-video"
                          className="mt-1"
                          data-testid="source-input"
                          {...form.register("source")}
                        />
                        {form.formState.errors.source && (
                          <p className="text-destructive text-sm mt-1">{form.formState.errors.source.message}</p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          Link to the original source where the claim was made (news article, video, social media post, etc.)
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="category">Category <span className="text-destructive">*</span></Label>
                        <Select onValueChange={(value) => form.setValue("category", value)} {...form.register("category")}>
                          <SelectTrigger className="mt-1" data-testid="category-select">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="elections">Elections & Voting</SelectItem>
                            <SelectItem value="healthcare">Healthcare & COVID-19</SelectItem>
                            <SelectItem value="immigration">Immigration</SelectItem>
                            <SelectItem value="crime">Crime & Public Safety</SelectItem>
                            <SelectItem value="economy">Economy & Trade</SelectItem>
                            <SelectItem value="foreign-policy">Foreign Policy</SelectItem>
                            <SelectItem value="environment">Environment & Climate</SelectItem>
                            <SelectItem value="legal">Legal & Constitutional</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        {form.formState.errors.category && (
                          <p className="text-destructive text-sm mt-1">{form.formState.errors.category.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="space-y-4">
                      <h3 className="font-medium text-lg border-b border-border pb-2">Additional Information</h3>
                      
                      <div>
                        <Label htmlFor="additionalContext">Additional Context</Label>
                        <Textarea
                          id="additionalContext"
                          placeholder="Any additional context about the claim, its significance, or why it should be fact-checked..."
                          className="mt-1"
                          rows={3}
                          data-testid="context-input"
                          {...form.register("additionalContext")}
                        />
                      </div>

                      <div>
                        <Label htmlFor="supportingEvidence">Supporting Evidence or Counter-Evidence</Label>
                        <Textarea
                          id="supportingEvidence"
                          placeholder="Links or references to evidence that supports or contradicts the claim..."
                          className="mt-1"
                          rows={3}
                          data-testid="evidence-input"
                          {...form.register("supportingEvidence")}
                        />
                      </div>

                      <div>
                        <Label htmlFor="tipsterEmail">Your Email (Optional)</Label>
                        <Input
                          id="tipsterEmail"
                          type="email"
                          placeholder="your.email@example.com"
                          className="mt-1"
                          data-testid="email-input"
                          {...form.register("tipsterEmail")}
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Optional. Used only if we need clarification on your tip. Not shared publicly.
                        </p>
                        {form.formState.errors.tipsterEmail && (
                          <p className="text-destructive text-sm mt-1">{form.formState.errors.tipsterEmail.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Terms Agreement */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="agreeToTerms"
                          checked={form.watch("agreeToTerms")}
                          onCheckedChange={(checked) => form.setValue("agreeToTerms", checked as boolean)}
                          data-testid="terms-checkbox"
                        />
                        <Label htmlFor="agreeToTerms" className="text-sm leading-relaxed">
                          I understand that this tip will be reviewed by editorial staff and that not all tips can be fact-checked due to resource constraints. 
                          I confirm that the information provided is accurate to the best of my knowledge.
                        </Label>
                      </div>
                      {form.formState.errors.agreeToTerms && (
                        <p className="text-destructive text-sm">{form.formState.errors.agreeToTerms.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full"
                      disabled={isSubmitting}
                      data-testid="submit-tip-button"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Tip
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Tip Guidelines</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Good Tips Include
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Specific, verifiable claims</li>
                      <li>• Clear source attribution</li>
                      <li>• Recent statements (within 2 years)</li>
                      <li>• Claims by high-authority figures</li>
                      <li>• Potential policy implications</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      We Cannot Check
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Opinions or subjective statements</li>
                      <li>• Predictions about future events</li>
                      <li>• Statements by private individuals</li>
                      <li>• Claims without clear sources</li>
                      <li>• Satirical or clearly hyperbolic statements</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Review Process</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">1</div>
                    <div>
                      <strong className="text-foreground">Initial Review</strong><br />
                      Tips are reviewed within 5-7 business days for relevance and feasibility.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">2</div>
                    <div>
                      <strong className="text-foreground">Prioritization</strong><br />
                      Claims are prioritized based on impact, authority of speaker, and available evidence.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">3</div>
                    <div>
                      <strong className="text-foreground">Fact-Check</strong><br />
                      Selected claims undergo thorough fact-checking with multiple sources.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">4</div>
                    <div>
                      <strong className="text-foreground">Publication</strong><br />
                      Completed fact-checks are published on our timeline with full sourcing.
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <p className="mb-3">
                    Questions about the tip submission process?
                  </p>
                  <div className="space-y-1">
                    <div>Email: tips@ladderoflies.org</div>
                    <div>Response time: 2-3 business days</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
