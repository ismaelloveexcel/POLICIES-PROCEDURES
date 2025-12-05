import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import Home from "@/pages/Home";
import Foundations from "@/pages/Foundations";
import Lifecycle from "@/pages/Lifecycle";
import Templates from "@/pages/Templates";
import Workflow from "@/pages/Workflow";

function Router() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-auto">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/foundations" component={Foundations} />
            <Route path="/lifecycle" component={Lifecycle} />
            <Route path="/templates" component={Templates} />
            <Route path="/workflow" component={Workflow} />
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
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
