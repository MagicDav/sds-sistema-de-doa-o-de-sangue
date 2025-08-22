import React, { useEffect, useRef } from "react";
import "./styles.css";
import { Users, Globe, Lightbulb, Target, Heart } from "lucide-react"; // ícones

export default function Features() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
            observer.unobserve(entry.target); // Para não animar de novo
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => observer.unobserve(card));
    };
  }, []);

  return (
    <section className="features-section">
      <h2 className="quem-somos-title">Quem Somos</h2>
      <p className="quem-somos-subtitle">
        Conheça a nossa essência e os princípios que guiam a nossa atuação.
      </p>
      <div className="features-container">

        <div className="feature-card" ref={(el) => (cardsRef.current[0] = el)}>
          <Globe size={40} color="#e74c3c" />
          <h3>Abrangência</h3>
          <p>Atuamos em diversas regiões, levando saúde e inovação para comunidades e hospitais.</p>
        </div>

        <div className="feature-card" ref={(el) => (cardsRef.current[1] = el)}>
          <Lightbulb size={40} color="#e74c3c" />
          <h3>Soluções</h3>
          <p>Oferecemos soluções digitais modernas para gestão hospitalar e doação de sangue.</p>
        </div>
        

        <div className="feature-card" ref={(el) => (cardsRef.current[2] = el)}>
          <Target size={40} color="#e74c3c" />
          <h3>Missão</h3>
          <p>Promover um sistema de saúde mais eficiente, acessível e transparente.</p>
        </div>

        <div className="feature-card" ref={(el) => (cardsRef.current[3] = el)}>
          <Users size={40} color="#e74c3c" />
          <h3>Visão</h3>
          <p>Ser referência em inovação tecnológica na área da saúde em toda África.</p>
        </div>

        <div className="feature-card" ref={(el) => (cardsRef.current[4] = el)}>
          <Heart size={40} color="#e74c3c" />
          <h3>Valores</h3>
          <p>Compromisso com a vida, ética, solidariedade e responsabilidade social.</p>
        </div>
      </div>
    </section>
  );
}
