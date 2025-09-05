import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home, FileText, Users } from "lucide-react";
import { SEO } from "@/components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO 
        title="Page Not Found" 
        description="The page you're looking for doesn't exist. Return to the timeline or explore our case studies and figures." 
      />
      <div className="min-h-screen w-full flex items-center justify-center bg-background">
        <Card className="w-full max-w-lg mx-4">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="flex justify-center mb-6">
              <AlertCircle className="h-16 w-16 text-destructive" />
            </div>
            
            <h1 className="text-3xl font-headline font-bold mb-4">
              Page Not Found
            </h1>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              The page you're looking for doesn't exist or may have been moved. 
              Let's get you back on track.
            </p>
            
            <div className="space-y-3">
              <Link href="/">
                <Button className="w-full" data-testid="go-home-button">
                  <Home className="w-4 h-4 mr-2" />
                  Go Home
                </Button>
              </Link>
              
              <div className="flex gap-3">
                <Link href="/case-studies" className="flex-1">
                  <Button variant="outline" className="w-full" data-testid="case-studies-link">
                    <FileText className="w-4 h-4 mr-2" />
                    Case Studies
                  </Button>
                </Link>
                
                <Link href="/figures" className="flex-1">
                  <Button variant="outline" className="w-full" data-testid="figures-link">
                    <Users className="w-4 h-4 mr-2" />
                    Figures
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
