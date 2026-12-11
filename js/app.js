const TELEFONO_TIENDA = "573001234567";
const STORAGE_KEY = "livinex_carrito";

const IMG_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="#e6efe8"/><text x="150" y="160" font-family="Georgia,serif" font-size="26" fill="#1f4d36" text-anchor="middle">Naturlab</text></svg>'
  );

function cargarCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(datos) ? datos : [];
  } catch (error) {
    return [];
  }
}

let carrito = cargarCarrito();

// Referencias del DOM
const gridProductos = document.getElementById("gridProductos");
const filtrosContainer = document.getElementById("filtrosContainer");
const contadorCarrito = document.getElementById("contadorCarrito");
const contadorDrawer = document.getElementById("contadorDrawer");
const cartItemsContainer = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartFooter = document.getElementById("cartFooter");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const btnAbrirCarrito = document.getElementById("btnAbrirCarrito");
const btnCerrarCarrito = document.getElementById("btnCerrarCarrito");
const checkoutForm = document.getElementById("checkoutForm");

function formatearPrecio(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

function guardarCarrito() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  actualizarUI();
}

function renderizarProductos(filtro = "todos") {
  if (!gridProductos) return;

  const filtrados = productos.filter((prod) => {
    if (filtro === "todos") return true;
    if (filtro === "stevia") return prod.stevia === true;
    return prod.categoria === filtro;
  });

  gridProductos.innerHTML = filtrados
    .map((prod) => {
      const badgeStevia = prod.stevia
        ? `<span class="badge badge-stevia">Con Stevia</span>`
        : "";

      return `
        <article class="product-card">
          <a href="producto.html?id=${prod.id}" class="product-image-link">
            <div class="card-badges">
              <span class="badge">${prod.gramaje}</span>
              ${badgeStevia}
            </div>
            <img src="${prod.imagenes[0]}" alt="${prod.nombre}" loading="lazy" onerror="this.onerror=null;this.src=IMG_FALLBACK" />
          </a>
          <div class="product-info">
            <a href="producto.html?id=${prod.id}">
              <h3 class="product-title">${prod.nombre}</h3>
            </a>
            <p class="product-desc">${prod.descripcionCorta}</p>
          </div>

          <div class="product-footer">
            <div class="product-price">${formatearPrecio(prod.precio)}</div>
            <div class="card-actions">
              <button class="btn btn-primary" onclick="agregarAlCarrito('${prod.id}')">
                + Agregar
              </button>
              <a href="producto.html?id=${prod.id}" class="btn btn-outline">Ver</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function agregarAlCarrito(idProducto) {
  const producto = productos.find((p) => p.id === idProducto);
  if (!producto) return;

  const itemExistente = carrito.find((item) => item.id === idProducto);

  if (itemExistente) {
    itemExistente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      gramaje: producto.gramaje,
      precio: producto.precio,
      cantidad: 1
    });
  }

  guardarCarrito();
  abrirCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((p) => p.id === idProducto);
  if (!item) return;

  item.cantidad += delta;

  if (item.cantidad <= 0) {
    carrito = carrito.filter((p) => p.id !== idProducto);
  }

  guardarCarrito();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((p) => p.id !== idProducto);
  guardarCarrito();
}

function actualizarUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  if (contadorCarrito) contadorCarrito.textContent = totalUnidades;
  if (contadorDrawer) contadorDrawer.textContent = totalUnidades;
  if (cartSubtotal) cartSubtotal.textContent = formatearPrecio(totalPrecio);

  if (!cartItemsContainer) return;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">Tu carrito está vacío.<br>Agrega un colágeno Naturlab para empezar.</p>`;
    if (cartFooter) cartFooter.style.display = "none";
    return;
  }

  if (cartFooter) cartFooter.style.display = "block";

  cartItemsContainer.innerHTML = carrito
    .map((item) => {
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.nombre}</h4>
            <span>${formatearPrecio(item.precio * item.cantidad)}</span>
          </div>
          <div class="cart-qty-controls">
            <button class="qty-btn" onclick="cambiarCantidad('${item.id}', -1)">-</button>
            <span>${item.cantidad}</span>
            <button class="qty-btn" onclick="cambiarCantidad('${item.id}', 1)">+</button>
            <button class="remove-btn" onclick="eliminarDelCarrito('${item.id}')" title="Eliminar">🗑️</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function abrirCarrito() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function cerrarCarrito() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarCarrito();
});

// Eventos
if (filtrosContainer) {
  filtrosContainer.addEventListener("click", (e) => {
    if (!e.target.closest(".filter-btn")) return;

    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");

    const filtro = e.target.dataset.filtro;
    renderizarProductos(filtro);
  });
}

if (btnAbrirCarrito) btnAbrirCarrito.addEventListener("click", abrirCarrito);
if (btnCerrarCarrito) btnCerrarCarrito.addEventListener("click", cerrarCarrito);
if (cartOverlay) cartOverlay.addEventListener("click", cerrarCarrito);

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (carrito.length === 0) return;

    const nombre = document.getElementById("clienteNombre").value.trim();
    const direccion = document.getElementById("clienteDireccion").value.trim();
    const pago = document.getElementById("clientePago").value;

    const listaProductos = carrito
      .map((item) => {
        const subtotal = formatearPrecio(item.precio * item.cantidad);
        return `- ${item.cantidad}x ${item.nombre} (${item.gramaje}) — ${subtotal}`;
      })
      .join("\n");

    const total = formatearPrecio(
      carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0)
    );

    const mensaje = [
      "Hola *LIVINEX*, quiero realizar el siguiente pedido:",
      "",
      "*Detalle del pedido:*",
      listaProductos,
      "",
      `*Total productos:* ${total}`,
      "*(Envío por confirmar según ciudad)*",
      "",
      "*Datos de entrega:*",
      `- Nombre: ${nombre}`,
      `- Ciudad / Dirección: ${direccion}`,
      `- Pago preferido: ${pago}`
    ].join("\n");

    const url = `https://wa.me/${TELEFONO_TIENDA}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  });
}

// Inicialización
renderizarProductos();
actualizarUI();