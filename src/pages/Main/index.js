import React from "react";
import "./styles.css";
import SliderShow from "../../components/sliderShow/index";
import Features from "../../components/cards/infor";
import BestDoadores from "../../components/cards/BestDoadores";
import HospitalDestaque from "../../components/cards/Hospital";
import AboutSystem from "../../components/cards/ABoutSystem";
import StatsSection from "../../components/cards/TotalR";
import PartnerSection from "../../components/cards/ParthenerSection";
import PartnersCarousel from "../../components/cards/Parceiros";
import Newsletter from '../../components/NewsLader'
export default function Home() {
  return (
    <div className="home">
      {/* Slider */}
      <SliderShow />
      {/* End Slider */}
      {/* About Features */}
      <AboutSystem />
      {/* End About Features */}
      {/* Section Features */}
      <Features />
      {/* End Features */}
      {/* Section Noticias 
      <NoticiasSection />
      {/* End Noticias */}
      <div>
        {/* Section Best doadors */}
        <HospitalDestaque />
        {/* End Section Best doadors */}
      </div>
      {/* Section Status */}
      <StatsSection />
      {/* End status */}

      <div>
        {/* Section Best doadors */}
        <BestDoadores />
        {/* End Section Best doadors */}
      </div>
      {/* Section Parceiros */}
      <PartnersCarousel />
      {/* End Parceiros */}
      {/* Section Newslatter */}
      <Newsletter/>
      {/* End  Newslatter */}
      {/* Section Phathener */}
      <PartnerSection />
      {/* End Phatner */}
    </div>
  );
}
