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
import PerangkatGuru from "./pages/PerangkatGuru";
import Silabus from "./pages/Silabus";
import BahanBelajar from "./pages/BahanBelajar"; // Import BahanBelajar
import SumberBelajar from "./pages/SumberBelajar"; // Import SumberBelajar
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
            <Route path="/perangkat-guru" element={<PerangkatGuru />} />
            <Route path="/perangkat-guru/silabus" element={<Silabus />} />
            <Route path="/perangkat-guru/lesson-plan" element={<LessonPlan />} />

            {/* Nested routes for Bahan Belajar */}
            <Route path="/bahan-belajar" element={<BahanBelajar />} />
            <Route path="/bahan-belajar/materi-ajar" element={<MateriAjar />} />
            <Route path="/bahan-belajar/glosarium" element={<Glosarium />} />
            <Route path="/bahan-belajar/pertanyaan-essay" element={<Sumatif />} /> {/* Renamed Sumatif route */}
            <Route path="/bahan-belajar/sumber-belajar" element={<SumberBelajar />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;