import React, { useState } from 'react';
import { Text, View, StyleSheet, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CuadroConTextoImagen } from './Card'; // Asegúrate de que la ruta sea correcta
import { useNavigation } from '@react-navigation/native';

export function Servicios() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation(); 
  
  const [mostrarTarjetas, setMostrarTarjetas] = useState(true);
  const [opcionesSeleccionadas, setOpcionesSeleccionadas] = useState([]);
  
  // Estado para almacenar las opciones elegidas
  const [opcionesElegidas, setOpcionesElegidas] = useState([]);

  const opciones = [
    { id: 1, text: 'Línea Blanca', value: 'linea_blanca', imageUrl: require('../../assets/lineablanca.png') },
    { id: 2, text: 'Tecnología', value: 'tecnologia', imageUrl: require('../../assets/chat.png') },
    { id: 3, text: 'Electrodomésticos', value: 'electrodomesticos', imageUrl: require('../../assets/electrodomesticos.png') },
  ];

  const nuevasOpcionesPorServicio = {
    1: [
      { id: 4, text: 'Instalación de Línea Blanca', value: 'instalacion_linea_blanca', imageUrl: require('../../assets/lineablanca.png') },
      { id: 5, text: 'Reparación de Línea Blanca', value: 'reparacion_linea_blanca', imageUrl: require('../../assets/lineablanca.png') },
    ],
    2: [
      { id: 6, text: 'Soporte Técnico', value: 'soporte_tecnico', imageUrl: require('../../assets/chat.png') },
      { id: 7, text: 'Venta de Accesorios', value: 'venta_accesorios', imageUrl: require('../../assets/chat.png') },
    ],
    3: [
      { id: 8, text: 'Asesoría en Compras', value: 'asesoria_compras', imageUrl: require('../../assets/electrodomesticos.png') },
      { id: 9, text: 'Mantenimiento de Electrodomésticos', value: 'mantenimiento_electrodomesticos', imageUrl: require('../../assets/electrodomesticos.png') },
    ],
  };

  // Función para agregar un valor a la lista de opciones elegidas
  const agregarValorALista = (value) => {
    setOpcionesElegidas(prev => [...prev, value]); // Usar el valor anterior del estado para agregar el nuevo
    console.log('Opciones elegidas:', [...opcionesElegidas, value]); // Imprimir la lista actualizada
  };

  const manejarPresion = (id, value) => {
    setOpcionesSeleccionadas(nuevasOpcionesPorServicio[id]);
    agregarValorALista(value);
    setMostrarTarjetas(false);
  };
  
  const manejarSeleccionSubOpcion = (value) => {
    // Agregar la subopción a la lista de elegidas y navegar al mapa
    agregarValorALista(value);
    navigation.navigate('Mapa', { categoria: value });
  };
  
  const manejarRegresar = () => {
    setOpcionesElegidas([]); // Vaciar la lista de opciones elegidas
    console.log(opcionesElegidas); // Verificar que la lista está vacía
    setMostrarTarjetas(true);
    setOpcionesSeleccionadas([]); // Resetea las opciones seleccionadas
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
                onPress={() => manejarPresion(opcion.id, opcion.value)} // Pasar el id y value de la opción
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
                onPress={() => manejarSeleccionSubOpcion(opcion.value)} // Navegar directamente al mapa
              />
            ))}
            <Pressable onPress={manejarRegresar} style={styles.regresar}>
              <Image 
                source={require('../../assets/volver.png')} // Ruta de la imagen de la flecha hacia atrás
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
