import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Exercicio1 from "./componentes/Exercicio1";
import Exercicio2teste from "./componentes/Exercicio2";
import Atividade3 from "./componentes/Exercicio3";
import Exercicio15 from "./componentes/Exercicio1.5";
import Exercicio4 from "./componentes/Exercicio4";
import Exercicio5 from "./componentes/Exercicio5";
import Exercicio6 from "./componentes/Exercicio6";
import Exercicioteste7 from "./componentes/Exercicioteste7";
import ExcericioLista from "./componentes/Exercicio8";
import Exercicio9 from "./componentes/Exercicio9";
import Exercicio10 from "./componentes/Exercicio10";
import Exercicio11 from "./componentes/Exercicio11";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#dbeafe",
        padding: "30px",
      }}
    >
      <div
        style={{
          backgroundColor: "#1e3a8a",
          color: "white",
          padding: "15px",
          textAlign: "center",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <h1>ATIVIDADE SENAI</h1>
        <div
          style={{
            marginTop: "30px",
          }}
        >
          <p>nome: Kauã e Luan</p>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#eafffc",
          padding: "25px",
          borderRadius: "10px",
          border: "1px solid #ccc",
        }}
      >
        <Exercicio1 />
        <Exercicio15 />
        <Exercicio2teste />
        <Atividade3 />
        <Exercicio4 />
        <Exercicio5 />
        <Exercicio6 />
        <Exercicioteste7 />
        <ExcericioLista />
        <Exercicio9 />
        <Exercicio10 />
        <Exercicio11 />
      </div>
    </div>
  );
}

export default App;
