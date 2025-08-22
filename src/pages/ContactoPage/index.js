import React, { useEffect, useRef } from "react";
import "./styles.css";
import ContactComponente from "../../components/contactos";
import PartnerSection from "../../components/cards/ParthenerSection";
export default function ContactoPage() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
  return (
    <div className="home">
      {/* Section contacto */}
      <ContactComponente />
      {/* End Section Contacto */}
      {/* Section Phathener */}
      <PartnerSection />
      {/* End Phatner */}
    </div>
  );
}
