import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import SellersPage from "./pages/masters/SellersPage";
import BuyersPage from "./pages/masters/BuyersPage";
import CommoditiesPage from "./pages/masters/CommoditiesPage";
import BrokersPage from "./pages/masters/BrokersPage";
import TeamPage from "./pages/masters/TeamPage";
import OrdersPage from "./pages/OrdersPage";
import LoadingPage from "./pages/LoadingPage";
import PaymentsPage from "./pages/PaymentsPage";
import CommissionPage from "./pages/CommissionPage";
import ReportsPage from "./pages/ReportsPage";
import NotFound from "./pages/NotFound";
import DispatchPage from "./pages/DispatchPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/masters/sellers" element={<SellersPage />} />
            <Route path="/masters/buyers" element={<BuyersPage />} />
            <Route path="/masters/commodities" element={<CommoditiesPage />} />
            {/* <Route path="/masters/brokers" element={<BrokersPage />} /> */}
            <Route path="/masters/co-brokers" element={<BrokersPage />} />
            <Route path="/masters/team" element={<TeamPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            {/* <Route path="/loading" element={<LoadingPage />} /> */}
            <Route path="/loading" element={<DispatchPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/commission" element={<CommissionPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
