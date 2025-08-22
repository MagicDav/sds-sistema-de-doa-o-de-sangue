import React, { useEffect, useRef } from "react";
import "./styles.css";
import painelImg from "../../../assets/ChatGPT Image 20_08_2025, 17_58_55.png"; // Substituir depois pela imagem real

export default function AboutSystem() {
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
    <section className="about-section fade-in-start" ref={sectionRef}>
      <div className="about-text">
        <h2>Controle e Gestão Eficiente</h2>
        <p>
          Nosso painel de gestão foi desenvolvido para facilitar o trabalho de
          hospitais e bancos de sangue.  
          Com ele, é possível gerenciar doações, acompanhar estoques,
          registrar históricos médicos e agendar coletas de forma prática.
        </p>
        <p>
          Toda a gestão acontece de maneira centralizada, com dados seguros e
          acessíveis de qualquer lugar.
        </p>
      </div>
      <div className="about-image">
        <img src={painelImg} alt="Painel de Gestão SDS" />
      </div>
    </section>
  );
}
