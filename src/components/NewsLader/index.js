// src/components/cards/Newsletter/index.jsx
import React, { useEffect, useRef } from "react";
import "./styles.css";
import bgImg from "../../assets/1 (5).jpg"; // sua imagem de fundo

export default function Newsletter() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const items = root.querySelectorAll(".fade-item");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("fade-show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      className="newsletter-section"
      ref={sectionRef}
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="section-overlay"></div>
      <div className="newsletter-container fade-item">
        <h2 className="newsletter-title">Subscreva-se na nossa plataforma</h2>
        <p className="newsletter-subtitle">
          Receba notificações sobre eventos, campanhas e atualizações do sistema.
        </p>

        <form className="newsletter-form">
          <input
            type="text"
            placeholder="Seu Nome"
            className="newsletter-input"
            required
          />
          <input
            type="email"
            placeholder="Seu Email"
            className="newsletter-input"
            required
          />
          <input
            type="text"
            placeholder="Assunto"
            className="newsletter-input"
            required
          />
          <button type="submit" className="newsletter-btn">
            Subscrever
          </button>
        </form>
      </div>
    </section>
  );
}
