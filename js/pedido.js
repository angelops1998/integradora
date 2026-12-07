// El pedido es un arreglo de objetos: { id, nombre, precio, cantidad }
// RETO 1: al cargar la página leemos el pedido guardado en localStorage.
// JSON.parse convierte el texto guardado otra vez en un arreglo.
let pedido = JSON.parse(localStorage.getItem("pedido")) || [];

// RF2: Agregar un producto (si ya está, solo sube la cantidad)
function agregarProducto(id) {
  const existente = pedido.find(function (item) {
    return item.id === id;
  });

  if (existente) {
    existente.cantidad++;
  } else {
    const producto = productos.find(function (p) {
      return p.id === id;
    });
    pedido.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: 1
    });
  }

  actualizarPedido();
}

// RF2: Sumar (+1) o restar (-1) cantidad
function cambiarCantidad(id, cambio) {
  const item = pedido.find(function (item) {
    return item.id === id;
  });

  item.cantidad += cambio;

  if (item.cantidad <= 0) {
    eliminarProducto(id);
  } else {
    actualizarPedido();
  }
}

// RF2: Eliminar un producto del pedido
function eliminarProducto(id) {
  pedido = pedido.filter(function (item) {
    return item.id !== id;
  });
  actualizarPedido();
}

// RF3: Calcular el total en Bs
function calcularTotal() {
  let total = 0;
  pedido.forEach(function (item) {
    total += item.precio * item.cantidad;
  });
  return total;
}

// Dibuja la lista del pedido y actualiza los totales
function actualizarPedido() {
  const lista = document.getElementById("lista-pedido");
  lista.innerHTML = "";

  if (pedido.length === 0) {
    lista.innerHTML = '<li class="list-group-item text-muted">Aún no agregaste productos</li>';
  }

  let cantidadTotal = 0;

  pedido.forEach(function (item) {
    cantidadTotal += item.cantidad;

    lista.innerHTML += `
      <li class="list-group-item">
        <div class="d-flex justify-content-between">
          <span>${item.nombre}</span>
          <span>${item.precio * item.cantidad} Bs</span>
        </div>
        <div class="mt-2">
          <button class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad(${item.id}, -1)">-</button>
          <span class="mx-2">${item.cantidad}</span>
          <button class="btn btn-sm btn-outline-secondary" onclick="cambiarCantidad(${item.id}, 1)">+</button>
          <button class="btn btn-sm btn-outline-danger float-end" onclick="eliminarProducto(${item.id})">Eliminar</button>
        </div>
      </li>
    `;
  });

  // RF3: mostrar los cálculos
  const total = calcularTotal();
  document.getElementById("cantidad-total").textContent = cantidadTotal;
  document.getElementById("subtotal").textContent = total;
  document.getElementById("total").textContent = total;

  // RETO 1: guardar el pedido. JSON.stringify convierte el arreglo en texto.
  localStorage.setItem("pedido", JSON.stringify(pedido));
}

actualizarPedido();
