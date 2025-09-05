import { Link } from "wouter";
import { useClaims } from "@/hooks/useClaims";
import { getLastUpdated } from "@/lib/stats";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { allClaims } = useClaims();
  const lastUpdated = getLastUpdated(allClaims || []);
  const databaseVersion = "2.1.3"; // This can remain static as it's a version number

  const navigationLinks = [
    { name: "Timeline", href: "/" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Figures", href: "/figures" },
    { name: "Methodology", href: "/about" },
    { name: "Glossary", href: "/glossary" },
  ];

  const resourceLinks = [
    { name: "Submit a Tip", href: "/submit" },
    { name: "Editorial Standards", href: "/about#standards" },
    { name: "Corrections Policy", href: "/about#corrections" },
    { name: "API Documentation", href: "/about#api" },
    { name: "Data Downloads", href: "/about#downloads" },
  ];

  const legalLinks = [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Use", href: "/terms" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="border-t border-border bg-muted/30 mt-16" role="contentinfo">
      <div className="container mx-auto max-w-screen-2xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center ladder-stripe"></div>
              <span className="font-headline font-bold text-lg">LADDER OF LIES</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              A non-partisan database tracking verifiably false or misleading public claims and the policy actions they enabled.
            </p>
            <p className="text-xs text-muted-foreground" data-testid="footer-metadata">
              {allClaims && allClaims.length > 0 ? `Last updated: ${lastUpdated}` : 'No data yet'} | Database version {databaseVersion}
            </p>
          </div>

          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="hover:text-foreground transition-colors"
                      data-testid={`footer-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span
                      className="hover:text-foreground transition-colors"
                      data-testid={`footer-resource-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {currentYear} Ladder of Lies. Licensed under Creative Commons Attribution 4.0.
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="hover:text-foreground transition-colors"
                    data-testid={`footer-legal-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
