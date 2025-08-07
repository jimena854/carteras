let carrito = [];
let carritoVisible = false;

function addToCart(nombre, precio) {
  const producto = carrito.find(item => item.nombre === nombre);
  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  const lista = document.getElementById('cart-items');
  const total = document.getElementById('cart-total');
  const contador = document.getElementById('cart-count');

  lista.innerHTML = '';
  let totalCompra = 0;
  let cantidadTotal = 0;

  carrito.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${item.nombre} x${item.cantidad}
      <button onclick="eliminarDelCarrito('${item.nombre}')">❌</button>
    `;
    lista.appendChild(li);
    totalCompra += item.precio * item.cantidad;
    cantidadTotal += item.cantidad;
  });

  total.textContent = totalCompra;
  contador.textContent = cantidadTotal;
  actualizarBotonWhatsAppFinal(carrito);
 {
  const total = carrito.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);

  if (carrito.length === 0) {
    document.getElementById("whatsapp-btn-container").style.display = "none";
    return;
  }

  let mensaje = "Hola, quiero comprar las siguientes carteras:%0A";

  carrito.forEach((prod) => {
    mensaje += `👜 ${prod.nombre} x${prod.cantidad} - $${prod.precio * prod.cantidad}%0A`;
  });

  mensaje += `--------------------%0ATotal: $${total}`;

  const numero = "5493815904799"; // <-- REEMPLAZÁ este número por el tuyo (sin espacios)
  const enlace = `https://wa.me/${numero}?text=${mensaje}`;

  const link = document.getElementById("whatsapp-link");
  link.href = enlace;

  document.getElementById("whatsapp-btn-container").style.display = "block";
}
function actualizarBotonWhatsAppFinal(carrito) {
  const total = carrito.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);

  if (carrito.length === 0) {
    document.getElementById("whatsapp-finalizar-container").style.display = "none";
    return;
  }

  let mensaje = "Hola, quiero comprar estas carteras:%0A";

  carrito.forEach((producto) => {
    mensaje += `👜 ${producto.nombre} x${producto.cantidad} - $${producto.precio * producto.cantidad}%0A`;
  });

  mensaje += `--------------------%0ATotal: $${total}`;

  const numero = "5493815904799"; // ⚠️ Reemplazá con tu número de WhatsApp
  const link = `https://wa.me/${numero}?text=${mensaje}`;

  const boton = document.getElementById("whatsapp-finalizar");
  boton.href = link;
  document.getElementById("whatsapp-finalizar-container").style.display = "block";
}


}

function eliminarDelCarrito(nombre) {
  carrito = carrito.filter(item => item.nombre !== nombre);
  actualizarCarrito();
}

function toggleCart() {
  const carritoDiv = document.getElementById('carrito');
  carritoVisible = !carritoVisible;
  carritoDiv.classList.toggle('oculto', !carritoVisible);
}
