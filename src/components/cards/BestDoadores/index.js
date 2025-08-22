import React, { useEffect, useRef } from "react";
import "./styles.css";

// Importa a imagem no topo para evitar problemas no build
import bloodPressureImg from "../../../assets/blood-pressure.png";

const doadores = [
  {
    nome: "João Silva",
    ultimaDoacao: "12/07/2025",
    hospital: "Hospital Central de Luanda",
    totalDoacoes: 8,
    img: bloodPressureImg,
  },
  {
    nome: "Maria Santos",
    ultimaDoacao: "02/06/2025",
    hospital: "Clínica Sagrada Esperança",
    totalDoacoes: 5,
    img: bloodPressureImg,
  },
  {
    nome: "Carlos Domingos",
    ultimaDoacao: "20/05/2025",
    hospital: "Hospital Américo Boavida",
    totalDoacoes: 10,
    img: bloodPressureImg,
  },
  {
    nome: "Ana Paula",
    ultimaDoacao: "10/08/2025",
    hospital: "Hospital Josina Machel",
    totalDoacoes: 7,
    img: bloodPressureImg,
  },
];

export default function DoadoresSection() {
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
            io.unobserve(e.target); // anima só uma vez
          }
        });
      },
      { root: null, threshold: 0.15 }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="doadores-section" ref={sectionRef}>
      <h2 className="section-title fade-item">Nossos Doadores</h2>
      <p className="section-subtitle fade-item">
        Conheça alguns dos heróis que salvam vidas através da doação de sangue.
      </p>

      <div className="doadores-grid">
        {doadores.map((doador, index) => (
          <div key={index} className="doador-card fade-item">
            <img src={doador.img} alt={doador.nome} className="doador-img" />
            <h3 className="doador-nome">{doador.nome}</h3>
            <p><strong>Última Doação:</strong> {doador.ultimaDoacao}</p>
            <p><strong>Hospital:</strong> {doador.hospital}</p>
            <p><strong>Total de Doações:</strong> {doador.totalDoacoes}</p>
          </div>
        ))}
      </div>
    </section>

  );
}
