const pedido = JSON.parse(localStorage.getItem("pedido"));

const listaPedido = document.getElementById("listaPedido");
const totalSpan = document.getElementById("total");

let total = 0;

// Precios (puedes cambiarlo)
const precios = {
  panDulce: 15,
  bolillo: 5,
  pastel: 120
};

// Mostrar pedido
if (pedido) {
  if (pedido.panDulce > 0) {
    listaPedido.innerHTML += `<p>Pan dulce x ${pedido.panDulce} = $${pedido.panDulce * precios.panDulce}</p>`;
    total += pedido.panDulce * precios.panDulce;
  }
  if (pedido.bolillo > 0) {
    listaPedido.innerHTML += `<p>Bolillo x ${pedido.bolillo} = $${pedido.bolillo * precios.bolillo}</p>`;
    total += pedido.bolillo * precios.bolillo;
  }
  if (pedido.pastel > 0) {
    listaPedido.innerHTML += `<p>Pastel x ${pedido.pastel} = $${pedido.pastel * precios.pastel}</p>`;
    total += pedido.pastel * precios.pastel;
  }
}

totalSpan.innerText = `$${total}`;

document.getElementById("confirmarPago").addEventListener("click", function(){

  alert("¡Pedido confirmado! Gracias por comprar en nuestra panadería.");

  // 1) Eliminar el pedido guardado
  localStorage.removeItem("pedido");

  // 2) Cerrar sesión (eliminar usuario logueado)
  localStorage.removeItem("usuarioLogueado");

  // 3) Regresar al login
  window.location.href = "/actividad01.html";
});
