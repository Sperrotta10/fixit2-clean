import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';

const TecnicoRecomendado = ({ nombre, descripcion, imagen, onPerfilPress, rating }) => {
  // Función para renderizar las estrellas según el rating
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Icon
          key={i}
          name={i <= rating ? 'star' : 'star-o'}
          size={16}
          color="#FFD700" // Color dorado para las estrellas
          style={{ marginHorizontal: 1 }}
        />
      );
    }
    return stars;
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPerfilPress}>
      <Image source={imagen} style={styles.profileImage} />
      <View style={styles.infoContainer}>
        <View style={styles.row}>
          <Text style={styles.nombre}>{nombre}</Text>
          <View style={styles.starsContainer}>{renderStars()}</View>
        </View>
        <Text style={styles.descripcion}>{descripcion}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default TecnicoRecomendado;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', // Coloca los elementos en fila
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  infoContainer: {
    flex: 1, // Ocupa el espacio restante
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Separa el nombre y las estrellas
  },
  nombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B48B2',
    flex: 1, // Hace que ocupe todo el espacio posible
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end', // Alinea las estrellas a la derecha
  },
  descripcion: {
    fontSize: 13,
    color: '#555',
    marginTop: 5,
  },
});
