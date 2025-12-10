
const productos = {
    celulares: [
        { id: 'c1', nombre: 'iPhone 17 Pro', precio: 7000, img: 'img/17pro.webp', descripcion: 'Última tecnología Apple, cámara triple, pantalla OLED, 128GB almacenamiento, 6GB RAM.' },
        { id: 'c2', nombre: 'Samsung Galaxy S24 Ultra', precio: 6500, img: 'img/S24.webp', descripcion: 'Pantalla AMOLED, cámara avanzada, 256GB almacenamiento, 12GB RAM.' },
        { id: 'c3', nombre: 'Xiaomi 15 Ultra', precio: 4500, img: 'img/xiaomi_15_ultra.webp', descripcion: 'Gran rendimiento, batería duradera, 128GB almacenamiento, 8GB RAM.' },
        { id: 'c4', nombre: 'Honor Magic 7 Pro', precio: 4800, img: 'img/honor  magic 7 pro.webp', descripcion: 'Cámara inteligente, Android puro, 256GB almacenamiento, 12GB RAM.' }
    ],
    laptops: [
        { id: 'l1', nombre: 'Asus rog 16 "', precio: 15000, img: 'img/asus rogstrix g16.webp', descripcion: 'Procesador M1 Pro, 16GB RAM, 512GB SSD, pantalla Retina 14 pulgadas.' },
        { id: 'l2', nombre: 'Dell XPS 13', precio: 12000, img: 'img/dellxps13.webp', descripcion: 'Ultra portátil, batería larga duración, 16GB RAM, 512GB SSD.' },
        { id: 'l3', nombre: 'MacBook Pro 14"', precio: 15000, img: 'img/macbookpro14.webp', descripcion: 'Procesador M1 Pro, 16GB RAM, 512GB SSD, pantalla Retina 14 pulgadas.' },
        { id: 'l4', nombre: 'Dell XPS 13', precio: 12000, img: 'img/dellxps13.webp', descripcion: 'Ultra portátil, batería larga duración, 16GB RAM, 512GB SSD.' }
        
    ],
    tablets: [
        { id: 't1', nombre: 'iPad Pro', precio: 8000, img: 'img/ipadpro.webp', descripcion: 'Pantalla Liquid Retina, chip M1, 256GB almacenamiento, Apple Pencil compatible.' }
    ],
    relojes: [
        { id: 'r1', nombre: 'Apple Watch Series 9', precio: 2500, img: 'img/applewatch9.webp', descripcion: 'Funciones inteligentes, monitor de salud, 44mm, GPS.' },
        { id: 'r2', nombre: 'Samsung Galaxy Watch 6', precio: 2200, img: 'img/galaxywatch6.webp', descripcion: 'Seguimiento de salud, diseño elegante, 45mm, resistencia al agua.' }
    ],
    televisores: [
        { id: 'tv1', nombre: 'Samsung Smart TV 65"', precio: 8500, img: 'img/tv65.webp', descripcion: 'Resolución 4K, HDR, conexión inteligente, pantalla curva.' }
    ],
    electrodomesticos: [
        { id: 'e1', nombre: 'Refrigeradora Inteligente', precio: 9500, img: 'img/refri.webp', descripcion: 'Control por app, eficiencia energética A++, 350L capacidad.' },
        { id: 'e2', nombre: 'Lavadora Automática', precio: 4800, img: 'img/lavadora.webp', descripcion: '8kg, 1200 RPM, múltiples programas de lavado.' }
    ]
};


function cargarProductos(destacados = false) {
    Object.keys(productos).forEach(categoria => {
        const contenedor = document.getElementById(categoria + '-container');
        if (!contenedor) return;

     
        contenedor.innerHTML = '';

      
        const lista = destacados ? productos[categoria].slice(0, 4) : productos[categoria];

        lista.forEach(prod => {
            const div = document.createElement('div');
            div.classList.add('item');
            div.innerHTML = `
                <img src="${prod.img}" alt="${prod.nombre}">
                <p>${prod.nombre}</p>
                <p>Bs ${prod.precio.toFixed(2)}</p>
                <button onclick="verDetalle('${prod.id}')">Ver Detalle</button>
                <button onclick='agregarProducto("carrito", ${JSON.stringify(prod)})'>🛒 Agregar</button>
                <button onclick='agregarProducto("comparacion", ${JSON.stringify(prod)})'>⚖️ Comparar</button>
            `;
            contenedor.appendChild(div);
        });
    });
}

function verDetalle(id) {
    let producto = null;
    Object.values(productos).forEach(categoria => {
        categoria.forEach(p => { if(p.id === id) producto = p; });
    });
    if(producto) {
        localStorage.setItem('productoSeleccionado', JSON.stringify(producto));
        window.location.href = 'detalle.html';
    } else {
        alert('Producto no encontrado');
    }
}


function agregarProducto(lista, producto) {
    let almacen = JSON.parse(localStorage.getItem(lista)) || [];
    if (!almacen.some(p => p.id === producto.id)) {
        almacen.push(producto);
        localStorage.setItem(lista, JSON.stringify(almacen));
        alert(`${producto.nombre} agregado a ${lista === 'carrito' ? 'el carrito' : 'comparación'}`);
        mostrarLista(lista);
    } else {
        alert(`${producto.nombre} ya está en ${lista}`);
    }
}

function mostrarLista(lista) {
    let contenedor = document.getElementById(lista + '-modal');
    if (!contenedor) {
        contenedor = document.createElement('div');
        contenedor.id = lista + '-modal';
        contenedor.className = 'modal';
        contenedor.innerHTML = `
            <div class="modal-content">
                <span class="cerrar" onclick="cerrarModal('${lista}')">&times;</span>
                <h2>${lista === 'carrito' ? 'Carrito' : 'Comparación'}</h2>
                <div id="${lista}-lista"></div>
                ${lista === 'carrito' ? '<button onclick="procesoCompra()" id="comprar-btn">Proceder a comprar</button>' : ''}
                <button onclick="vaciarLista('${lista}')">Vaciar ${lista === 'carrito' ? 'Carrito' : 'Comparación'}</button>
            </div>
        `;
        document.body.appendChild(contenedor);
        contenedor.addEventListener('click', e => { if(e.target === contenedor) cerrarModal(lista); });
    }

    const listaContainer = document.getElementById(lista + '-lista');
    const almacen = JSON.parse(localStorage.getItem(lista)) || [];
    listaContainer.innerHTML = '';

    if (almacen.length === 0) {
        listaContainer.innerHTML = `<p>${lista === 'carrito' ? 'Carrito vacío' : 'No hay productos para comparar'}</p>`;
    } else {
        almacen.forEach(p => {
            const div = document.createElement('div');
            div.classList.add('item-lista');
            div.innerHTML = `
                <img src="${p.img}" alt="${p.nombre}" width="50">
                <span>${p.nombre} - Bs ${p.precio.toFixed(2)}</span>
                <button onclick="quitarProducto('${lista}', '${p.id}')">❌</button>
            `;
            listaContainer.appendChild(div);
        });
    }
}

function quitarProducto(lista, id) {
    let almacen = JSON.parse(localStorage.getItem(lista)) || [];
    almacen = almacen.filter(p => p.id !== id);
    localStorage.setItem(lista, JSON.stringify(almacen));
    mostrarLista(lista);
}

function vaciarLista(lista) {
    localStorage.removeItem(lista);
    mostrarLista(lista);
}

function toggleCarrito() {
    mostrarLista('carrito');
    document.getElementById('carrito-modal').style.display = 'block';
}

function toggleComparacion() {
    mostrarLista('comparacion');
    document.getElementById('comparacion-modal').style.display = 'block';
}

function cerrarModal(lista) {
    const modal = document.getElementById(lista + '-modal');
    if(modal) modal.style.display = 'none';
}

function procesoCompra() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    if(carrito.length === 0){
        alert('El carrito está vacío');
        return;
    }
    window.location.href = 'formulario_compra.html';
}


document.addEventListener("DOMContentLoaded", () => {
   
    const pagina = window.location.pathname.split("/").pop();
    if (pagina === "" || pagina === "index.html") {
        cargarProductos(true); 
    } else {
        cargarProductos(false); 
    }

    mostrarLista('carrito');
    mostrarLista('comparacion');

   
    const hamburguesa = document.getElementById('hamburguesa');
    const navLinks = document.getElementById('nav-links');
    if(hamburguesa && navLinks){
        hamburguesa.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }
});
