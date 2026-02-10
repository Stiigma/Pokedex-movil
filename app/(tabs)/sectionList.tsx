



import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

import PokemonCard from '@/components/PokemonCard';
import { Pokemon } from '@/interface/pokemon-i';
import { getPokemonListDetails } from '@/servicios/pokemon.servicio';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {

  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      const pokemonData = await getPokemonListDetails(0, 20);
      console.log('Fetched Pokemon List:', pokemonData);
      setPokemonList(pokemonData);
    } catch (err) {
      setError('Error al cargar los Pokémon. Intenta de nuevo.');
      console.error('Error fetching Pokemon:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderPokemonCard = (pokemon: Pokemon) => {
    return <PokemonCard key={pokemon.id} pokemon={pokemon} />;
  }

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text style={styles.loadingText}>Cargando Pokémon...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }

    if (pokemonList.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No hay Pokémon disponibles</Text>
        </View>
      );
    }

    return pokemonList.map((pokemon) => (
      <PokemonCard key={pokemon.id} pokemon={pokemon} />
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#F8F9FA',
  },
  scrollContent: {
    padding: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 300,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#d32f2f',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});
