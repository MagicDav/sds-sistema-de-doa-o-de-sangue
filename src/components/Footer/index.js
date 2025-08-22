import React, { useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import "./styles.css";

export default function Footer() {
  const footerRef = useRef(null);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="footer fade-in-start" ref={footerRef}>
      <div className="footer-container">
        
        {/* Logo e Descrição */}
        <div className="footer-about">
          <h2>SDS - Sistema de Gestão de doadores e estoque de Sangue</h2>
          <p>
            Plataforma inteligente para gestão de doações de sangue, 
            controle de estoque e apoio a hospitais e clínicas.
          </p>
        </div>

        {/* Links úteis */}
        <div className="footer-links">
          <h3>Links Rápidos</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Sobre-nós</a></li>
            <li><a href="#partners">Notícias</a></li>
            <li><a href="#contact">Contato</a></li>
          </ul>
        </div>

        {/* Contato */}
        <div className="footer-contact">
          <h3>Contato</h3>
          <p>Email: sistemasds@gmail.com</p>
          <p>Telefone: +244 940 379 298</p>
          <p>Luanda - Angola</p>
        </div>

        {/* Redes Sociais */}
        <div className="footer-social">
          <h3>Redes Sociais</h3>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} SDS - Todos os direitos reservados. desenvolvido por Dev Mágico</p>
      </div>
    </footer>
  );
}
