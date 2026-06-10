import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Apply from "./pages/Apply";
import AIScoring from "./pages/AIScoring";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="page-wrapper">
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/apply"      element={<Apply />} />
          <Route path="/ai-scoring" element={<AIScoring />} />
          <Route path="/dashboard"  element={<Dashboard />} />
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}