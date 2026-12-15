const galerias = {
  "suite-bosque": {
    titulo: "Suite Bosque",
    subtitulo: "$120 / noche · Vista al bosque",
    reservaUrl: "reserva.html",
    fotos: [
      "Assets/img/card-suite-1.jpeg",
      "Assets/img/card-suite-2.jpg",
      "Assets/img/card-suite-3.jpeg",
      "Assets/img/card-suite-4.jpeg"
    ]
  },
  "bungalow-perezoso": {
    titulo: "Bungalow Perezoso",
    subtitulo: "$75 / noche · Entorno silvestre y privado",
    reservaUrl: "reserva.html",
    fotos: [
      "Assets/img/card-bungalow-1.jpeg",
      "Assets/img/card-bungalow-2.jpeg",
      "Assets/img/card-bungalow-3.jpeg",
      "Assets/img/card-bungalow-4.jpeg"
    ]
  },
  "habitacion-jardin": {
    titulo: "Habitación Jardin",
    subtitulo: "$95 / noche · Vista hacia el jardín",
    reservaUrl: "reserva.html",
    fotos: [
      "Assets/img/card-jardin-1.jpeg",
      "Assets/img/card-jardin-2.jpeg",
      "Assets/img/card-jardin-3.jpeg",
      "Assets/img/card-jardin-4.jpeg"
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