const form = document.getElementById("formularioContacto");
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let valido = true;

  // Inputs
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const telefono = document.getElementById("telefono");
  const pregunta = document.getElementById("pregunta");
  const clave = document.getElementById("clave");

  // Limpiar errores
  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  // Nombre
  if (nombre.value.trim().length < 5) {
    document.getElementById("error-nombre").textContent =
      "El nombre debe tener al menos 5 caracteres";
    valido = false;
  }

  // Email
  if (!regexEmail.test(email.value.trim())) {
    document.getElementById("error-email").textContent =
      "Ingresa un correo electrónico válido";
    valido = false;
  }

  // Teléfono
  if (!/^[0-9]{10}$/.test(telefono.value.trim())) {
    document.getElementById("error-telefono").textContent =
      "El teléfono debe tener 10 dígitos";
    valido = false;
  }

  // Pregunta
  if (pregunta.value != 12) {
    document.getElementById("error-pregunta").textContent =
      "Respuesta incorrecta";
    valido = false;
  }

  // 🔐 CONTRASEÑA (obligatoria antes de captcha)
  if (clave.value !== "admin123") {
    document.getElementById("error-clave").textContent =
      "Contraseña incorrecta";
    valido = false;
  }

  // 🤖 reCAPTCHA (obligatorio SIEMPRE)
  let captcha = "";
  if (typeof grecaptcha !== "undefined") {
    captcha = grecaptcha.getResponse();
  }

  if (!captcha) {
    document.getElementById("error-captcha").textContent =
      "Confirma que no eres un robot";
    valido = false;
  }

  // 🚫 BLOQUEO TOTAL
  if (!valido) return;

  // ✅ SOLO SI TODO ES CORRECTO
  alert("Formulario enviado correctamente ✅");

  form.reset();
  grecaptcha.reset();

  window.location.href = "../html/favoritos.html";



});
