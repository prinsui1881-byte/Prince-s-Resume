import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutPage from "./components/AboutPage";
import SkillsProjectsPage from "./components/SkillsProjectsPage";
import ContactPage from "./components/ContactPage";
import Footer from "./components/Footer";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="bg-gradient-to-br from-[#120c1e] via-[#1a1030] to-[#241442] text-white min-h-screen flex flex-col">
      <Header activePage={page} onNavigate={setPage} />

      <div key={page} className="flex-1 animate-page-in">
        {page === "home" && <Hero onNavigate={setPage} />}
        {page === "about" && <AboutPage />}
        {page === "work" && <SkillsProjectsPage />}
        {page === "contact" && <ContactPage />}
      </div>

      <Footer />
    </div>
  );
}