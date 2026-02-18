const catalogoGrande = [

/* ================= PANADERÍA TRADICIONAL ================= */

{ nombre: "Pan de molde clásico", categoria: "Panadería Tradicional", precio: 40, img:"/img/Pan_de_molde.jpg"},
{ nombre: "Pan de molde integral", categoria: "Panadería Tradicional", precio: 45, img:"/img/Pan_molde_integral.jpg" },
{ nombre: "Pan blanco artesanal", categoria: "Panadería Tradicional", precio: 55, img:"/img/pan_blanco_artesanal.jpg" },
{ nombre: "Pan campesino", categoria: "Panadería Tradicional", precio: 50, img:"/img/campesino_pan.jpg" },
{ nombre: "Bolillo tradicional", categoria: "Panadería Tradicional", precio: 5, img:"/img/bolillo_tradicional.jpg"},
{ nombre: "Telera fresca", categoria: "Panadería Tradicional", precio: 6, img:"/img/telera_tradicional.jpg"},
{ nombre: "Baguette artesanal", categoria: "Panadería Tradicional", precio: 35, img:"/img/baguette_artesanal.jpg" },
{ nombre: "Pan rústico horneado", categoria: "Panadería Tradicional", precio: 20,img:"/img/pan_rustico_artesanal.jpg" },

/* ================= PAN ESPECIAL ================= */

{ nombre: "Pan integral premium", categoria: "Pan Especial", precio: 60, img:"/img/pan_premiun.jpg"},
{ nombre: "Pan sin gluten", categoria: "Pan Especial", precio: 75, img:"/img/pan_sin_gluten.jpg"},
{ nombre: "Pan multigrano", categoria: "Pan Especial", precio: 65, img:"/img/pan_multigrano.jpg"},
{ nombre: "Pan de avena", categoria: "Pan Especial", precio: 58,img:"/img/pan_de_avena.jpg"},
{ nombre: "Pan keto", categoria: "Pan Especial", precio: 85, img:"/img/pan_keto.jpg"},
{ nombre: "Pan alto en fibra", categoria: "Pan Especial", precio: 62, img:"/img/pan_alto_en_fibra.jpg"},

/* ================= PASTELERÍA Y REPOSTERÍA ================= */

{ nombre: "Pastel de chocolate por porción", categoria: "Pastelería", precio: 45, img:"/img/Pastel_chocolate_porcion.jpg" },
{ nombre: "Pastel tres leches por porción", categoria: "Pastelería", precio: 48, img:"/img/Pastel_3Leches_porcion.jpg"},
{ nombre: "Pastel red velvet por porción", categoria: "Pastelería", precio: 50, img:"/img/Pastel_red_velvet_porción.jpg"},
{ nombre: "Pastel de zanahoria por porción", categoria: "Pastelería", precio: 42, img:"/img/paste_zanahoria.jpg"},
{ nombre: "Tarta entera de chocolate", categoria: "Pastelería", precio: 350, img:"/img/Tarta_entera_chocolate.jpg" },
{ nombre: "Tarta entera de frutas", categoria: "Pastelería", precio: 380, img:"/img/Tarta_entera_frutas.jpg"},
{ nombre: "Cheesecake individual", categoria: "Pastelería", precio: 40, img:"/img/Cheesecake_individual.jpg"},
{ nombre: "Flan napolitano individual", categoria: "Pastelería", precio: 30, img:"/img/Flan_napolitano_individual.jpg"},
{ nombre: "Gelatina gourmet", categoria: "Pastelería", precio: 28, img:"/img/Gelatina_gourmet.jpg"},
{ nombre: "Cupcake decorado", categoria: "Pastelería", precio: 25, img:"/img/Cupcake_decorado.jpg"},

/* ================= BOLLERÍA Y DULCES ================= */

{ nombre: "Concha tradicional", categoria: "Bollería y Dulces", precio: 18, img:"/img/concha_tradicional02.jpg" },
{ nombre: "Concha rellena", categoria: "Bollería y Dulces", precio: 25, img:"/img/Conchas_rellenas.jpg" },
{ nombre: "Croissant mantequilla", categoria: "Bollería y Dulces", precio: 22, img:"/img/Croissant_Mantequilla.jpg",  },
{ nombre: "Croissant chocolate", categoria: "Bollería y Dulces", precio: 28,img:"/img/Croissant_chocolate.jpg" },
{ nombre: "Rol de canela clásico", categoria: "Bollería y Dulces", precio: 30, img:"/img/Rol_canela.jpg"},
{ nombre: "Rol glaseado", categoria: "Bollería y Dulces", precio: 32,img:"/img/Rol_glaseado.jpg" },
{ nombre: "Dona glaseada", categoria: "Bollería y Dulces", precio: 20,img:"/img/donas_glaceada.jpg" },
{ nombre: "Dona chocolate", categoria: "Bollería y Dulces", precio: 22, img:"/img/Dona_chocolate.jpg" },
{ nombre: "Oreja dulce", categoria: "Bollería y Dulces", precio: 18, img:"/img/Oreja_Dulce.jpg"},
{ nombre: "Bigote relleno", categoria: "Bollería y Dulces", precio: 26, img:"/img/Bigote_relleno.jpg"},
{ nombre: "Garibaldi", categoria: "Bollería y Dulces", precio: 20, img:"/img/Baribaldy_pan.jpg"},
{ nombre: "Cuerno dulce", categoria: "Bollería y Dulces", precio: 24, img:"/img/Cuerno_dulce.jpg"},

/* ================= PRODUCTOS SALADOS ================= */

{ nombre: "Empanada de pollo", categoria: "Productos Salados", precio: 35, img:"/img/empanada_pollo.jpg" },
{ nombre: "Empanada de carne", categoria: "Productos Salados", precio: 38, img:"/img/empanada_carne.jpg"},
{ nombre: "Empanada hawaiana", categoria: "Productos Salados", precio: 40, img:"/img/empanada_hawaiana.jpg"},
{ nombre: "Sándwich clásico", categoria: "Productos Salados", precio: 50, img:"/img/sandwich_clasico.jpg"},
{ nombre: "Sándwich gourmet", categoria: "Productos Salados", precio: 65, img:"/img/sandwich_gourmet.jpg"},
{ nombre: "Cuernito salado", categoria: "Productos Salados", precio: 30, img:"/img/cuernito_salado.jpg"},
{ nombre: "Panini horneado", categoria: "Productos Salados", precio: 55, img:"/img/panini_horneado.jpg"},

/* ================= PEDIDOS ESPECIALES ================= */

{ nombre: "Tarta cumpleaños personalizada", categoria: "Pedidos Especiales", precio: 600, img:"/img/tarta_cumpleaños_Personalizada.jpg"},
{ nombre: "Tarta premium para boda", categoria: "Pedidos Especiales", precio: 2500, img:"/img/Tarta_Boda.jpg"},
{ nombre: "Desayuno empresarial deluxe", categoria: "Pedidos Especiales", precio: 450, img:"/img/Des_empresarial.jpg"},
{ nombre: "Box desayuno ejecutivo", categoria: "Pedidos Especiales", precio: 380, img:"/img/Des_ejecutivo.jpg"},
{ nombre: "Mesa de postres para evento", categoria: "Pedidos Especiales", precio: 1500 , img:"/img/postres_para_eventos.jpg"}
];

// ===== MOTOR DE BÚSQUEDA =====
const params = new URLSearchParams(window.location.search);
const texto = (params.get("q") || "").toLowerCase();

const contenedor = document.getElementById("resultados");

const filtrados = catalogoGrande.filter(p =>
  p.nombre.toLowerCase().includes(texto) ||
  p.categoria.toLowerCase().includes(texto)
);

if (filtrados.length === 0) {
  contenedor.innerHTML = "<p>No se encontraron resultados</p>";
} else {
  const agrupados = {};

  filtrados.forEach(p => {
    if (!agrupados[p.categoria]) agrupados[p.categoria] = [];
    agrupados[p.categoria].push(p);
  });

  for (let categoria in agrupados) {
    contenedor.innerHTML += `<h2>${categoria}</h2><div class="grid"></div>`;
    const grid = contenedor.lastElementChild;

    agrupados[categoria].forEach(p => {
      grid.innerHTML += `
        <div class="card">
          ${p.img ? `<img src="${p.img}" alt="${p.nombre}">` : ""}
          <h3>${p.nombre}</h3>
          <p class="precio">$${p.precio}</p>
        </div>
      `;
    });
  }
}

