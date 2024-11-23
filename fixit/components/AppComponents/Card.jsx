import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

export function CuadroConTextoImagen({ text, imageUrl, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.cuadro, pressed && styles.cuadroPresionado]}>
      <Image 
        source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl} // Acepta URLs y `require()`
        style={styles.imagen}
        resizeMode="cover"
      />
      <Text style={styles.texto}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cuadro: {
    width: 180,
    height: 150,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    padding: 10,
    borderWidth: 2,
    borderColor: '#162855',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    marginBottom: 20,
  },
  cuadroPresionado: {
    opacity: 0.8, // Cambia la opacidad al presionar
  },
  imagen: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },
  texto: {
    fontSize: 18,
    color: '#162855',
    fontFamily: 'MadimiOne',
  },
});
