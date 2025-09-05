import { Switch, Route } from "wouter";
import { lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Home from "@/pages/Home";

// Lazy-loaded components for code splitting
const CaseStudies = lazy(() => import("@/pages/CaseStudies"));
const Figures = lazy(() => import("@/pages/Figures"));
const About = lazy(() => import("@/pages/About"));
const Glossary = lazy(() => import("@/pages/Glossary"));
const Submit = lazy(() => import("@/pages/Submit"));
const ClaimDetail = lazy(() => import("@/pages/ClaimDetail"));
const FigureDetail = lazy(() => import("@/pages/FigureDetail"));
const LadderDetail = lazy(() => import("@/pages/LadderDetail"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Suspense fallback={<div className="p-6">Loading…</div>}>
        <Route path="/case-studies" component={CaseStudies} />
        <Route path="/figures" component={Figures} />
        <Route path="/figures/:slug" component={FigureDetail} />
        <Route path="/about" component={About} />
        <Route path="/glossary" component={Glossary} />
        <Route path="/submit" component={Submit} />
        <Route path="/claim/:slug" component={ClaimDetail} />
        <Route path="/ladder/:slug" component={LadderDetail} />
        {/* Fallback to 404 */}
        <Route component={NotFound} />
      </Suspense>
    </Switch>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="system">
          <TooltipProvider>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                <Router />
              </main>
              <Footer />
            </div>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
