// RF4: Validar y confirmar el pedido
document.getElementById("btn-confirmar").addEventListener("click", function () {
  const nombre = document.getElementById("nombre-cliente").value.trim();
  const mensaje = document.getElementById("mensaje");

  // Validación 1: el nombre no puede estar vacío
  if (nombre === "") {
    mensaje.innerHTML = '<div class="alert alert-warning">Escribe el nombre del cliente.</div>';
    return;
  }

  // Validación 2: debe haber al menos un producto
  if (pedido.length === 0) {
    mensaje.innerHTML = '<div class="alert alert-warning">Agrega al menos un producto.</div>';
    return;
  }

  // Mostrar el resumen antes de confirmar
  let resumen = "Cliente: " + nombre + "\n\n";
  pedido.forEach(function (item) {
    resumen += item.cantidad + " x " + item.nombre + " = " + item.precio * item.cantidad + " Bs\n";
  });
  resumen += "\nTotal a pagar: " + calcularTotal() + " Bs\n\n¿Confirmar el pedido?";

  if (confirm(resumen)) {
    mensaje.innerHTML = '<div class="alert alert-success">¡Pedido registrado correctamente!</div>';

    // RETO 2: generar el comprobante (función de comprobante.js)
    mostrarComprobante(nombre);

    // Vaciar el pedido para el siguiente cliente
    pedido = [];
    actualizarPedido();
    document.getElementById("nombre-cliente").value = "";
  }
});
