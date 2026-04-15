const input = document.getElementById("search");
const result = document.getElementById("result");

async function findPokemon() {
    const value = input.value.toLowerCase().trim();

    if (!value) return;

    result.innerHTML = "";

    try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${value}`);

    if (!res.ok) {
        throw new Error("Покемон не найден");
    }

    const data = await res.json();
    const types = data.types.map(t => t.type.name).join(", ");

    result.innerHTML = `
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>Типы:</strong> ${types}</p>
    `;

    } catch (error) {
        result.innerHTML = `<p class="error">❌ Покемон не найден</p>`;
    }
}


input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        findPokemon();
    }
});
