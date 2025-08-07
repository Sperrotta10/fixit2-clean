import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TecnicoRecomendado from './TechRecomendado';

export function MejoresTecnicos({ titulo = "Técnicos Destacados del Mes", tecnicos = [] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>{titulo}</Text>
      {tecnicos.map((tecnico, index) => (
        <TecnicoRecomendado
          key={index} // Asigna un identificador único
          nombre={tecnico.nombre}
          descripcion={tecnico.descripcion}
          imagen={tecnico.imagen}
          onPerfilPress={tecnico.onPerfilPress}
          rating={tecnico.rating}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingTop: 20,
    flex: 1,  // Esto permite que el contenedor ocupe todo el espacio disponible
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B48B2',
    textAlign: 'center',
    marginBottom: 10,
  },
});
