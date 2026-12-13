//elementos del formulario
const habitacion = document.getElementById("habitacion");
const llegada = document.getElementById("llegada");
const salida = document.getElementById("salida");
const huespedes = document.getElementById("huespedes");
const formReserva = document.getElementById("formReserva");

const precioNoche = document.getElementById("precioNoche");
const detalleNoches = document.getElementById("detalle Noches");
const detalleTotal = document.getElementById("detalle Total");
const mensaje = document.getElementById("mensaje");

//fechas y limpieza
const limpieza = 25;
const hoy = new Date().toISOString().split("T")[0];
llegada.min = hoy;
salida.min = hoy;

//calcular reserva
function calcular() {
  const precio = Number(habitacion.value);
  precioNoche.textContent = "$" + precio + " por noche";

  if (llegada.value) {
    salida.min = llegada.value;
  }

  let noches = 0;
  if (llegada.value && salida.value) {
    const f1 = new Date(llegada.value);
    const f2 = new Date(salida.value);
    if (f2 > f1) {
      noches = Math.round((f2 - f1) / (1000 * 60 * 60 * 24));
    }
  }

  const subtotal = precio * noches;
  const total = noches > 0 ? subtotal + limpieza : 0;

  detalleNoches.textContent =
    "$" + precio + " x " + noches + " noches = $" + subtotal;
  detalleTotal.textContent = "Total: $" + total;

  return { noches, total };
}

//eventos
habitacion.addEventListener("change", calcular);
llegada.addEventListener("change", calcular);
salida.addEventListener("change", calcular);

//envio del formulario
formReserva.addEventListener("submit", function (e) {
  e.preventDefault();
  const datos = calcular();
  const nombreHab = habitacion.options[habitacion.selectedIndex].dataset.nombre;

  if (datos.noches <= 0) {
    mensaje.textContent =
      "Revisa las fechas: la salida debe ser después de la llegada.";
    return;
  }

  mensaje.textContent =
    "Listo: " +
    nombreHab +
    " para " +
    huespedes.value +
    " huéspedes (" +
    datos.noches +
    " noches). Total: $" +
    datos.total;
});
