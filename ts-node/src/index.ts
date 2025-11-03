import { Pokemon } from './decorators/pokemon-class';

const charmander = new Pokemon('Charmander');

//(Pokemon.prototype as any).customName = 'Pikachu'; //? index.ts:5 Uncaught TypeError: Cannot add property customName


//console.log(charmander);

charmander.savePokemonToDB(800);