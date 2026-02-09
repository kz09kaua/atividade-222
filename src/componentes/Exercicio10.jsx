function Exercicio10() {
  function verificarEstoque() {
    let item = {
      nome: "Produto A",
      quantidade: 5,
    };
    let caixa = document.getElementById("Estoque-estatus");
    if (item.quantidade > 0) {
      caixa.innerText = `Estoque disponivel: ${item.quantidade} unidades`;
      caixa.style.color = "green";
    } else {
      caixa.innerText = "produto esgotado";
      caixa.style.color = "red";
    }
  }
  return (
    <div>
      <div
        style={{ padding: "20px", border: "1px solid #ccc", marginTop: "10px" }}
      >
        <h2>relatorio</h2>
        <button onClick={verificarEstoque}>conferir Estoque</button>
        <div
          id="Estoque-estatus"
          style={{ marginTop: "10px", fontWeight: "bold" }}
        ></div>
      </div>
    </div>
  );
}

export default Exercicio10;
