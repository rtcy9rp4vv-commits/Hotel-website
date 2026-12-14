const galerias = {
  "suite-bosque": {
    titulo: "Suite Bosque",
    subtitulo: "$120 / noche · Vista al bosque",
    reservaUrl: "reserva.html?habitacion=Suite%20Bosque",
    fotos: [
      "assets/img/imgBosqueH.jpeg",
      "assets/img/suite-bosque-2.jpg"
    ]
  },
  "bungalow-perezoso": {
    titulo: "Bungalow Perezoso",
    subtitulo: "$160 / noche · Entorno silvestre y privado",
    reservaUrl: "reserva.html?habitacion=Bungalow%20Perezoso",
    fotos: [
      "assets/img/imgPerezosoH.jpeg",
      "assets/img/bungalow-2.jpg"
    ]
  },
  "habitacion-jardin": {
    titulo: "Habitacion Jardin",
    subtitulo: "$95 / noche · Vista hacia el jardín",
    reservaUrl: "reserva.html?habitacion=Habitacion%20Jardin",
    fotos: [
      "assets/img/imgJardinH.jpeg",
      "assets/img/jardin-2.jpg"
    ]
  }
};

const modalFotos = document.getElementById("modalFotos");
const tituloFotos = document.getElementById("tituloFotos");
const subtituloFotos = document.getElementById("subtituloFotos");
const slidesFotos = document.getElementById("slidesFotos");
const btnReservarFotos = document.getElementById("btnReservarFotos");

modalFotos.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;
  const clave = trigger.getAttribute("data-galeria");
  const data = galerias[clave];

  if (!data) return;

  tituloFotos.textContent = data.titulo;
  subtituloFotos.textContent = data.subtitulo;
  btnReservarFotos.href = data.reservaUrl;

  slidesFotos.innerHTML = data.fotos
    .map((ruta, i) => `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <img src="${ruta}" class="d-block w-100" alt="${data.titulo}" style="max-height: 420px; object-fit: cover;">
      </div>
    `)
    .join("");
});