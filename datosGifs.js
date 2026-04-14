const obtenerGifs = async () => {
    try {
        const contenedor = document.getElementById('gifs')
        const plantilla = document.getElementById('gif')

        const res = await fetch(`https://api.giphy.com/v1/gifs/trending?api_key=lerx9FDWD5PH78M207Cj95ac4KTt8G3v&limit=8`)

        if (!res.ok) throw new Error("Error al obtener gifs")

        const { data } = await res.json()

        data.forEach(gif => {
            const tarjeta = plantilla.cloneNode(true)
            tarjeta.querySelector('img').src = gif.images.fixed_height.url
            contenedor.appendChild(tarjeta)
        })

        plantilla.remove()

    } catch (error) {
        console.error(error.message)
    }
}

obtenerGifs()