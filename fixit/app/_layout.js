import { Stack } from 'expo-router';
import { Text, StyleSheet } from 'react-native';

import { useFonts } from 'expo-font'; 
import * as SplashScreen from 'expo-splash-screen'; 
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Globals from '../services/server/config_ip';
import { useRouter } from 'expo-router'; // Importar useRouter

SplashScreen.preventAutoHideAsync();

const verificarSesion = async (navigate) => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    console.log(token);

    if (token) {
      // Validar el token con el servidor
      const IP = Globals.getIp();
      const PORT = Globals.getPort();

      const response = await fetch(`http://${IP}:${PORT}/validate-token`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        // Token válido
        console.log('Token válido, sesión activa.');
        navigate('/(tabs)/Home'); // Cambia '/home' por tu ruta principal
      } else {
        // Token inválido
        console.log('Token inválido o expirado.');
        await AsyncStorage.removeItem('userToken');
      }
    } else {
      // No hay token
      console.log('No se encontró un token.');
    }
  } catch (error) {
    console.log('Error al verificar la sesión:', error);
  }
};

export default function RootLayout() {
  const [loaded, error] = useFonts({
    MadimiOne: require('../assets/fonts/MadimiOne.ttf'),
  });

  const router = useRouter(); // Obtener el objeto router

  useEffect(() => {
    const init = async () => {
      if (loaded || error) {
        await SplashScreen.hideAsync();
        // Verificar la sesión al cargar la app
        await verificarSesion(router.replace); // Pasar router.replace a la función
      }
    };

    init();
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return <Layout />;
}

export function Layout() {
  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: 'white' },
        headerTitle: (props) => <Text style={styles.text_Principal}>FixIt</Text>,
        headerTitleStyle: {
          fontFamily: 'MadimiOne',
          fontSize: 26,
          color: '#162855',
          textAlign: 'center',
        },
        headerShadowVisible: false,
        headerTitleAlign: 'center',
      }}
    />
  );
}

const styles = StyleSheet.create({
  text_Principal: {
    color: '#162855',
    fontSize: 26,
    textAlign: 'center',
    fontFamily: 'MadimiOne',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
