import React, { useEffect, useRef, useState } from "react";
import "./styles.css";
import localVideo from "../../../../src/videoBlod.mp4"; // seu vídeo local
import localimg from "../../../assets/bloodIcon.jpg"; // seu vídeo loca
export default function PartnerSection() {
  const sectionRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <>
      <section className="partner-section fade-in-start" ref={sectionRef}>
        <div className="partner-content">
          <div className="partner-text">
            <h2>Seja nosso parceiro!</h2>
            <p>
              Se você é responsável por um hospital ou clínica, junte-se à nossa
              rede de gestão inteligente de sangue.  
              Garanta maior eficiência, controle e segurança no gerenciamento
              de doações e estoque.  
              Solicite agora e transforme a forma como sua instituição cuida da vida.
            </p>
            <button className="partner-btn">Solicitar Agora</button>
          </div>

          {/* Thumbnail que abre o modal */}
          <div
            className="partner-video-thumbnail"
            onClick={() => setIsModalOpen(true)}
          >
            <img
              src={localimg}
              alt="Assistir vídeo"
            />
            <span className="play-icon">▶</span>
          </div>
        </div>
      </section>

      {/* Modal de vídeo */}
      {isModalOpen && (
        <div className="video-modal">
          <div className="video-modal-content">
            <button
              className="video-modal-close"
              onClick={() => setIsModalOpen(false)}
            >
              ✖
            </button>
            <video width="100%" height="auto" controls autoPlay>
              <source  src={localVideo}  type="video/mp4" />
              Seu navegador não suporta vídeos HTML5.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
