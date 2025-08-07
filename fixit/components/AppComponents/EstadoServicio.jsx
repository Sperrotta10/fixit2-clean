import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EstadoSolicitud = ({ estado }) => {
  // Determina el estilo basado en el estado
  const getEstadoStyle = () => {
    switch (estado) {
      case 'Completada':
        return [styles.estado, styles.estadoCompletada];
      case 'En progreso':
        return [styles.estado, styles.estadoProgreso];
      case 'Cancelada':
        return [styles.estado, styles.estadoCancelada];
      default:
        return styles.estado;
    }
  };

  return (
    <View style={getEstadoStyle()}>
      <Text style={styles.estadoText}>{estado}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  estado: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 5,
    minWidth: 100,
  },
  estadoCompletada: {
    backgroundColor: '#4CAF50', // Verde
  },
  estadoProgreso: {
    backgroundColor: '#FFC107', // Amarillo
  },
  estadoCancelada: {
    backgroundColor: '#F44336', // Rojo
  },
  estadoText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});

export default EstadoSolicitud;
