import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import RoleSelection from "@/pages/RoleSelection";
import FarmerLogin from "@/pages/FarmerLogin";
import DhalariLogin from "@/pages/DhalariLogin";
import FarmerDashboard from "@/layouts/FarmerDashboard";
import DhalariDashboard from "@/layouts/DhalariDashboard";
import CropPrediction from "@/pages/farmer/CropPrediction";
import PricePrediction from "@/pages/farmer/PricePrediction";
import DhalariInfo from "@/pages/farmer/DhalariInfo";
import FarmerContact from "@/pages/farmer/FarmerContact";
import DhalariPostOffers from "@/pages/dhalari/DhalariPostOffers";
import FarmerInfo from "@/pages/dhalari/FarmerInfo";
import Chatbot from "@/pages/Chatbot";
import Help from "@/pages/Help";

function Router() {
  return (
    <Switch>
      <Route path="/" component={RoleSelection} />
      <Route path="/farmer/login" component={FarmerLogin} />
      <Route path="/dhalari/login" component={DhalariLogin} />
      
      <Route path="/farmer/crop-prediction">
        {() => (
          <FarmerDashboard>
            <CropPrediction />
          </FarmerDashboard>
        )}
      </Route>
      
      <Route path="/farmer/price-prediction">
        {() => (
          <FarmerDashboard>
            <PricePrediction />
          </FarmerDashboard>
        )}
      </Route>
      
      <Route path="/farmer/dhalari-info">
        {() => (
          <FarmerDashboard>
            <DhalariInfo />
          </FarmerDashboard>
        )}
      </Route>
      
      <Route path="/farmer/contact">
        {() => (
          <FarmerDashboard>
            <FarmerContact />
          </FarmerDashboard>
        )}
      </Route>
      
      <Route path="/farmer/chatbot">
        {() => (
          <FarmerDashboard>
            <Chatbot />
          </FarmerDashboard>
        )}
      </Route>
      
      <Route path="/dhalari/post-offers">
        {() => (
          <DhalariDashboard>
            <DhalariPostOffers />
          </DhalariDashboard>
        )}
      </Route>
      
      <Route path="/dhalari/farmer-info">
        {() => (
          <DhalariDashboard>
            <FarmerInfo />
          </DhalariDashboard>
        )}
      </Route>
      
      <Route path="/dhalari/help">
        {() => (
          <DhalariDashboard>
            <Help />
          </DhalariDashboard>
        )}
      </Route>
      
      <Route path="/dhalari/chatbot">
        {() => (
          <DhalariDashboard>
            <Chatbot />
          </DhalariDashboard>
        )}
      </Route>

      <Route component={NotFound} />
    </Switch>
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
