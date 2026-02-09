function ExcericioLista() {
  function MostrarPrimeiraEntrega() {
    let entrega = [
      "Fazenda Primaveira",
      "Fazenda Sol Nascente",
      "fazenda boa Vista",
    ];
    let campo = document.getElementById("primaveira-entrega");
    campo.innerText = `primaveira-entrega: ${entrega[0]}`;
  }

  return (
    <div
      style={{ padding: "20px", border: "2px solid #ccc", marginTop: "30px" }}
    >
      <h2>Lista de Entregas</h2>
      <button onClick={MostrarPrimeiraEntrega}>Mostrar Primeira</button>
      <div
        id="primaveira-entrega"
        style={{ marginTop: "10px", fontWeight: "bold" }}
      ></div>
    </div>
  );
}

export default ExcericioLista;
