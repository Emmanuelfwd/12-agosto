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

async function getProduct(){
    try {
        const response = await fetch("http://localhost:3001/productos",{
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(producto)
        
    })
    } catch (error) {
    console.error("hay un error al crear los usuarios", error);
    throw error;
    }
}

async function deleteProduct(){
    try {
        const response = await fetch("http://localhost:3001/productos",{
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(producto)
        
    })
    } catch (error) {
    console.error("hay un error al crear los usuarios", error);
    throw error;
    }
}

export { postProduct,getProduct,deleteProduct }