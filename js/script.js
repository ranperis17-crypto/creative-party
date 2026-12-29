document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formRegistro");
  if (!form) return;

  const fecha = document.getElementById("fecha");
  if (fecha) {
    const hoy = new Date();
    const local = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000)
      .toISOString().split("T")[0];
    fecha.min = local;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const telefono = document.getElementById("telefono");
    telefono.setCustomValidity(/^[0-9]{10}$/.test(telefono.value) ? "" : "Escribe 10 dígitos.");
    form.classList.add("was-validated");

    const mensaje = document.getElementById("mensajeRegistro");
    if (!form.checkValidity()) {
      mensaje.className = "mt-3 alert alert-danger";
      mensaje.textContent = "Revisa los campos señalados. Hay información pendiente o incorrecta.";
      return;
    }

    mensaje.className = "mt-3 alert alert-success";
    mensaje.textContent = "¡Formulario validado! Esta es una demostración: los datos no se guardaron ni se enviaron a una base de datos.";
    form.reset();
    form.classList.remove("was-validated");
    fecha.min = new Date().toISOString().split("T")[0];
  });
});
