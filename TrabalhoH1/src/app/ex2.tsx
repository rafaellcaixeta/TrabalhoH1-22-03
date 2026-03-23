import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import MeuInput from '../../Components/MyInput';
import MyButton2 from '../../Components/MyButton2';

export default function Ex2(){
    const router = useRouter();
    const [peso, setPeso] = useState('');
    const [altura, setAltura] = useState('');
    const [resultado, setResultado] = useState('');

    function calcularIMC(){
        const p = parseFloat(peso.replace(',', '.'));
        const a = parseFloat(altura.replace(',', '.'));

        if (isNaN(p) || isNaN(a) || a <= 0) {
            setResultado('Digite peso e altura válidos.');
            return;
        }

        const imc = p / (a * a);
        let classificacao = '';

        if (imc < 18.5) classificacao = 'Abaixo do peso';
        else if (imc < 25) classificacao = 'Peso normal';
        else if (imc < 30) classificacao = 'Sobrepeso';
        else if (imc < 35) classificacao = 'Obesidade grau I';
        else if (imc < 40) classificacao = 'Obesidade grau II';
        else classificacao = 'Obesidade grau III';

        setResultado(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
    }

    return(
        <View style={styles.container}>
        <Text style={styles.titulo}>Cálculo do IMC</Text>/

        <MeuInput placeholder="Digite seu peso (kg)" onChangeText={setPeso} />
        <MeuInput placeholder="Digite sua altura (m)" onChangeText={setAltura} />
        <MyButton2 title="Calcular IMC" onPress={calcularIMC} />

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
    fontSize: 18, fontWeight: 'bold', marginTop: 16, color: '#333', textAlign: 'center',
  },
});