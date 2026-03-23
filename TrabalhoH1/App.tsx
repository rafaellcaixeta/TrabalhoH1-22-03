import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import { useState } from 'react';
import MyButton from './Components/MyButton';
import Home from './Pages/home';

function classificarIMC(imc: number): string {
  if (imc < 18.5) return 'Abaixo do peso';
  if (imc < 25) return 'Peso normal';
  if (imc < 30) return 'Sobrepeso';
  if (imc < 35) return 'Obesidade grau I';
  if (imc < 40) return 'Obesidade grau II';
  return 'Obesidade grau III';
}

export default function App() {
  const [text, setText] = useState('');
  const [idade, setIdade] = useState(0);
  const [peso, setPeso] = useState(0);
  const [altura, setAltura] = useState(0);
  const [imcCalculado, setImcCalculado] = useState<number | null>(null);

  const calcularIMC = () => {
    if (peso > 0 && altura > 0) {
      setImcCalculado(peso / (altura * altura));
    } else {
      alert('Preencha o peso e a altura antes de calcular!');
    }
  };

  return (
    <View style={styles.container}>
      <Home/>

      <View style={{ marginTop: 20 }}>
        <TextInput
          style={styles.input}
          placeholder="Digite algo:"
          onChangeText={(text) => setText(text)}
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button onPress={() => alert(text)} title="Clique aqui para mostrar o texto digitado!" />
      </View>

      <View style={{ marginTop: 20 }}>
        <Text>Você digitou: {text}</Text>
      </View>

      <View style={styles.campo}>
        <TextInput
          style={styles.input}
          placeholder='Digite sua Idade'
          onChangeText={(valor) => setIdade(Number(valor))}
        />
        <Text style={styles.legenda}>
          {idade > 0 ? `Sua idade é: ${idade}` : ''}
        </Text>
        <Text style={styles.legenda}>
          {idade > 0
            ? (idade >= 18 ? 'Você é maior de idade!' : 'Você é menor de idade!')
            : 'Preencha sua idade.'}
        </Text>
      </View>

      <View style={styles.campo}>
        <TextInput
          style={styles.input}
          placeholder='Digite seu Peso (kg)'
          onChangeText={(valor) => {
            setPeso(Number(valor.replace(',', '.')));
            setImcCalculado(null);
          }}
        />
        <Text style={styles.legenda}>
          {peso > 0 ? `Peso: ${peso} kg` : ''}
        </Text>
      </View>

      <View style={styles.campo}>
        <TextInput
          style={styles.input}
          placeholder='Digite sua Altura (ex. 1.75)'
          onChangeText={(valor) => {
            setAltura(Number(valor.replace(',', '.')));
            setImcCalculado(null);
          }}
        />
        <Text style={styles.legenda}>
          {altura > 0 ? `Altura: ${altura} m` : ''}
        </Text>
      </View>

      <View style={{ marginTop: 20 }}>
        <MyButton title="Calcular IMC" onPress={calcularIMC} />
      </View>

      {imcCalculado !== null && (
        <View style={styles.campo}>
          <Text style={styles.legenda}>Seu IMC é: {imcCalculado.toFixed(2)}</Text>
          <Text style={styles.legenda}>{classificarIMC(imcCalculado)}</Text>
        </View>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    width: '80%',
  },
  legenda: {
    marginTop: 5,
    textAlign: 'center',
    color: 'blue',
    fontSize: 18,
  },
  campo: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center' as 'center',
  },
});