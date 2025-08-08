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
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import KitchenRenovationService from "@/pages/services/kitchen-renovation";
import BathroomRemodelService from "@/pages/services/bathroom-remodel";
import GardenDesignService from "@/pages/services/garden-design";

// Construction Services
import ConstructionWorkHelpersService from "@/pages/services/construction-work-helpers";
import RenovationsService from "@/pages/services/renovations";
import PaintingService from "@/pages/services/painting";
import TilingService from "@/pages/services/tiling";
import ConstructionOthersService from "@/pages/services/construction-others";

// Cleaning Services  
import GlassWashingService from "@/pages/services/glass-washing";
import SolarPanelCleaningService from "@/pages/services/solar-panel-cleaning";
import DisinfectingService from "@/pages/services/disinfecting";
import HousekeepingService from "@/pages/services/housekeeping";
import SchoolCleaningService from "@/pages/services/school-cleaning";
import FloorCleaningService from "@/pages/services/floor-cleaning";
import MoveInMoveOutCleaningService from "@/pages/services/move-in-move-out-cleaning";
import CleaningOthersService from "@/pages/services/cleaning-others";

// Moving Services
import LocalResidentialMovesService from "@/pages/services/local-residential-moves";
import OfficeBusinessRelocationsService from "@/pages/services/office-business-relocations";
import StudentMovesService from "@/pages/services/student-moves";
import SeniorRelocationAssistedMovesService from "@/pages/services/senior-relocation-assisted-moves";
import PackingFurnitureServicesService from "@/pages/services/packing-furniture-services";

// Landscaping Services
import GardenMaintenanceService from "@/pages/services/garden-maintenance";
import LandscapingOthersService from "@/pages/services/landscaping-others";

import NotFound from "@/pages/not-found";
import Projects from "@/pages/projects";
import Careers from "@/pages/careers";
import CSR from "@/pages/csr";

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
        <Route path="/projects" component={Projects} />
        <Route path="/careers" component={Careers} />
        <Route path="/csr" component={CSR} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/services/kitchen-renovation" component={KitchenRenovationService} />
        <Route path="/services/bathroom-remodel" component={BathroomRemodelService} />
        <Route path="/services/garden-design" component={GardenDesignService} />
        
        {/* Construction Services */}
        <Route path="/services/construction-work-helpers" component={ConstructionWorkHelpersService} />
        <Route path="/services/renovations" component={RenovationsService} />
        <Route path="/services/painting" component={PaintingService} />
        <Route path="/services/tiling" component={TilingService} />
        <Route path="/services/construction-others" component={ConstructionOthersService} />
        
        {/* Cleaning Services */}
        <Route path="/services/glass-washing" component={GlassWashingService} />
        <Route path="/services/solar-panel-cleaning" component={SolarPanelCleaningService} />
        <Route path="/services/disinfecting" component={DisinfectingService} />
        <Route path="/services/housekeeping" component={HousekeepingService} />
        <Route path="/services/school-cleaning" component={SchoolCleaningService} />
        <Route path="/services/floor-cleaning" component={FloorCleaningService} />
        <Route path="/services/move-in-move-out-cleaning" component={MoveInMoveOutCleaningService} />
        <Route path="/services/cleaning-others" component={CleaningOthersService} />
        
        {/* Moving Services */}
        <Route path="/services/local-residential-moves" component={LocalResidentialMovesService} />
        <Route path="/services/office-business-relocations" component={OfficeBusinessRelocationsService} />
        <Route path="/services/student-moves" component={StudentMovesService} />
        <Route path="/services/senior-relocation-assisted-moves" component={SeniorRelocationAssistedMovesService} />
        <Route path="/services/packing-furniture-services" component={PackingFurnitureServicesService} />
        
        {/* Landscaping Services */}
        <Route path="/services/garden-maintenance" component={GardenMaintenanceService} />
        <Route path="/services/landscaping-others" component={LandscapingOthersService} />
        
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
