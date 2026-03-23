import { View, Text, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import MyButton2 from '../../Components/MyButton2';

export default function Home() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const nome = params.nome as string;

  return (
    <View style={styles.container}>

      <Text style={styles.bemVindo}>Olá, {nome}!</Text>
      <Text style={styles.pergunta}>O que vai fazer hoje?</Text>

      <MyButton2
        title="Exercício 1 — Maioridade"
        onPress={() => router.push('/ex1')}
      />

      <MyButton2
        title="Exercício 2 — IMC"
        onPress={() => router.push('/ex2')}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 8,
  },
  bemVindo: {
    fontSize: 20,
    color: '#888',
  },
  pergunta: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginBottom: 24,
  },
});