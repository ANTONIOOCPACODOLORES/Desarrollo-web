const productos = [
  "Pan dulce",
  "Conchas",
  "Bolillo",
  "Paste de chocolate",
  "Galletas",
  "Pan integral",
  "Roles de canela",
  "Donas"
];

const input = document.getElementById("busqueda");
const sugerencias = document.getElementById("sugerencias");

input.addEventListener("input", () => {
  const texto = input.value.toLowerCase();
  sugerencias.innerHTML = "";

  if (texto === "") {
    sugerencias.style.display = "none";
    return;
  }

  const resultados = productos.filter(p =>
    p.toLowerCase().includes(texto)
  );

  resultados.forEach(r => {
    const item = document.createElement("div");
    item.textContent = r;

    item.onclick = () => {
      input.value = r;
      sugerencias.style.display = "none";
    };

    sugerencias.appendChild(item);
  });

  sugerencias.style.display =
    resultados.length > 0 ? "block" : "none";
});

/* cerrar sugerencias al hacer clic fuera */
document.addEventListener("click", e => {
  if (!e.target.closest(".buscador")) {
    sugerencias.style.display = "none";
  }
});



document.getElementById("btn-search").addEventListener("click", () => {
  const texto = document.getElementById("busqueda").value.trim();

  if (texto !== "") {
    window.location.href = `resultados.html?q=${encodeURIComponent(texto)}`;
  }
});
