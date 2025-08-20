import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MateriAjar from "./pages/MateriAjar";
import Glosarium from "./pages/Glosarium";
import LessonPlan from "./pages/LessonPlan";
import Sumatif from "./pages/Sumatif";
import Silabus from "./pages/Silabus"; // Import Silabus
import { Layout } from "./components/Layout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/materi-ajar" element={<MateriAjar />} />
            <Route path="/glosarium" element={<Glosarium />} />
            <Route path="/lesson-plan" element={<LessonPlan />} />
            <Route path="/sumatif" element={<Sumatif />} />
            <Route path="/silabus" element={<Silabus />} /> {/* Add Silabus route */}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;