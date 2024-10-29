import React, { useState } from 'react';
import { Text, View, StyleSheet, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CuadroConTextoImagen } from './Card'; // Asegúrate de que la ruta sea correcta

export function Servicios() {
  const insets = useSafeAreaInsets();
  
  const [mostrarTarjetas, setMostrarTarjetas] = useState(true);
  const [opcionesSeleccionadas, setOpcionesSeleccionadas] = useState([]);

  const opciones = [
    { id: 1, text: 'Línea Blanca', imageUrl: require('../assets/electrodomesticos.png') },
    { id: 2, text: 'Tecnología', imageUrl: require('../assets/chat.png') },
    { id: 3, text: 'Electrodomésticos', imageUrl: require('../assets/electrodomesticos.png') },
  ];
  
  const nuevasOpcionesPorServicio = {
    1: [
      { id: 4, text: 'Instalación de Línea Blanca', imageUrl: require('../assets/chat.png') },
      { id: 5, text: 'Reparación de Línea Blanca', imageUrl: require('../assets/chat.png') },
    ],
    2: [
      { id: 6, text: 'Soporte Técnico', imageUrl: require('../assets/chat.png') },
      { id: 7, text: 'Venta de Accesorios', imageUrl: require('../assets/chat.png') },
    ],
    3: [
      { id: 8, text: 'Asesoría en Compras', imageUrl: require('../assets/chat.png') },
      { id: 9, text: 'Mantenimiento de Electrodomésticos', imageUrl: require('../assets/chat.png') },
    ],
  };

  const manejarPresion = (id) => {
    setOpcionesSeleccionadas(nuevasOpcionesPorServicio[id]);
    setMostrarTarjetas(false);
  };

  const manejarRegresar = () => {
    setMostrarTarjetas(true);
    setOpcionesSeleccionadas([]);
  };

  return (
    <View style={{ paddingRight: insets.right, backgroundColor: 'white', paddingLeft: insets.left, alignItems: 'center', flexDirection: 'column' }}>
      <View style={{ alignItems: 'center', gap: 10 }}>
        <Text style={styles.text_Principal}>Elegir Especialidad</Text>
        
        {mostrarTarjetas ? (
          <>
            {opciones.map(opcion => (
              <CuadroConTextoImagen
                key={opcion.id}
                text={opcion.text}
                imageUrl={opcion.imageUrl}
                onPress={() => manejarPresion(opcion.id)} // Pasar el id de la opción
              />
            ))}
          </>
        ) : (
          <>
            {opcionesSeleccionadas.map(opcion => (
              <CuadroConTextoImagen
                key={opcion.id}
                text={opcion.text}
                imageUrl={opcion.imageUrl}
                onPress={() => console.log('Nueva opción presionada')}
              />
            ))}
            <Pressable onPress={manejarRegresar} style={styles.regresar}>
              <Image 
                source={require('../assets/volver.png')} // Ruta de la imagen de la flecha hacia atrás
                style={styles.imagenRegresar}
                resizeMode="fit"
              />
            </Pressable>
          </>
        )}
      </View>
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
  },
  imagenRegresar: {
    width: 40,
    height: 40,
  },
  regresar: {
    alignSelf: 'flex-start',
    marginLeft: 10,
    marginBottom: 10,
  },
});
