import React, { useState } from "react";
import "./styles.css";
import p1 from "../../../assets/blood-pressure.png";
import p2 from "../../../assets/Image_register.png";
import p3 from "../../../assets/blood-pressure.png";
import p4 from "../../../assets/blood-pressure.png";
import p5 from "../../../assets/logo192.png";
import p6 from "../../../assets/blood-pressure.png";
import p7 from "../../../assets/Image_register.png";
import p8 from "../../../assets/blood-pressure.png";
import p9 from "../../../assets/blood-pressure.png";
import p10 from "../../../assets/logo192.png";
import p11 from "../../../assets/blood-pressure.png";
import p12 from "../../../assets/Image_register.png";
import p13 from "../../../assets/blood-pressure.png";
import p14 from "../../../assets/blood-pressure.png";
import p15 from "../../../assets/logo192.png";
import p16 from "../../../assets/blood-pressure.png";

export default function PartnersCarousel() {
  const partners = [
    p1, p2, p3, p4, p5, p6, p7, p8,
    p9, p10, p11, p12, p13, p14, p15, p16
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 8;

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % partners.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + partners.length) % partners.length);
  };

  const visiblePartners = [];
  for (let i = 0; i < visibleCount; i++) {
    visiblePartners.push(partners[(startIndex + i) % partners.length]);
  }

  return (
    <section className="partners-section">
      <h2>Meus Parceiros</h2>
      <div className="carousel">
        <button className="arrow left" onClick={prevSlide}>
          &#10094;
        </button>

        <div className="carousel-track">
          {visiblePartners.map((partner, i) => (
            <div className="carousel-item" key={i}>
              <img src={partner} alt={`Parceiro ${i + 1}`} />
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </section>
  );
}
