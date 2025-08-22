// Loading.js
import React from 'react';
import './styles.css';
import bloodIcon from '../../assets/blood-pressure.png'; // Caminho da imagem enviada

const Loading = () => {
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <img src={bloodIcon} alt="Loading" />
        <p>Carregando o sistema...</p>
      </div>
    </div>
  );
};

export default Loading;
