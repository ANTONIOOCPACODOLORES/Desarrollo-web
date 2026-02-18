const btnEditar = document.getElementById("btnEditar");
  const campos = document.querySelectorAll(".perfil-datos strong");

  let editando = false;

  btnEditar.addEventListener("click", (e) => {
    e.preventDefault();
    editando = !editando;

    campos.forEach(campo => {
      campo.contentEditable = editando;
      campo.style.backgroundColor = editando ? "#fff3e6" : "transparent";
      campo.style.padding = editando ? "4px 6px" : "0";
      campo.style.borderRadius = "6px";
    });

    btnEditar.textContent = editando ? "Guardar cambios" : "Editar perfil";
  });

