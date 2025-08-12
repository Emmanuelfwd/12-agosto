async function postProduct(producto){
    try {
        const response = await fetch("http://localhost:3001/productos",{
        method: 'POST',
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

async function getProduct(producto){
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

async function deleteProduct(id){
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