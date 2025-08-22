import React, { useEffect, useRef } from "react";
import "./styles.css";
import img1 from '../../../assets/Image_register.png'

// Exemplo de dados (no futuro pode vir da API)
const noticias = [
  {
    hospital: "Hospital Central de Luanda",
    titulo: "Campanha de Doação de Sangue",
    descricao: "O hospital realiza uma grande campanha de doação de sangue no dia 25 de Agosto para ajudar a reforçar o estoque nacional.",
    img: img1,
  },
  {
    hospital: "Clínica Sagrada Esperança",
    titulo: "Palestra sobre Saúde",
    descricao: "Evento especial para conscientização sobre prevenção de doenças cardiovasculares, aberto à comunidade.",
    img: img1,
  },
  {
    hospital: "Hospital Josina Machel",
    titulo: "Semana da Saúde",
    descricao: "Diversos atendimentos gratuitos e palestras educativas serão realizados durante toda a semana.",
    img: img1,
  },
];

export default function NoticiasSection() {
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
      { threshold: 0.15 }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="noticias-section" ref={sectionRef}>
      <div className="container">
        <h2 className="noticias-title fade-item">Últimas Notícias</h2>
        <p className="noticias-subtitle fade-item">
          Fique por dentro dos eventos e campanhas realizadas pelos hospitais.
        </p>

        <div className="noticias-grid">
          {noticias.map((noticia, index) => (
            <div
              className="noticia-card fade-item"
              key={index}
              style={{ transitionDelay: `${100 + index * 120}ms` }}
            >
              <img src={noticia.img} alt={noticia.titulo} className="noticia-img" />
              <div className="noticia-content">
                <h3 className="noticia-hospital">{noticia.hospital}</h3>
                <h4 className="noticia-titulo">{noticia.titulo}</h4>
                <p className="noticia-descricao">{noticia.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
