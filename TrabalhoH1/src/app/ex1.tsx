import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import MeuInput from '../../Components/MyInput';
import MyButton2 from '../../Components/MyButton2';

export default function Ex1() {
  const router = useRouter();
  const [idade, setIdade] = useState('');
  const [resultado, setResultado] = useState('');

  function verificar() {
    const n = parseInt(idade);

    if (isNaN(n)) {
      setResultado('Digite uma idade válida.');
      return;
    }

    setResultado(n >= 18 ? '✅ Maior de idade!' : '❌ Menor de idade.');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Verificador de Maioridade</Text>

      <MeuInput placeholder="Digite sua idade" onChangeText={setIdade} />
      <MyButton2 title="Verificar" onPress={verificar} />

      {resultado !== '' && (
        <Text style={styles.resultado}>{resultado}</Text>
      )}

      <MyButton2 title="← Voltar" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8,
  },
  titulo: {
    fontSize: 22, fontWeight: 'bold', color: '#61e1fe', marginBottom: 16,
  },
  resultado: {
    fontSize: 20, fontWeight: 'bold', marginTop: 16, color: '#333',
  },
});