import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TecnicoRecomendado from './TechRecomendado';

export function MejoresTecnicos() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Técnicos Destacados del Mes</Text>
        <TecnicoRecomendado
          nombre="Juan Perez"
          descripcion="Especialista en Refrigeracion"
          imagen={require('../../../assets/profile-images/programador.png')}
          onPerfilPress={() => console.log('Ver perfil de Santigol')}
          rating={4}
        />
        <TecnicoRecomendado
          nombre="Luis Martinez"
          descripcion="Experto en tecnologia"
          imagen={require("../../../assets/profile-images/bombero.png")}
          onPerfilPress={() => console.log("Ver perfil de Rodrigol")}
          rating={4}
        />
        <TecnicoRecomendado
          nombre="Carlos Araujo"
          descripcion="Especialista en lineas Blancas"
          imagen={require("../../../assets/profile-images/indie.png")}
          onPerfilPress={() => console.log("Ver perfil de Yisugol")}
          rating={4}
        />
        <TecnicoRecomendado
          nombre="Sebastian Gimenez"
          descripcion="Especialista en Electrodomesticos"
          imagen={require("../../../assets/profile-images/soldado.png")}
          onPerfilPress={() => console.log("Ver perfil de Carlucho")}
          rating={4}
        />
        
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
  scrollContent: {
    paddingBottom: 20, // Espacio adicional para el contenido dentro del ScrollView
    
  },
});
