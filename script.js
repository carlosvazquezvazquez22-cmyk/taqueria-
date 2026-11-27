/* =========================================
   TAQUERÍA EN LÍNEA
   1. Catálogo
   2. Carrito de compras
   3. Almacenamiento de datos
   4. Registro de clientes
   5. Confirmación de pedidos
========================================= */

/* 1. CATÁLOGO DE PRODUCTOS */

const tacos = [
    {
        id: 1,
        nombre: "Tacos al Pastor",
        precio: 18,
        imagen: "taco de pastor.webp"
    },
    {
        id: 2,
        nombre: "Tacos de Bistec",
        precio: 22,
        imagen: "taco de bistec.jpg"
    },
    {
        id: 3,
        nombre: "Tacos de Suadero",
        precio: 20,
        imagen: "taco de suadero.jpg"
    },
    {
        id: 4,
        nombre: "Tacos de Carnitas",
        precio: 20,
        imagen: "taco de carnitas.jpg"
    },
    {
        id: 5,
        nombre: "Tacos de Pollo",
        precio: 18,
        imagen: "taco de pollo.jpg"
    },
    {
        id: 6,
        nombre: "Tacos de Chorizo",
        precio: 20,
        imagen: "taco de chorizo.jpg"
    }
];

const bebidas = [
    {
        id: 7,
        nombre: "Agua de Horchata",
        precio: 20,
        imagen: "agua de horchata.jpg"
    },
    {
        id: 8,
        nombre: "Agua de Jamaica",
        precio: 18,
        imagen: "agau de jamaica.jpg"
    },
    {
        id: 9,
        nombre: "Refresco",
        precio: 22,
        imagen: "refrsco de 600.jpg"
    }
];

/* 2. BASE DE DATOS LOCAL */

let carrito = JSON.parse(
    localStorage.getItem("taqueria_carrito")
) || [];

let clientes = JSON.parse(
    localStorage.getItem("taqueria_clientes")
) || [];

let pedidos = JSON.parse(
    localStorage.getItem("taqueria_pedidos")
) || [];

/* Guardar información */

function guardarDatos() {
    localStorage.setItem(
        "taqueria_carrito",
        JSON.stringify(carrito)
    );

    localStorage.setItem(
        "taqueria_clientes",
        JSON.stringify(clientes)
    );

    localStorage.setItem(
        "taqueria_pedidos",
        JSON.stringify(pedidos)
    );
}

/* 3. MOSTRAR PRODUCTOS */

function mostrarProductos(productos, contenedor) {

    const area = document.getElementById(contenedor);

    area.innerHTML = productos.map(producto => `
        <div class="producto">

            <img src="${producto.imagen}"
                 alt="${producto.nombre}"
                 loading="lazy">

            <h3>${producto.nombre}</h3>

            <p>$${producto.precio.toFixed(2)} MXN</p>

            <button class="btn"
                onclick="agregarCarrito(${producto.id})">
                Agregar al carrito
            </button>

        </div>
    `).join("");
}

/* 4. BUSCAR PRODUCTO */

function buscarProducto(id) {
    return [...tacos, ...bebidas].find(
        producto => producto.id === id
    );
}

/* 5. AGREGAR AL CARRITO */

function agregarCarrito(id) {

    const producto = buscarProducto(id);

    if (!producto) return;

    const existente = carrito.find(
        item => item.id === id
    );

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    guardarDatos();
    mostrarCarrito();

    alert(producto.nombre + " agregado al carrito.");
}

/* 6. MOSTRAR CARRITO */

function mostrarCarrito() {

    const contenido = document.getElementById(
        "contenidoCarrito"
    );

    const totalElemento = document.getElementById("total");

    if (carrito.length === 0) {

        contenido.innerHTML = "<p>Tu carrito está vacío.</p>";

        totalElemento.textContent = "Total: $0.00";

        return;
    }

    contenido.innerHTML = carrito.map(item => `
        <div class="item-carrito">

            <div>
                <strong>${item.nombre}</strong>
                <p>$${item.precio.toFixed(2)} x ${item.cantidad}</p>
            </div>

            <div>
                <button onclick="cambiarCantidad(${item.id}, -1)">
                    −
                </button>

                <strong>${item.cantidad}</strong>

                <button onclick="cambiarCantidad(${item.id}, 1)">
                    +
                </button>

                <button onclick="eliminarProducto(${item.id})">
                    Eliminar
                </button>
            </div>

            <strong>
                $${(item.precio * item.cantidad).toFixed(2)}
            </strong>

        </div>
    `).join("");

    totalElemento.textContent =
        "Total: $" + calcularTotal().toFixed(2) + " MXN";
}

/* 7. CALCULAR TOTAL */

function calcularTotal() {

    return carrito.reduce(
        (total, item) =>
            total + item.precio * item.cantidad,
        0
    );
}

/* 8. CAMBIAR CANTIDAD */

function cambiarCantidad(id, cambio) {

    const producto = carrito.find(
        item => item.id === id
    );

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(
            item => item.id !== id
        );
    }

    guardarDatos();
    mostrarCarrito();
}

/* 9. ELIMINAR PRODUCTO */

function eliminarProducto(id) {

    carrito = carrito.filter(
        item => item.id !== id
    );

    guardarDatos();
    mostrarCarrito();
}

/* 10. VACIAR CARRITO */

function vaciarCarrito() {

    if (carrito.length === 0) {
        alert("El carrito ya está vacío.");
        return;
    }

    if (confirm("¿Deseas vaciar tu carrito?")) {

        carrito = [];

        guardarDatos();
        mostrarCarrito();
    }
}

/* 11. IR A FINALIZAR COMPRA */

function irAComprar() {

    if (carrito.length === 0) {
        alert("Primero agrega productos al carrito.");
        return;
    }

    document.getElementById("compra").scrollIntoView({
        behavior: "smooth"
    });
}

/* 12. VALIDAR Y REGISTRAR PEDIDO */

document.getElementById("formularioCompra")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    const nombre = document.getElementById("nombre").value.trim();

    const telefono = document.getElementById("telefono").value.trim();

    const direccion = document.getElementById("direccion").value.trim();

    const metodoPago = document.getElementById("metodoPago").value;

    /* Validar información */

    if (!nombre || !telefono || !direccion || !metodoPago) {
        alert("Completa todos los datos.");
        return;
    }

    if (!/^[0-9]{10}$/.test(telefono)) {
        alert("El teléfono debe tener 10 dígitos.");
        return;
    }

    /* Guardar cliente */

    const cliente = {
        nombre,
        telefono,
        direccion
    };

    clientes.push(cliente);

    /* Crear pedido */

    const nuevoPedido = {
        folio: "TQ-" + Date.now(),
        cliente: cliente,
        productos: carrito.map(item => ({...item})),
        total: calcularTotal(),
        metodoPago: metodoPago,
        fecha: new Date().toLocaleString("es-MX"),
        estado: "Pedido confirmado"
    };

    pedidos.push(nuevoPedido);

    /* Guardar en almacenamiento */

    guardarDatos();

    /* Mostrar confirmación */

    const resultado = document.getElementById(
        "resultadoPedido"
    );

    resultado.innerHTML = `
        <h2>¡Pedido confirmado! 🌮</h2>

        <p><strong>Folio:</strong> ${nuevoPedido.folio}</p>

        <p><strong>Cliente:</strong> ${nombre}</p>

        <p><strong>Teléfono:</strong> ${telefono}</p>

        <p><strong>Dirección:</strong> ${direccion}</p>

        <p><strong>Productos:</strong></p>

        ${nuevoPedido.productos.map(item => `
            <p>${item.cantidad} x ${item.nombre}</p>
        `).join("")}

        <h3>Total: $${nuevoPedido.total.toFixed(2)} MXN</h3>

        <p><strong>Pago:</strong> ${metodoPago}</p>

        <p><strong>Estado:</strong> ${nuevoPedido.estado}</p>

        <p>¡Gracias por comprar con nosotros!</p>

        <button class="btn" onclick="window.print()">
            Imprimir pedido
        </button>
    `;

    /* Vaciar carrito después de confirmar */

    carrito = [];

    guardarDatos();
    mostrarCarrito();

    document.getElementById("formularioCompra").reset();

    resultado.scrollIntoView({
        behavior: "smooth"
    });

});

/* 13. INICIAR PÁGINA */

document.addEventListener("DOMContentLoaded", function() {

    mostrarProductos(tacos, "listaTacos");

    mostrarProductos(bebidas, "listaBebidas");

    mostrarCarrito();

});