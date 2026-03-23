import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#6C63FF' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name = "login" options={{ headerShown: false }} />

      <Stack.Screen name="home" options={{ title: 'início' }} />

      <Stack.Screen name="home2" options={{ title: 'início' }} />

      <Stack.Screen name="ex1" options={{ title: 'Exercício 1 - Maioridade' }} />

      <Stack.Screen name="ex2" options={{ title: 'Exercício 2 - IMC' }} />

    </Stack>
  );
}