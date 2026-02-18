// BASE GLOBAL DE DATOS
const datosGlobales = [
  { nombre: "Pan dulce", url: "/html/productos.html" },
  { nombre: "Conchas", url: "/html/productos.html" },
  { nombre: "Bolillo", url: "/html/productos.html" },
  { nombre: "Galletas", url: "/html/productos.html" },

  { nombre: "Catering", url: "/html/servicios.html" },
  { nombre: "Eventos", url: "/html/servicios.html" },
  { nombre: "Entregas", url: "/html/servicios.html" },

  { nombre: "Historia", url: "/html/historia.html" },
  { nombre: "Contacto", url: "/html/contacto.html" },
  { nombre: "Ventas", url: "/html/ventas.html" }
];

const input = document.getElementById("busquedaGlobal");
const sugerencias = document.getElementById("sugerenciasGlobal");

input.addEventListener("input", () => {
  const texto = input.value.toLowerCase();
  sugerencias.innerHTML = "";

  if (texto === "") {
    sugerencias.style.display = "none";
    return;
  }

  const resultados = datosGlobales.filter(d =>
    d.nombre.toLowerCase().includes(texto)
  );

  resultados.forEach(r => {
    const item = document.createElement("div");
    item.textContent = r.nombre;

    item.onclick = () => {
      window.location.href = r.url; // redirige
    };

    sugerencias.appendChild(item);
  });

  sugerencias.style.display =
    resultados.length > 0 ? "block" : "none";
});

// cerrar sugerencias al hacer clic fuera
document.addEventListener("click", e => {
  if (!e.target.closest(".buscador")) {
    sugerencias.style.display = "none";
  }
});
