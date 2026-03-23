import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function Home2() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>
        Você está na tela Home2.{'\n'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: 18
  }
  }
);