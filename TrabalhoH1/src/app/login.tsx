import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import MeuInput from '../../Components/MyInput';
import MyButton2 from '../../Components/MyButton2';

export default function Login() {
  const router = useRouter();
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function entrar() {
    router.push(`/home?nome=${usuario}`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Login</Text>

      <MeuInput placeholder="Usuário" onChangeText={setUsuario} />

      <View style={styles.senhaContainer}>
        <MeuInput
          placeholder="Senha"
          onChangeText={setSenha}
          secureTextEntry={!mostrarSenha}
        />
        <TouchableOpacity
          style={styles.olho}
          onPress={() => setMostrarSenha(!mostrarSenha)}
        >
          <Text style={styles.olhoTexto}>👁️</Text>
        </TouchableOpacity>
      </View>

      <MyButton2 title="Entrar" onPress={entrar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12,
  },
  titulo: {
    fontSize: 28, fontWeight: 'bold', color: '#6C63FF', marginBottom: 16,
  },
  senhaContainer: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  olho: {
    position: 'absolute',
    right: 12,
  },
  olhoTexto: {
    fontSize: 18,
  },
});