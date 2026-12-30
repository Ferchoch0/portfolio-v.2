import { Routes, Route } from "react-router-dom";
import HomeScreen from "../pages/Home";
import ProjectDetails from "../pages/ProjectDetails";
import ContactScreen from "../pages/Contact";
import InfrastructureScreen from "../pages/Infrastructure";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/project/:id" element={<ProjectDetails />} />
      <Route path="/contact" element={<ContactScreen />} />
      <Route path="/infrastructure" element={<InfrastructureScreen />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
