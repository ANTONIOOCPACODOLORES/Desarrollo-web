document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Simulamos registro correcto
  localStorage.setItem("usuarioLogueado", "true");

  // Redirige al pedido
  window.location.href = "pedido.html";
});
