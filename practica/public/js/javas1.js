import { postProduct,getProduct,deleteProduct } from "../services/servicios.js";

const nombre = document.getElementById("nombre");
const precio = document.getElementById("precio");
const stock = document.getElementById("stock");
const btnGuardar= document.getElementById("btnGuardar")

btnGuardar.addEventListener("click", async function () {
    const productoNuevo={

        nombreP:nombre.value,
        precioP: precio.value,
        stockP: stock.value
    }   

    if(nombre.value.trim() === "" || precio.value.trim() === "" || stock.value.trim() === ""){
            alert("No dejar espacios en blanco")
            return };
    try {
        
        const productoGuardado = await postProduct(productoNuevo);
        console.log(productoGuardado);
        



    } catch (error) {

        console.error("Error al guardar el usuario:", error);

    }
});


