import React, { useEffect, useRef } from "react";
import "./styles.css";

// Importa a imagem no topo para evitar problemas no build
import bloodPressureImg from "../../../assets/1 (1).jpg";
import bloodPressureImg2 from "../../../assets/1 (5).jpg";
import bloodPressureImg1 from "../../../assets/1 (4).jpg";
import bloodPressureImg3 from "../../../assets/1 (2).jpg";

const doadores = [
  {
    ultimaDoacao: "Conheça alguns dos hospital que salvam vidas usando o SDS para gestão de doadores para doação de sangue",
    hospital: "Hospital Central de Luanda",
    totalDoacoes: 8,
    img: bloodPressureImg1,
  },
  {
    ultimaDoacao: "Conheça alguns dos hospital que salvam vidas usando o SDS para gestão de doadores para doação de sangue",
    hospital: "Clínica Sagrada Esperança",
    totalDoacoes: 5,
    img: bloodPressureImg2,
  },
  {
    ultimaDoacao: "Conheça alguns dos hospital que salvam vidas usando o SDS para gestão de doadores para doação de sangue",
    hospital: "Hospital Américo Boavida",
    totalDoacoes: 10,
    img: bloodPressureImg3,
  },
  {
    ultimaDoacao: "Conheça alguns dos hospital que salvam vidas usando o SDS para gestão de doadores para doação de sangue",
    hospital: "Hospital Josina Machel",
    totalDoacoes: 7,
    img: bloodPressureImg,
  },
];

export default function HospitalDestaque() {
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
      <h2 className="section-title fade-item">Hospital em Destaque</h2>
      <p className="section-subtitle fade-item">
        Conheça alguns dos hospital que salvam vidas usando o SDS para gestão de doadores para doação de sangue.
      </p>

      <div className="doadores-grid">
        {doadores.map((doador, index) => (
          <div key={index} className="doador-card fade-item">
            <img src={doador.img} alt={doador.nome} className="hospital-img" />
            <h3>{doador.hospital}</h3>
            <p style={{fontSize: 12,}}>{doador.ultimaDoacao}</p>
            <p style={{fontSize: 10, fontWeight:'bold'}}>Total de Doações:{doador.totalDoacoes}</p>
          </div>
        ))}
      </div>
    </section>

  );
}
