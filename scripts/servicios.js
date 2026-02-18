document.addEventListener("DOMContentLoaded", () => {

const servicios = [
  "Catering",
  "Pasteles personalizados",
  "Eventos",
  "Entregas",
  "Mesa de postres",
  "Pedidos especiales",
  "Decoración temática",
  "Servicio a domicilio"
];

const inputServicios = document.getElementById("busquedaServicios");
const sugerenciasServicios = document.getElementById("sugerenciasServicios");

inputServicios.addEventListener("input", () => {
  const texto = inputServicios.value.toLowerCase();
  sugerenciasServicios.innerHTML = "";

  if (texto === "") {
    sugerenciasServicios.style.display = "none";
    return;
  }

  const resultados = servicios.filter(s =>
    s.toLowerCase().includes(texto)
  );

  resultados.forEach(r => {
    const item = document.createElement("div");
    item.textContent = r;

    item.onclick = () => {
      inputServicios.value = r;
      sugerenciasServicios.style.display = "none";
    };

    sugerenciasServicios.appendChild(item);
  });

  sugerenciasServicios.style.display =
    resultados.length > 0 ? "block" : "none";
});

window.filtrarServicios = function () {
  inputServicios.dispatchEvent(new Event("input"));
};

document.addEventListener("click", e => {
  if (!e.target.closest(".buscador")) {
    sugerenciasServicios.style.display = "none";
  }
});

});
