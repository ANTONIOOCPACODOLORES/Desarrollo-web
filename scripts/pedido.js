// Protección: si no hay usuario logueado, regresa al login
if (!localStorage.getItem("usuarioLogueado")) {
  window.location.href = "login.html";
}

document.getElementById("pedidoForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const inputs = document.querySelectorAll("input[type='number']");
  let total = 0;

  inputs.forEach(input => {
    total += parseInt(input.value);
  });

  if (total === 0) {
    alert("Selecciona al menos un producto.");
    return;
  }

  // Guardar el pedido en localStorage para usarlo en pago.html
  const pedido = {
    panDulce: parseInt(document.querySelector('input[name="panDulce"]').value),
    bolillo: parseInt(document.querySelector('input[name="bolillo"]').value),
    pastel: parseInt(document.querySelector('input[name="pastel"]').value)
  };

  localStorage.setItem("pedido", JSON.stringify(pedido));

  // Si todo está bien, pasa a la página de pago
  window.location.href = "pago.html";
});
