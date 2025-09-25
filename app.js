const listaPokemon = document.querySelector("#lista-pokemon tbody");
let URL = "https://pokeapi.co/api/v2/pokemon/";

for (let i = 1; i <= 100; i++) {
    fetch(URL + i)
        .then((response) => response.json())
        .then(data => mostrarPokemon(data))
}

function mostrarPokemon(poke) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${poke.id}</td>
        <td><img src="${poke.sprites.other["official-artwork"].front_default}" alt="${poke.name}"></td>
        <td>${poke.name}</td>
        <td>${poke.types[0].type.name.toUpperCase()}</td>
    `;
    listaPokemon.append(tr);
}