import React from 'react';

// Componente MainContent: recebe título, descrição e conteúdo aninhado (children).
function MainContent({ titulo, descricao, children }) {
  return (
    <main className="main-content">
      <h1>{titulo}</h1>
      <p>{descricao}</p>
      <div className="content-area">{children}</div>
    </main>
  );
}

// Componente Card: recebe informações por props e conteúdo por children.
function Card({ titulo, descricao, children }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      <div className="card-children">{children}</div>
    </div>
  );
}

// Exportação múltipla dos componentes.
export { MainContent, Card };
