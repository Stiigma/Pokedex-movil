import { ScrollView, StyleSheet, Text } from 'react-native';

import PokemonCard from '@/components/PokemonCard';
import { Pokemon } from '@/interface/pokemon-i';
import { getPokemonListDetails } from '@/servicios/pokemon.servicio';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {

  const [pokemonList, setPokemonList] = useState<Pokemon[] | null>(null);

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
      const pokemonData = await getPokemonListDetails(0, 20);
      console.log('Fetched Pokemon List:', pokemonData);
      setPokemonList(pokemonData);
  };

  const renderPokemonList = () => {
    if(!pokemonList) {
      return <Text>Cargando pokemons...</Text>;
    }

    return pokemonList.map((pokemon) => (
      <PokemonCard key={pokemon.id} pokemon={pokemon} />
    ));
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
          {!pokemonList ? (
            <Text>No hay pokemons</Text>
          ) : (
            <Text>Pokemons cargados</Text>
          )}
          {renderPokemonList()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 

  container: {
    flex: 1, 
    backgroundColor: '#F8F9FA',
  },
});
