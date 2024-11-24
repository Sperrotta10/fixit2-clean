import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Linking } from 'react-native';

const Anuncio = ({ title, description, imageUrl, URL }) => {

  // Función para abrir la URL en el navegador
  const openURLInBrowser = async () => {
    const url = URL; // Aquí se pasa la URL directamente
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log("No se puede abrir la URL:", url);
      }
    } catch (error) {
      console.log("Error al intentar abrir la URL:", error);
    }
  };

  return (
    <Pressable onPress={openURLInBrowser} style={styles.container}>
      {/* Texto "Anuncio" fuera de la tarjeta */}
      <Text style={styles.anuncioText}>Anuncio</Text>
      
      <View style={styles.card}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {description && <Text style={styles.description}>{description}</Text>}
        </View>

        <Image
          source={imageUrl}  // imageUrl ya es un objeto válido de require
          style={styles.imagen}
          resizeMode="cover"
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
  },
  anuncioText: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#162855',
    textAlign: 'center',  // Centra el texto
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    flexDirection: 'row', // Hacer que los elementos estén uno al lado del otro
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5, // Para sombras en Android
  },
  textContainer: {
    flex: 1, // Asegura que el texto ocupe el espacio disponible
    marginRight: 15, // Espacio entre el texto y la imagen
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
  },
  imagen: {
    width: 100, // Tamaño ajustado para la imagen
    height: 100, // Tamaño ajustado para la imagen
    borderRadius: 10,
  },
});

export default Anuncio;
