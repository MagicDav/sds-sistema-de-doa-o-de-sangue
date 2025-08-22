import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import "./styles.css";

export default function ContactoComponente() {
  return (
    <section className="contact-section">
      <div className="container-contacto">
        <h2 className="title">Contacto</h2>
        <p className="subtitle">
          Tens alguma sugestão para melhorar a nossa plataforma?... Envie-nos
          por email esta sugestão!
        </p>

        <div className="grid">
          {/* Info */}
          <div className="info-card">
            <div className="info-item">
              <MapPin className="icon" />
              <div>
                <h3>Localização:</h3>
                <p>Mulenvos-kapalanga | Luanda - Angola</p>
              </div>
            </div>

            <div className="info-item">
              <Mail className="icon" />
              <div>
                <h3>Email:</h3>
                <p>sistemasds@gmail.com</p>
              </div>
            </div>

            <div className="info-item">
              <Phone className="icon" />
              <div>
                <h3>Chamar:</h3>
                <p>+244 940 379 298</p>
              </div>
            </div>

            <div className="map-container">
              <iframe
                title="mapa"
                src="https://www.google.com/maps/embed?pb=!1m18..."
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Formulário */}
          <form className="form">
            <div className="row">
              <input type="text" placeholder="Seu Nome" />
              <input type="email" placeholder="Seu Email" />
            </div>
            <input type="text" placeholder="Assunto" />
            <textarea placeholder="Mensagem" rows="4"></textarea>
            <button type="submit">Enviar</button>
          </form>
        </div>
      </div>
    </section>
  );
}
