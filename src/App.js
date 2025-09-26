// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Collection from "./components/Collection/Collection";
import About from "./components/About/About";
import Story from "./Pages/Story/Story";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import GemVariants from "./components/GemVariants/GemVariants";
import SriLankanGems from "./Pages/SriLankanGems/SriLankanGems";
import SriLankanGemsSection from "./components/SriLankanGems/SriLankanGemsSection";
import WelcomeCMG from "./components/Welcome/WelcomeCMG";
import AssuranceGrid from "./components/GemAssurance/AssuranceGrid";
import CertifiedGemstones from "./components/GemAssurance/CertifiedGemstones";

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Home page
function Home() {
  return (
    <>
      <Hero />
      <WelcomeCMG/>
      <GemVariants />
      <Collection />
      <SriLankanGemsSection />
     {/* <CertifiedGemstones/> */}
      <AssuranceGrid/>

      <About />
      <Contact />
      <Footer />
    </>
  );
}

// Story page wrapper (adds footer)
function StoryPage() {
  return (
    <>
      <Story theme="light" />
      <Footer />
    </>
  );
}

// Explore page wrapper (adds footer)
function ExploreSriLankanGemsPage() {
  return (
    <>
      <SriLankanGems />
      <Footer />
    </>
  );
}

// Simple 404
function NotFound() {
  return (
    <>
      <main style={{ padding: "80px 16px" }}>
        <h2>Page Not Found</h2>
        <p>Sorry, we couldn’t find that page.</p>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Story page */}
        <Route path="/our-story" element={<StoryPage />} />
        {/* NEW: Sri Lankan gems history & tradition page */}
        <Route path="/sri-lankan-gems" element={<ExploreSriLankanGemsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
