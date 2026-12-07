// RF1: Mostrar el catálogo de productos como tarjetas (Cards)
function mostrarCatalogo() {
  const catalogo = document.getElementById("catalogo");
  catalogo.innerHTML = "";

  productos.forEach(function (producto) {
    catalogo.innerHTML += `
      <div class="col-sm-6 col-md-4 mb-3">
        <div class="card h-100 producto">
          <div class="card-body d-flex flex-column">
            <span class="badge bg-secondary align-self-start mb-2">${producto.categoria}</span>
            <h3 class="h6">${producto.nombre}</h3>
            <p class="fs-5 fw-bold">${producto.precio} Bs</p>
            <button class="btn btn-primary mt-auto" onclick="agregarProducto(${producto.id})">
              Agregar
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

mostrarCatalogo();