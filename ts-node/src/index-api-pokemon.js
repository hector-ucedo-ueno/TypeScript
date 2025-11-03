define(["require", "exports", "./generics/get-pokemon"], function (require, exports, get_pokemon_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    console.log((0, get_pokemon_1.getPokemon)(4)
        .then(pokemon => console.log(pokemon.sprites.front_default))
        .catch(error => console.error(error))
        .then(() => console.log('Fin del getPokemon')));
});
