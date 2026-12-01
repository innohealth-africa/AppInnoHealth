import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import ComingSoon from "./pages/ComingSoon";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import PatientsPage from "./pages/PatientsPage";
import DoctorsPage from "./pages/DoctorsPage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/blog" element={<ComingSoon crumb="Blog" />} />
          <Route path="/blog/:slug" element={<ComingSoon crumb="Blog" />} />
          <Route path="/contact" element={<ComingSoon crumb="Contact" />} />
          <Route path="/privacy" element={<ComingSoon crumb="Privacy policy" />} />
          <Route path="/terms" element={<ComingSoon crumb="Terms" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
