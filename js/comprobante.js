// RETO 2: Generar el comprobante del pedido
function mostrarComprobante(nombre) {
  const comprobante = document.getElementById("comprobante");
  const fecha = new Date().toLocaleString();

  let filas = "";
  pedido.forEach(function (item) {
    filas += `
      <tr>
        <td>${item.nombre}</td>
        <td>${item.cantidad}</td>
        <td>${item.precio} Bs</td>
        <td>${item.precio * item.cantidad} Bs</td>
      </tr>
    `;
  });

  comprobante.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h2 class="h4 text-center">Comprobante de pedido</h2>
        <p class="text-center text-muted">Cafetería Universitaria - ${fecha}</p>
        <p>Cliente: <strong id="comprobante-nombre"></strong></p>

        <table class="table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Precio unitario</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>${filas}</tbody>
        </table>

        <p class="text-end fs-5">Total a pagar: <strong>${calcularTotal()} Bs</strong></p>

        <div class="text-center no-imprimir">
          <button class="btn btn-primary" onclick="window.print()">Imprimir</button>
          <button class="btn btn-outline-secondary" onclick="cerrarComprobante()">Cerrar</button>
        </div>
      </div>
    </div>
  `;

  // textContent para que el nombre se muestre como texto, no como HTML
  document.getElementById("comprobante-nombre").textContent = nombre;

  comprobante.classList.remove("d-none");
  comprobante.scrollIntoView({ behavior: "smooth" });
}

function cerrarComprobante() {
  document.getElementById("comprobante").classList.add("d-none");
}