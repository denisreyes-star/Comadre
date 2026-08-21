import { Inter_400Regular, Inter_700Bold, Inter_900Black, useFonts } from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

// Mantiene la pantalla de carga visible mientras cargan las fuentes
SplashScreen.preventAutoHideAsync();

export default function Layout() {
  // 1. Cargamos las fuentes
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
    Inter_900Black,
  });

  // 2. Ocultamos la pantalla de carga cuando las fuentes ya están listas
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // 3. Evitamos renderizar la app si las fuentes aún no cargan
  if (!loaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Esto permite que cualquier archivo en la carpeta funcione automáticamente sin barras molestas */}
      <Stack.Screen name="index" />
      <Stack.Screen name="dashboard" />
    </Stack>
  );
}