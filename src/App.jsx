import Header from "./components/Header";
import Card from "./components/Card";
import Lista from "./components/Lista";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const conceitos = [
    "JSX: HTML dentro do JavaScript",
    "Componentes funcionais",
    "Props (dados de pai para filho)",
    "Virtual DOM e reconciliação",
    "Renderização declarativa",
  ];

  return (
    <>
      <Header titulo="Fundamentos de React" />

      <main className="conteudo">
        <section className="cards">
          <Card
            titulo="Componentização"
            descricao="A interface é dividida em blocos reutilizáveis e independentes."
          />
          <Card
            titulo="Props"
            descricao="Dados passados de pai para filho — somente leitura, imutáveis."
          />
          <Card
            titulo="Reatividade"
            descricao="Quando o estado muda, o React atualiza a interface automaticamente."
          />
        </section>

        <Lista titulo="Conceitos estudados" itens={conceitos} />
      </main>

      <Footer texto="Entregável 1 – Desenvolvimento de Interfaces Dinâmicas e Reativas • Semana 08" />
    </>
  );
}

export default App;