import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import Hotel from "@/pages/Hotel";
import Adventure from "@/pages/Adventure";
import Sustainability from "@/pages/Sustainability";
import DiningWellness from "@/pages/DiningWellness";
import Contact from "@/pages/Contact";
import Book from "@/pages/Book";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/hotel" component={Hotel} />
      <Route path="/adventure" component={Adventure} />
      <Route path="/sustainability" component={Sustainability} />
      <Route path="/dining-wellness" component={DiningWellness} />
      <Route path="/contact" component={Contact} />
      <Route path="/book" component={Book} />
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
