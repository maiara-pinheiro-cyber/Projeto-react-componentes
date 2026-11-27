import React from 'react';
import { MainContent, Card } from './components/Components';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Meu Projeto React</h1>
        <p>Aprendendo componentes, props e children</p>
      </header>

      <MainContent
        titulo="Bem-vindo ao meu projeto!"
        descricao="Este projeto demonstra como utilizar componentes reutilizáveis no React."
      >
        <Card
          titulo="Componente React"
          descricao="Os componentes permitem dividir a interface em partes menores e reutilizáveis."
        >
          <p>Este texto foi inserido utilizando props.children.</p>
        </Card>

        <Card
          titulo="Utilizando Props"
          descricao="As props permitem enviar informações de um componente pai para um componente filho."
        >
          <button className="card-button" type="button">Saiba mais</button>
        </Card>

        <Card
          titulo="Exportação Múltipla"
          descricao="Podemos exportar vários componentes de um único arquivo."
        >
          <span className="tag">React</span>
          <span className="tag">JavaScript</span>
        </Card>
      </MainContent>

      <footer className="footer">
        <p>Projeto desenvolvido para praticar React.</p>
      </footer>
    </div>
  );
}

export default App;
