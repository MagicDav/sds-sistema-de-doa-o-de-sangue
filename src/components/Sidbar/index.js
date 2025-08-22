import React, { useState, useEffect } from "react";
import logo from "../../assets/blood-pressure.png"
import "./styles.css"
import { FaHome, FaInfo, FaNewspaper } from "react-icons/fa";
import { PhoneCall} from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Header Desktop */}
      <header className={scrolled ? "header scrolled" : "header"}>
        <div className="container">
          {/* Logo */}
          <div className="logo">
            <img src={logo} alt="SDS" />
            <span>SDS</span>
          </div>

          {/* Menu Desktop */}
          <nav className="menu-desktop">
            <ul>
              <li><a href="/"> Home</a></li>
              <li><a href="/sobre"> Sobre-nós</a></li>

              <li
                className="dropdown"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <a href=""> Obter - SDS ▾</a>
                <ul className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
                  <li><a href="/obter-panel"> Panel de controle</a></li>
                  <li><a href="#"> Aplicação movel</a></li>
                </ul>
              </li>

              <li><a href="/contactos"> Contacto</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Bottom Tab Mobile */}
      <nav className="bottom-tab">
         <a href="/"><FaHome  style={{ color:'#fff', fontSize: 20,}}   className="icon" /><span>Home</span></a>
        <a href="/sobre"> <FaInfo  style={{ color:'#fff', fontSize: 20,}}   className="icon" /><span>Sobre</span></a>

        <div className="dropdown-mobile">
          <button onClick={() => setDropdownOpen(!dropdownOpen)}>
            <FaNewspaper style={{ color:'#fff', fontSize: 20,}}  className="icon" /><span>Obter-SDS</span>
          </button>
          {dropdownOpen && (
            <div className="dropdown-mobile-menu">
              <a href="/obter-panel"> Panel de controle</a>
              <a href="">Aplicação movel</a>
            </div>
          )}
        </div>

        <a href="/contactos"> <PhoneCall  style={{ color:'#fff', fontSize: 20,}}  className="icon" /><span>Contacto</span></a>
      </nav>
    </>
  );
}
