import axios from "axios"
import { Pokemon } from '../interfaces';

export const getPokemon = async( pokemomId: number ):Promise<Pokemon> => {

    //? Desestructuración
    const { data } = await axios.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${ pokemomId }`)
    //console.log( resp.data.abilities[0].ability?.url );
    return data;

}