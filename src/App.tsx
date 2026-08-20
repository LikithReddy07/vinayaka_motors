import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/navbar";
import { Footer } from "./components/footer";
import { WhatsAppButton } from "./components/whatsapp-button";
import { MobileBottomBar } from "./components/mobile-bottom-bar";
import { siteConfig } from "./lib/config";

import Home from "./pages/Home";
import Bikes from "./pages/Bikes";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import About from "./pages/About";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className={`flex-grow ${siteConfig.features.navbar ? "pt-20" : ""}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bikes" element={<Bikes />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBottomBar />
    </div>
  );
}
