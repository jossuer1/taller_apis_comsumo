const lista = document.getElementById("listarpokemon")

const btnSeleccionar = async () => {

  try {
    const pokemon1 = Math.floor(Math.random() * 151) + 1
    let pokemon2 = Math.floor(Math.random() * 151) + 1

    // evitar que sean iguales
    while (pokemon1 === pokemon2) {
      pokemon2 = Math.floor(Math.random() * 151) + 1
    }

    // fetch de ambos
    const res1 = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon1}`)
    const res2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon2}`)

    const data1 = await res1.json()
    const data2 = await res2.json()

    const item = lista.querySelector("#pok-1")
    const item2 = lista.querySelector("#pok-2")

    // imágenes
    item.querySelector("img").src = data1.sprites.front_default
    item2.querySelector("img").src = data2.sprites.front_default

    // nombres
    item.querySelector("p").textContent = data1.name
    item2.querySelector("p").textContent = data2.name

    // habilidades
    const hab1 = data1.abilities.map(h => `<li>${h.ability.name}</li>`).join("")
    const hab2 = data2.abilities.map(h => `<li>${h.ability.name}</li>`).join("")

    item.querySelector("ol").innerHTML = hab1
    item2.querySelector("ol").innerHTML = hab2

  } catch (error) {
    console.error("Error:", error)
  }
}

// Ejecutar al cargar
btnSeleccionar()