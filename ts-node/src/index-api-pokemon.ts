import { getPokemon } from "./generics/get-pokemon";


console.log(getPokemon(4)
    .then( pokemon => console.log( pokemon.sprites.front_default ) )
    .catch( error => console.error( error ) )
    .then( () => console.log( 'Fin del getPokemon' ) )
);