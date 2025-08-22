import React, { useEffect, useRef, useState } from "react";
import "./styles.css";
import bgImg from "../../../assets/Image_register.png";

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  const stats = [
    { number: 1200, text: "Pacientes Atendidos" },
    { number: 150, text: "Hospitais Cadastrados" },
    { number: 3500, text: "Doadores Registrados" },
    { number: 5000, text: "Doações Realizadas" },
  ];

  // Detecta quando entra na tela
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("fade-in-visible");
            setStartCount(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Função para animar número
  const AnimatedNumber = ({ target }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (startCount) {
        let start = 0;
        const duration = 2000; // 2 segundos
        const step = Math.ceil(target / (duration / 16));

        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            start = target;
            clearInterval(timer);
          }
          setCount(start);
        }, 16);

        return () => clearInterval(timer);
      }
    }, [startCount, target]);

    return <>{count.toLocaleString()}+</>;
  };

  return (
    <section
      className="stats-section fade-in-start"
      ref={sectionRef}
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="overlay">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <h3>
                <AnimatedNumber target={stat.number} />
              </h3>
              <p>{stat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
