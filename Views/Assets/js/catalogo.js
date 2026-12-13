

document.addEventListener("DOMContentLoaded", function () {
  const filtroTipo = document.getElementById("filtroTipo");
  const filtroPrecio = document.getElementById("filtroPrecio");
  const btnLimpiar = document.getElementById("btnLimpiarFiltros");
  const items = document.querySelectorAll(".habitacion-item");
  const sinResultados = document.getElementById("sinResultados");

  const galerias = {
    "suite-bosque": {
      titulo: "Suite Bosque",
      subtitulo: "$120 por noche",
      fotos: [
        {
          src: "assets/images/card-habitaciones.jpg",
          alt: "Suite Bosque"
        },
        {
          src: "assets/img/historia.jpeg",
          alt: "Entorno natural cercano a Suite Bosque"
        }
      ]
    },
    "bungalow-perezoso": {
      titulo: "Bungalow Perezoso",
      subtitulo: "$160 por noche",
      fotos: [
        {
          src: "Assets/img/card-servicios-1.jpg",
          alt: "Bungalow Perezoso"
        },
        {
          src: "assets/img/historia.jpeg",
          alt: "Entorno natural cercano a Bungalow Perezoso"
        }
      ]
    },
    "habitacion-jardin": {
      titulo: "Habitacion Jardin",
      subtitulo: "$95 por noche",
      fotos: [
        {
          src: "assets/images/card-contacto.jpg",
          alt: "Habitacion Jardin"
        },
        {
          src: "assets/img/historia.jpeg",
          alt: "Entorno natural cercano a Habitacion Jardin"
        }
      ]
    }
  };

  function aplicarFiltros() {
    const tipoSeleccionado = filtroTipo.value;
    const precioMaximo = filtroPrecio.value;
    let visibles = 0;

    items.forEach((item) => {
      const tipoItem = item.dataset.tipo;
      const precioItem = Number(item.dataset.precio);

      const coincideTipo =
        tipoSeleccionado === "todos" || tipoItem === tipoSeleccionado;
      const coincidePrecio =
        precioMaximo === "todos" || precioItem <= Number(precioMaximo);

      if (coincideTipo && coincidePrecio) {
        item.classList.remove("d-none");
        visibles++;
      } else {
        item.classList.add("d-none");
      }
    });

    sinResultados.classList.toggle("d-none", visibles > 0);
  }

  filtroTipo.addEventListener("change", aplicarFiltros);
  filtroPrecio.addEventListener("change", aplicarFiltros);

  btnLimpiar.addEventListener("click", function () {
    filtroTipo.value = "todos";
    filtroPrecio.value = "todos";
    aplicarFiltros();
  });

  const modalGaleria = document.getElementById("modalGaleria");
  const modalTitulo = document.getElementById("modalGaleriaTitulo");
  const modalSubtitulo = document.getElementById("modalGaleriaSubtitulo");
  const carruselSlides = document.getElementById("carruselModalSlides");
  const modalBtnReservar = document.getElementById("modalBtnReservar");

  function cargarGaleria(clave) {
    const datos = galerias[clave];
    if (!datos) return;

    modalTitulo.textContent = datos.titulo;
    modalSubtitulo.textContent = datos.subtitulo;
    modalBtnReservar.textContent = "Reservar";
    modalBtnReservar.href =
      "reserva.html?habitacion=" + encodeURIComponent(datos.titulo);

    carruselSlides.innerHTML = datos.fotos
      .map(
        (foto, index) => `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
          <img
            src="${foto.src}"
            class="d-block w-100 imagen-modal-galeria"
            alt="${foto.alt}"
          />
        </div>
      `
      )
      .join("");
  }

  modalGaleria.addEventListener("show.bs.modal", function (event) {
    const disparador = event.relatedTarget;
    const clave = disparador ? disparador.getAttribute("data-galeria") : null;
    if (clave) cargarGaleria(clave);
  });

  document.querySelectorAll("img[data-galeria]").forEach((img) => {
    img.addEventListener("click", function () {
      const clave = this.getAttribute("data-galeria");
      cargarGaleria(clave);
      const instanciaModal = bootstrap.Modal.getOrCreateInstance(modalGaleria);
      instanciaModal.show();
    });
  });
});