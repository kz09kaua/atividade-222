function Exercicio9() {
  function VerLocal() {
    let analise = {
      id: 1,
      propriedade: { nome: "terra boa", Cidade: "muriae" },
    };
    let info = document.getElementById("info-local");
    info.innerText = `local: ${analise.propriedade.nome},${analise.propriedade.Cidade}`;
  }

  return (
    <div>
      <div
        style={{ padding: "20px", border: "1px solid #ccc", marginTop: "10px" }}
      >
        <h2>relatorio</h2>
        <button onClick={VerLocal}>ver local</button>
        <div
          id="info-local"
          style={{ marginTop: "10px", fontWeight: "bold" }}
        ></div>
      </div>
    </div>
  );
}

export default Exercicio9;
