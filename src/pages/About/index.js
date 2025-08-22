import React, { useEffect, useRef } from "react";
import "./styles.css";
import Features from "../../components/cards/inforSobre";
import PartnerSection from "../../components/cards/ParthenerSection";
import PartnersCarousel from "../../components/cards/Parceiros";
import imgAbout from '../../assets/sobre.jpg'
import imgAboutlogo from '../../assets/blood-pressure.png'
import Newsletter from '../../components/NewsLader'
export default function About() {
  const sectionRef = useRef(null);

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
    <div className="home">
      {/* Container Image*/}
      <div className="slider-container">
        <img src={imgAbout} alt="" />
        <div className="title-container fade-in-start" ref={sectionRef}>
          <h1>Sobre Nós</h1>
          <p>  Se você é responsável por um hospital ou clínica, junte-se à nossa
            rede de gestão inteligente de sangue.
            Garanta maior eficiência, controle e segurança no gerenciamento
            de doações e estoque.
            Solicite agora e transforme a forma como sua instituição cuida da vida.</p>
        </div>
      </div>
      {/* End Container Image */}

      {/* About Sistem */}
      <div className="container-infor" >
        <div className="infor-container">
          <div>
            <div className="img-container">
              <img src={imgAboutlogo} alt="logo_about" />
            </div>  <h3>SDS - Sistemas de gestão de doadores e estoque de Sangue</h3>
            <p>  Se você é responsável por um hospital ou clínica, junte-se à nossa
              rede de gestão inteligente de sangue.
              Garanta maior eficiência, controle e segurança no gerenciamento
              de doações e estoque.
              Solicite agora e transforme a forma como sua instituição cuida da vida.</p>
          </div>
          <div>
            <h3>Objectivo do SDS</h3>
            <p>  Se você é responsável por um hospital ou clínica, junte-se à nossa
              rede de gestão inteligente de sangue.
              Garanta maior eficiência, controle e segurança no gerenciamento
              de doações e estoque.
              Solicite agora e transforme a forma como sua instituição cuida da vida.</p>
          </div>
          <div>
            <h3>Vantagem do SDS na Sociedade </h3>
            <p>  Se você é responsável por um hospital ou clínica, junte-se à nossa
              rede de gestão inteligente de sangue.
              Garanta maior eficiência, controle e segurança no gerenciamento
              de doações e estoque.
              Solicite agora e transforme a forma como sua instituição cuida da vida.</p>
          </div>
        </div>
      </div>
      {/* End About sistem */}
      {/* Section Features */}
      <Features />
      {/* End Features */}
      {/* Section Parceiros */}
      <PartnersCarousel />
      {/* End Parceiros */}
      {/* Section Newsltther */}
      <Newsletter />
      {/* End Newsltther */}
      {/* Section Phathener */}
      <PartnerSection />
      {/* End Phatner */}
    </div>
  );
}
