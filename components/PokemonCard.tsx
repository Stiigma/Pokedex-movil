
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Pokemon } from '@/interface/pokemon-i';
import { Image } from 'expo-image';

interface PokemonCardProps {
    pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
    return (
        
        <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <Image source={pokemon.sprites.front_default} style={styles.image} />
            <Text style={styles.name}>{pokemon.name}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        marginBottom: 10,
        width: Dimensions.get('window').width - 40,
        shadowColor: '#000',

        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    image: {
        width: 100,
        height: 100,
    },
    name: {
        marginTop: 10,
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'capitalize',
    },
});