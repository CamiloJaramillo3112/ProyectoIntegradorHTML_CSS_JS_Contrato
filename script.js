document.getElementById("contratoForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const id = document.getElementById("idContrato").value;
  const inicio = document.getElementById("fechaInicio").value;
  const fin = document.getElementById("fechaFin").value;
  const tipo = document.getElementById("tipoContrato").value;

  const li = document.createElement("li");
  li.textContent = `Contrato ${id}: ${tipo} (Inicio: ${inicio}, Fin: ${fin})`;

  document.getElementById("contratosList").appendChild(li);
  this.reset();
});
