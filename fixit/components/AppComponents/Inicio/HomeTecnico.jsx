import { Text, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Anuncio from './Anuncio';
import { MejoresTecnicos } from './TecnicosdelMes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Globals from '../../../services/server/config_ip';

const Elemento = ({ title, description, buttonText, ruta }) => {
  const router = useRouter();
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {description && <Text style={styles.description}>{description}</Text>}
        </View>
        {buttonText && (
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push(ruta)}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export function Home() {
  const insets = useSafeAreaInsets();

  const [tokenData, setTokenData] = useState(null);

  // obtenemos config para las fetch
  const IP = Globals.getIp();
  const PORT = Globals.getPort();

  // Función para obtener el token y decodificarlo
  async function getTokenData() {
    try {
        const token = await AsyncStorage.getItem('userToken');
        //console.log('Token obtenido:', token);

        if (!token) {
            console.error('Token no encontrado');
            return;
        }

        const response = await fetch(`http://${IP}:${PORT}/decodificarToken`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token }),  // Enviamos el token como JSON en el body
        });

        if (response.ok) {
            const data = await response.json();
            console.log('Token decodificado:', data);

            // Establecer el estado con el objeto decodificado
            setTokenData(data);  // Puedes usar este setState para manejar el estado de todo el token

        } else {
            const errorData = await response.json();
            setError(errorData.error || 'Error desconocido');
        }

    } catch (error) {
        console.error('Error al obtener el token:', error);
        setError('Error al obtener el token');
    }
  }
  
  useEffect(() => {
    const loadUserData = async () => {
      if (!tokenData) {
        await getTokenData();
        return;
      }
  
      const email = tokenData?.user_email;
      if (!email) return;
  
      try {
        const response = await fetch(`http://${IP}:${PORT}/obtener_info_perfil`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
  
        if (response.ok) {
          const data = await response.json();
          console.log(`Data: ${JSON.stringify(data, null, 2)}`)
          await AsyncStorage.setItem('dataPerfil', JSON.stringify(data));

        } else {
          console.error('Error en la respuesta de la API:', response.statusText);
        }
      } catch (error) {
        console.error('Error al obtener los datos del perfil:', error);
      }
    };
  
    loadUserData();
  }, [tokenData]);

  return (
    <View
      style={{
        paddingRight: insets.right,
        paddingLeft: insets.left,
        marginTop: 10,
        backgroundColor: 'white',
      }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 , gap:20 }}>
        <Elemento
          title="Tienes solicitudes?"
          description="Revisa en tu bandeja de Solicitudes"
          buttonText="Ir"
          ruta="/(tabs-tech)/Requests"
        />
        <Anuncio
          title="Nestlé: Calidad que une a las familias"
          description="Visita nuestro sitio web para conocer más sobre nuestros productos."
          buttonText="Ir al sitio"
          imageUrl={require("../../../assets/nestle.png")}
          URL="https://www.nestle.com"
        />
        <MejoresTecnicos />
        
        <Elemento
          title="Tienes Algun Problema?"
          description="Contáctanos para ayudarte"
          buttonText="Ir"
          ruta="/Help"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  text_Principal: {
    color: '#162855',
    fontSize: 26,
    textAlign: 'center',
    fontFamily: 'MadimiOne',
    margin: 10,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B48B2',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#1957DC',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#162855',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
});
