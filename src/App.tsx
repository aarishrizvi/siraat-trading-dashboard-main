import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Dashboard from "./pages/Dashboard";
import CsvAnalyzer from "./pages/CsvAnalyzer";
import StrategyLab from "./pages/StrategyLab";
import BotSettings from "./pages/BotSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <AppSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <header className="h-12 flex items-center border-b border-border px-2 bg-card/50">
                <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
                <span className="ml-3 font-mono text-xs text-muted-foreground tracking-widest uppercase">
                  Siraat Trading Engine
                </span>
                <div className="ml-auto flex items-center gap-2 mr-2">
                  <div className="w-2 h-2 rounded-full bg-profit animate-pulse-glow" />
                  <span className="text-xs text-muted-foreground font-mono">Paper Mode</span>
                </div>
              </header>
              <main className="flex-1 overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/csv-analyzer" element={<CsvAnalyzer />} />
                  <Route path="/strategy-lab" element={<StrategyLab />} />
                  <Route path="/bot-settings" element={<BotSettings />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
