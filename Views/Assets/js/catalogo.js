const galerias = {
  "suite-bosque": {
    titulo: "Suite Bosque",
    subtitulo: "$120 / noche · Vista al bosque",
    reservaUrl: "reserva.html?habitacion=Suite%20Bosque",
    fotos: [
      "Assets/img/card-SuiteInterior.jpg",
      "Assets/img/suite-bosque-2.jpg"
    ]
  },
  "bungalow-perezoso": {
    titulo: "Bungalow Perezoso",
    subtitulo: "$75 / noche · Entorno silvestre y privado",
    reservaUrl: "reserva.html?habitacion=Bungalow%20Perezoso",
    fotos: [
      "Assets/img/card-bongalow.jpg",
      "Assets/img/card-bongExterior.jpg"
    ]
  },
  "habitacion-jardin": {
    titulo: "Habitación Jardin",
    subtitulo: "$95 / noche · Vista hacia el jardín",
    reservaUrl: "reserva.html?habitacion=Habitacion%20Jardin",
    fotos: [
      "Assets/img/card-jardinI.jpeg",
      "Assets/img/jardin-2.jpg"
    ]
  }
};

const modalFotos = document.getElementById("modalFotos");
const tituloModal = document.getElementById("tituloModal");
const subtituloModal = document.getElementById("subtituloModal");
const slidesModal = document.getElementById("slidesModal");
const btnReservarModal = document.getElementById("btnReservarModal");

modalFotos.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;

  const clave = trigger.getAttribute("data-galeria");
  const data = galerias[clave];
  if (!data) return;

  tituloModal.textContent = data.titulo;
  subtituloModal.textContent = data.subtitulo;
  btnReservarModal.href = data.reservaUrl;

  slidesModal.innerHTML = data.fotos
    .map((ruta, i) => `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <img src="${ruta}" class="d-block w-100" alt="${data.titulo}" style="max-height: 420px; object-fit: cover;">
      </div>
    `)
    .join("");
});