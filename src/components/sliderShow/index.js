import React, { useState, useEffect } from "react";
import "./styles.css";

export default function SliderShow() {
  const slides = [
    {
      image: require("../../assets/Image_register.png"),
      title: "Conectando Doadores e Hospitais",
      description: "O SDS facilita a comunicação entre doadores de sangue e unidades hospitalares."
    },
    {
      image: require("../../assets/Image_register.png"),
      title: "Tecnologia a Serviço da Vida",
      description: "Utilize nossa plataforma para agendar doações e salvar vidas de forma prática."
    },
    {
      image: require("../../assets/sobre.jpg"),
      title: "Segurança e Rapidez",
      description: "Gerencie dados de saúde com segurança e rapidez através do SDS."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [textAnimation, setTextAnimation] = useState(false);

  // Função próxima imagem
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  // Função imagem anterior
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Troca automática a cada 4 segundos
  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // Animação do texto quando o slide muda
  useEffect(() => {
    setTextAnimation(true);
    const timeout = setTimeout(() => setTextAnimation(false), 800);
    return () => clearTimeout(timeout);
  }, [currentIndex]);

  return (
    <div className="slider-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-overlay">
            <div className={`slide-text ${textAnimation ? "animate" : ""}`}>
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Botões de navegação */}
      <button className="nav-btn prev" onClick={prevSlide}>❮</button>
      <button className="nav-btn next" onClick={nextSlide}>❯</button>

      {/* Indicadores */}
      <div className="indicators">
        {slides.map((_, index) => (
          <span
            key={index}
            className={index === currentIndex ? "active" : ""}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}
