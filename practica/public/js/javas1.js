import { postProduct, getProduct, deleteProduct,updateProduct } from "../services/servicios.js";

const nombre = document.getElementById("nombre");
const precio = document.getElementById("precio");
const stock = document.getElementById("stock");
const btnGuardar = document.getElementById("btnGuardar");

const creadoProducto = document.getElementById("creadoProducto");

productosAlmacenados();

btnGuardar.addEventListener("click", async function () {
    const productoNuevo = {
        nombre: nombre.value,
        precio: precio.value,
        stock: stock.value
    };

    if (
        nombre.value.trim() === "" ||
        precio.value.trim() === "" ||
        stock.value.trim() === ""
    ) {
        alert("No dejar espacios en blanco");
        return;
    }

    try {
        const productoGuardado = await postProduct(productoNuevo);
        console.log("Producto guardado:", productoGuardado);
    } catch (error) {
        console.error("Error al guardar el Producto:", error);
    }

    nombre.value = "";
    precio.value = "";
    stock.value = "";

    productosAlmacenados();
});

async function productosAlmacenados() {
    try {
        creadoProducto.innerHTML = ""; // Limpia el contenedor antes de renderizar

        const productos = await getProduct();

        for (let i = 0; i < productos.length; i++) {
            const prod = productos[i];

            const contenedor = document.createElement("div");
            contenedor.id = "contenedor";

            const nombreP = document.createElement("p");
            nombreP.textContent = `Nombre: ${prod.nombre}`;

            const precioP = document.createElement("p");
            precioP.textContent = `Precio: ${prod.precio}`;

            const stockP = document.createElement("p");
            stockP.textContent = `Stock: ${prod.stock}`;

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";

            btnEliminar.addEventListener("click", async function () {
                try {
                    await deleteProduct(prod.id);
                    creadoProducto.removeChild(contenedor);
                } catch (error) {
                    console.error("Error al eliminar producto:", error);
                }
            });

            
            
            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";

            btnEditar.addEventListener("click", async function () {
            
                nombre.value = prod.nombre;
                precio.value = prod.precio;
                stock.value = prod.stock;

                const btnGuardarCambios = document.createElement("button");
                btnGuardarCambios.textContent = "Actualizar";
                btnGuardarCambios.onclick = async function () {
                    const productoActualizado = {
                        nombre: nombre.value,
                        precio: parseFloat(precio.value),
                        stock: parseInt(stock.value)
                    };

                    try {
                        await updateProduct(prod.id, productoActualizado);
                        console.log("Producto actualizado:", productoActualizado);
                    } catch (error) {
                        console.error("Error al actualizar producto:", error);
                    }

                    nombre.value = "";
                    precio.value = "";
                    stock.value = "";

                    productosAlmacenados();
                };

                contenedor.appendChild(btnGuardarCambios);
            });

            contenedor.appendChild(nombreP);
            contenedor.appendChild(precioP);
            contenedor.appendChild(stockP);
            contenedor.appendChild(btnEliminar);
            contenedor.appendChild (btnEditar);

            creadoProducto.appendChild(contenedor);
        }
    } catch (error) {
        console.error("Error al obtener productos:", error);
    }
}