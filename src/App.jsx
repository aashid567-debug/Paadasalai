import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { PaadasalaiProvider } from "./context/PaadasalaiContext.jsx";
import AccessibilityStudio from "./components/AccessibilityStudio.jsx";
import HomePage from "./pages/HomePage.jsx";
import CoursePage from "./pages/CoursePage.jsx";
import CertificatePage from "./pages/CertificatePage.jsx";
import SupportPage from "./pages/SupportPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";

export default function App() {
  return (
    <PaadasalaiProvider>
      <a
        href="#main-content"
        className="skip-link no-print"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById("main-content");
          if (el) {
            el.setAttribute("tabindex", "-1");
            el.focus();
            el.scrollIntoView({ behavior: "smooth" });
          }
        }}
      >
        Skip to main content
      </a>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/course" element={<CoursePage />} />
        <Route path="/certificate" element={<CertificatePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AccessibilityStudio />
    </PaadasalaiProvider>
  );
}