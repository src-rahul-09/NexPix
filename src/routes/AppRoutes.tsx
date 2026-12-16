import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "../pages/Dashboard/Dashboard";
import PDFTools from "../pages/PDF/PDFTools";
import ImageTools from "../pages/Image/ImageTools";
import History from "../pages/History/History";
import Settings from "../pages/Settings/Settings";
import About from "../pages/About/About";

function AppRoutes() {  
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/pdf" element={<PDFTools />} />
      <Route path="/image" element={<ImageTools />} />
      <Route path="/history" element={<History />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default AppRoutes;