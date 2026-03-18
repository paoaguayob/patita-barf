const productos = [
  {
    id: 1,
    nombre: "Menú BARF Pollo",
    precio: 3990,
    descripcion: "Mezcla balanceada de pollo, verduras frescas y suplementos naturales.",
    imagen: "img/perro1.jpg.jpg"
  },
  {
    id: 2,
    nombre: "Menú BARF Vacuno",
    precio: 4590,
    descripcion: "Receta con carne de vacuno, zanahoria, zapallo y aporte nutricional completo.",
    imagen: "img/perro2.jpg.jpg"
  },
  {
    id: 3,
    nombre: "Menú BARF Pavo",
    precio: 4290,
    descripcion: "Opción suave y deliciosa para perros sensibles, con ingredientes naturales.",
    imagen: "img/perro3.jpg.jpg"
  },
  {
    id: 4,
    nombre: "Pack Mix BARF",
    precio: 11990,
    descripcion: "Incluye 3 sabores distintos para variar la alimentación de tu perrito.",
    imagen: "img/perro4.jpg.jpg"
  }
];

function obtenerCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarContador() {
  const contador = document.querySelector("#contador-carrito");
  if (!contador) return;

  const carrito = obtenerCarrito();
  contador.textContent = carrito.length;
}

function renderizarProductos() {
  const contenedor = document.querySelector("#contenedor-productos");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  productos.forEach((producto) => {
    contenedor.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-3">
        <article class="card h-100 shadow-sm borde-suave">
          <img src="${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${producto.nombre}</h5>
            <p class="card-text text-muted">${producto.descripcion}</p>
            <p class="fw-bold text-success fs-5">$${producto.precio}</p>
            <div class="mt-auto d-grid gap-2">
              <a href="detalle.html?id=${producto.id}" class="btn btn-outline-success">Ver más</a>
              <button class="btn btn-success" onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
            </div>
          </div>
        </article>
      </div>
    `;
  });
}

function agregarAlCarrito(id) {
  const carrito = obtenerCarrito();
  const producto = productos.find((item) => item.id === id);

  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarContador();

  alert(`${producto.nombre} fue agregado al carrito`);
}

function obtenerIdDesdeURL() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id"));
}

function renderizarDetalle() {
  const contenedor = document.querySelector("#detalle-producto");
  if (!contenedor) return;

  const id = obtenerIdDesdeURL();
  const producto = productos.find((item) => item.id === id);

  if (!producto) {
    contenedor.innerHTML = `
      <div class="col-12">
        <div class="alert alert-danger">Producto no encontrado.</div>
      </div>
    `;
    return;
  }

  contenedor.innerHTML = `
    <div class="col-12 col-lg-10">
      <div class="card shadow-sm borde-suave p-3">
        <div class="row g-4 align-items-center">
          <div class="col-12 col-md-6">
            <img src="${producto.imagen}" alt="${producto.nombre}" class="detalle-img">
          </div>
          <div class="col-12 col-md-6">
            <h1 class="fw-bold">${producto.nombre}</h1>
            <p class="text-muted">${producto.descripcion}</p>
            <p class="fs-3 fw-bold text-success">$${producto.precio}</p>
            <button class="btn btn-success btn-lg" onclick="agregarAlCarrito(${producto.id})">
              Agregar al carrito
            </button>
            <a href="index.html" class="btn btn-outline-secondary btn-lg ms-2">
              Volver
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderizarCarrito() {
  const contenedor = document.querySelector("#contenido-carrito");
  const totalElemento = document.querySelector("#total-carrito");
  const botonVaciar = document.querySelector("#vaciar-carrito");

  if (!contenedor || !totalElemento) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div class="alert alert-info">Tu carrito está vacío.</div>
    `;
    totalElemento.textContent = "$0";
  } else {
    contenedor.innerHTML = "";

    carrito.forEach((producto, index) => {
      contenedor.innerHTML += `
        <div class="card mb-3 shadow-sm item-carrito">
          <div class="card-body d-flex justify-content-between align-items-center flex-wrap gap-3">
            <div class="d-flex align-items-center gap-3">
              <img src="${producto.imagen}" alt="${producto.nombre}">
              <div>
                <h5 class="mb-1">${producto.nombre}</h5>
                <p class="mb-0 text-success fw-bold">$${producto.precio}</p>
              </div>
            </div>
            <button class="btn btn-outline-danger" onclick="eliminarDelCarrito(${index})">
              Eliminar
            </button>
          </div>
        </div>
      `;
    });

    const total = carrito.reduce((acumulador, producto) => acumulador + producto.precio, 0);
    totalElemento.textContent = `$${total}`;
  }

  if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {
      localStorage.removeItem("carrito");
      renderizarCarrito();
      actualizarContador();
    });
  }
}

function eliminarDelCarrito(indice) {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  renderizarCarrito();
  actualizarContador();
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  renderizarProductos();
  renderizarDetalle();
  renderizarCarrito();
});