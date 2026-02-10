import { Pokemon, ResponsePokeApi } from '@/interface/pokemon-i';
import { PokeApi } from '../api/PokeApi.axios';


export const getPokemonList = async (offset: number, limit: number): Promise<ResponsePokeApi> => {
    try{
        const response = await PokeApi.get<ResponsePokeApi>(`pokemon?limit=${limit}&offset=${offset}`);
        return response.data;
    }
    catch(error){
        console.error('Error fetching Pokemon list:', error);
        throw error;
    }
}


export const getPokemonListDetails = async (offset: number, limit: number): Promise<Pokemon[]> => {
    try{
        const response = await PokeApi.get<ResponsePokeApi>(`pokemon?limit=${limit}&offset=${offset}`);
        const pokemonList = response.data.results;
        const pokemonDetailsList = await Promise.all(pokemonList.map(async (pokemon) => {
            const detailsResponse = await PokeApi.get<Pokemon>(pokemon.url);
            return detailsResponse.data;
        }));
        return pokemonDetailsList;
    }
    catch(error){
        console.error('Error fetching Pokemon list details:', error);
        throw error;
    }
}

export const getPokemonDetails = async (name: string | number): Promise<Pokemon> => {
    try{
        const response = await PokeApi.get<Pokemon>(`pokemon/${name}`);
        return response.data;
    }
    catch(error){
        console.error('Error fetching Pokemon details:', error);
        throw error;
    }
}

