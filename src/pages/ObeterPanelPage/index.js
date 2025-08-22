import { useState } from "react";
import "./styles.css";
import video from '../../videoBlod.mp4'
import img from '../../assets/ChatGPT Image 20_08_2025, 17_58_55.png'
export default function PainelPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="painel-container">
      {/* HERO */}
      <div className="hero">
        {/* Thumbnail do vídeo */}
        <div className="video-thumbnail" onClick={() => setIsOpen(true)}>
          <img
            src={img}
            alt="Video Thumbnail"
          />
          <div className="play-button">▶</div>
        </div>

        {/* Texto de Apresentação */}
        <div className="hero-text">
          <h2>Conheça o nosso Painel SDS</h2>
          <p>
            O painel SDS foi desenvolvido para hospitais e clínicas,
            garantindo:
          </p>
          <ul>
            <li>Gestão inteligente de doações de sangue</li>
            <li>Controle de estoque em tempo real</li>
            <li>Integração com agendamentos e histórico médico</li>
            <li>Relatórios detalhados para melhor tomada de decisão</li>
          </ul>
        </div>
      </div>

      {/* FORMULÁRIO */}
      <div className="formulario">
        <h3>Solicite o nosso painel para sua clínica ou hospital</h3>
        <form>
          <input type="text" placeholder="Nome da Empresa" />
          <input type="text" placeholder="Localização" />
          <input type="email" placeholder="Email" />
          <button type="submit">Solicitar Painel</button>
        </form>
      </div>

      {/* MODAL DO VÍDEO */}
      {isOpen && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✖
            </button>
            <iframe
              width="100%"
              height="400"
              src={video}
              title="Apresentação Painel SDS"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
