async function postProduct(productos){
    try {
        const response = await fetch("http://localhost:3001/productos",{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(productos)
        
    })
    const producto = await response.json();
    return producto;
    } catch (error) {
    console.error("hay un error al crear los usuarios", error);
    throw error;
    }
}

async function getProduct() {
    try {
        const response = await fetch("http://localhost:3001/productos", {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const producto = await response.json();
        return producto;
    } catch (error) {
        console.error("Error al obtener los productos:", error);
        throw error;
    }
}

async function deleteProduct(id) {
    try {
        const response = await fetch(`http://localhost:3001/productos/${id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error("No se pudo eliminar el producto");
        }

        return true;
    } catch (error) {
        console.error("Error al eliminar el producto:", error);
        throw error;
    }
}

export { postProduct,getProduct,deleteProduct }