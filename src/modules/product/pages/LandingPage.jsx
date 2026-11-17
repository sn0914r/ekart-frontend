import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "@shared/components/Footer";
import {
  Navbar,
  HeroSection,
  CatalogSection,
} from "../components";

const LandingPage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#products") {
      const element = document.getElementById("products");
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    }
  }, [hash]);

  return (
    <div>
      <Navbar />
      <HeroSection />
      <CatalogSection />
      <Footer />
    </div>
  );
};

export default LandingPage;
