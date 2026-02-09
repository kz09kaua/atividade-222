function Exercicio11() {
  function realizarCotacao() {
    let valorDigitado = document.getElementById("input-preco").value;

    let cotacao = {
      fornecedor: "AgroTop Distribuidora",
      valorSugerido: valorDigitado,
      status: "Cotação em analise",
    };

    document.getElementById("res-fornecedor").innerText =
      "Fornecedor: " + cotacao.fornecedor;

    document.getElementById("res-valor").innerText =
      "Preço Cotado: R$" + cotacao.valorSugerido;

    document.getElementById("res-status").innerText = cotacao.status;
  }
  return (
    <div
      style={{
        padding: "20px",
        border: "2px solid #2e7d32",
        marginTop: "20px",
      }}
    >
      <h2>Cotação e Compras</h2>
      <input
        id="input-preco"
        type="number"
        placeholder="digite o valor da cotação"
      />

      <button onClick={realizarCotacao}>Registar Cotação</button>

      <div
        style={{
          marginTop: "15px",
          fontWeight: "bold",
          backgroundColor: "#eee",
          padding: "10px",
        }}
      >
        <p id="res-fornecedor"></p>
        <p id="res-valor"></p>
        <p id="res-status" style={{ color: "orange", fontWeight: "bold" }}></p>
      </div>
    </div>
  );
}

export default Exercicio11;
