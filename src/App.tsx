import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Institution from "./pages/about/Institution.tsx";
import VisionMission from "./pages/about/VisionMission.tsx";
import Achievements from "./pages/about/Achievements.tsx";
import Leadership from "./pages/about/Leadership.tsx";
import Departments from "./pages/academics/Departments.tsx";
import Auto from "./pages/academics/Auto.tsx";
import Mech from "./pages/academics/Mech.tsx";
import CSE from "./pages/academics/CSE.tsx";
import ECE from "./pages/academics/ECE.tsx";
import EEE from "./pages/academics/EEE.tsx";
import Programmes from "./pages/academics/Programmes.tsx";
import Curriculum from "./pages/academics/Curriculum.tsx";
import UGAdmissions from "./pages/admissions/UGAdmissions.tsx";
import PGAdmissions from "./pages/admissions/PGAdmissions.tsx";
import Research from "./pages/Research.tsx";
import Placement from "./pages/Placement.tsx";
import StudentLife from "./pages/StudentLife.tsx";
import Contact from "./pages/Contact.tsx";
import Gallery from "./pages/Gallery.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about/institution" element={<Institution />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/achievements" element={<Achievements />} />
          <Route path="/about/leadership" element={<Leadership />} />
          <Route path="/academics/departments" element={<Departments />} />
          <Route path="/academics/departments/auto" element={<Auto />} />
          <Route path="/academics/departments/mech" element={<Mech />} />
          <Route path="/academics/departments/cse" element={<CSE />} />
          <Route path="/academics/departments/ece" element={<ECE />} />
          <Route path="/academics/departments/eee" element={<EEE />} />
          <Route path="/academics/programmes" element={<Programmes />} />
          <Route path="/academics/curriculum" element={<Curriculum />} />
          <Route path="/admissions/ug" element={<UGAdmissions />} />
          <Route path="/admissions/pg" element={<PGAdmissions />} />
          <Route path="/research" element={<Research />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/student-life" element={<StudentLife />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
