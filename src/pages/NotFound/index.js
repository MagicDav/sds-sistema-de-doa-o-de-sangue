// PaginaNaoEncontrada.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';
import './styles.css';

const PaginaNaoEncontrada = () => {
  return (
    <div className="notfound-container">
      <FaExclamationTriangle className="notfound-icon" />
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>A página que procuras não existe ou foi movida.</p>
      <Link to="/" className="notfound-voltar">Voltar para o início</Link>
    </div>
  );
};

export default PaginaNaoEncontrada;
