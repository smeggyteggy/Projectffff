import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "./lib/queryClient";
import { useEffect } from "react";
import Home from "@/pages/home";
import Services from "@/pages/services";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import ConstructionService from "@/pages/services/construction";
import CleaningService from "@/pages/services/cleaning";
import LandscapingService from "@/pages/services/landscaping";
import MovingService from "@/pages/services/moving";
import HouseCleaningService from "@/pages/services/house-cleaning";
import OfficeCleaningService from "@/pages/services/office-cleaning";
import DeepCleaningService from "@/pages/services/deep-cleaning";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();

  // Auto scroll to top when route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <div className="animate-fade-in">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/services/construction" component={ConstructionService} />
        <Route path="/services/cleaning" component={CleaningService} />
        <Route path="/services/landscaping" component={LandscapingService} />
        <Route path="/services/moving" component={MovingService} />
        <Route path="/services/house-cleaning" component={HouseCleaningService} />
        <Route path="/services/office-cleaning" component={OfficeCleaningService} />
        <Route path="/services/deep-cleaning" component={DeepCleaningService} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
