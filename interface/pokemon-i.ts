
export interface ResponsePokeApi {
    count: number;
    previous?: string;
    next?: string;
    results: PokemonProxy[];
}

export interface PokemonProxy {
    name: string;
    url: string;
}

export interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    types: PokemonType[];
    sprites: PokemonSprites;
    cries: CriesPokemon;
}

export interface CriesPokemon {
    latest?: string;
    legacy?: string;
}

export interface PokemonType {
    slot: number;
    type: {
        name: string;
        url: string;
    }
}

export interface PokemonSprites {
    front_default: string;
    front_shiny: string;
    front_female: string;
    icons: {
        front_default: string;
    }
}