import React, { useEffect, useRef } from "react";
import { FaCalendarAlt, FaHospital, FaFileMedical, FaTint } from "react-icons/fa";
import "./styles.css";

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
      <h2>O que é o SDS e como ele ajuda</h2>
      <div className="features-container">
        <div className="feature-card" ref={(el) => (cardsRef.current[0] = el)}>
          <FaCalendarAlt className="icon" />
          <h3>Facilita agendamento de doações</h3>
          <p>Agende doações de sangue de forma rápida e prática, sem filas e com horários disponíveis.</p>
        </div>

        <div className="feature-card" ref={(el) => (cardsRef.current[1] = el)}>
          <FaHospital className="icon" />
          <h3>Conecta hospitais e doadores</h3>
          <p>O SDS aproxima doadores voluntários dos hospitais que mais precisam de ajuda.</p>
        </div>

        <div className="feature-card" ref={(el) => (cardsRef.current[2] = el)}>
          <FaFileMedical className="icon" />
          <h3>Histórico médico digital</h3>
          <p>Acompanhe seu histórico de doações e exames, tudo em um só lugar.</p>
        </div>

        <div className="feature-card" ref={(el) => (cardsRef.current[3] = el)}>
          <FaTint className="icon" />
          <h3>Gestão de estoque de sangue</h3>
          <p>Hospitais têm acesso ao controle do estoque, garantindo distribuição eficiente.</p>
        </div>
      </div>
    </section>
  );
}
