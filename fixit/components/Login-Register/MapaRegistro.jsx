import React, { useState, useEffect, useRef } from 'react';
import { Image, Alert, StyleSheet, Text, TouchableOpacity, View, Modal, ScrollView} from 'react-native';
import MapView, { Callout, Marker, PROVIDER_GOOGLE, Region, Polygon} from 'react-native-maps';
import { useSafeAreaInsets, useRoute } from 'react-native-safe-area-context';
import { useNavigation } from 'expo-router';
//import { markers } from '../../../assets/markers';  // Asegúrate de tener tus datos de marcador en este archivo

const INITIAL_REGION = {
  latitude: 10.2,
  longitude: -68,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export const markers = [
  { name: 'La Viña', latitude: 10.217334, longitude: -68.018102, icon: require('../../assets/iconoMarcadores.png') }, 
  { name: 'El Viñedo', latitude: 10.213069, longitude: -68.014626, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'Prebo', latitude: 10.20440, longitude: -68.02108, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'El bosque', latitude: 10.196063, longitude: -68.025883, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'Guataparo', latitude: 10.189082, longitude: -68.050486, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'Lomas del Este', latitude: 10.192715, longitude: -67.995726, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'La Trigaleña', latitude: 10.204203, longitude: -67.996670, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'Trigal Sur', latitude: 10.211806, longitude: -67.995640, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'Trigal Centro', latitude: 10.215983, longitude: -67.997889, icon: require('../../assets/iconoMarcadores.png') },
  { name: 'Trigal Norte', latitude: 10.225655, longitude: -67.999134, icon: require('../../assets/iconoMarcadores.png') },
  // otros marcres
];  

const tecnicosPorCiudad = [
  {
    nombre: "Juan Perez",
    descripcion: "Especialista en Refrigeración",
    imagen: require("../../assets/profile-images/programador.png"),
    onPerfilPress: () => console.log("Ver perfil de Juan Perez"),
    rating: 4,
  },
  {
    nombre: "Luis Martinez",
    descripcion: "Experto en tecnología",
    imagen: require("../../assets/profile-images/bombero.png"),
    onPerfilPress: () => console.log("Ver perfil de Luis Martinez"),
    rating: 5,
  },
  {
    nombre: "Jesus Araujo",
    descripcion: "Especialista en Líneas Blancas",
    imagen: require("../../assets/profile-images/indie.png"),
    onPerfilPress: () => console.log("Ver perfil de Carlos Araujo"),
    rating: 3,
  },
];

export function MapaRegistro() {
  const insets = useSafeAreaInsets();
  const mapRef = useRef(null); 
  const navigation = useNavigation();
  const route = useRoute(); // Usamos useRoute para acceder a los parámetros pasados

  // Obtén la función handleZonaSeleccionada pasada desde la pantalla anterior
  const { handleZonaSeleccionada } = route.params;

  // Estado para manejar el modal
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState(null);

  const onMarkerSelected = (marker) => {
    setSelectedMarker(marker); // Guardar datos del marcador seleccionado
    setModalVisible(true); // Mostrar el modal
  };

  const closeModal = () => {
    setModalVisible(false); // Ocultar el modal
  };

  // Configuración para el botón de navegación
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={focusMap}>
          <View style={{ padding: 10 }}>
            <Text>Focus</Text>
          </View>
        </TouchableOpacity>
      ),
    });
  }, []);

  const focusMap = () => {
    mapRef.current?.animateToRegion(INITIAL_REGION);
  };

  const onRegionChange = (region) => {
    console.log(region);
  };

  // Simula una selección de zona (esto debe reemplazarse por la lógica de tu mapa)
  const zonaSeleccionada = 'Zona 1'; // O el valor seleccionado por el usuario

  // Función para seleccionar la zona y regresar a la pantalla anterior
  const seleccionarZona = ( zonaSeleccionada) => {
    handleZonaSeleccionada(zonaSeleccionada); // Actualizar la zona en Tech_register
    navigation.goBack(); // Regresar a la pantalla anterior
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <MapView
        style={styles.map}
        initialRegion={INITIAL_REGION}
        showsUserLocation
        showsMyLocationButton
        provider={PROVIDER_GOOGLE}
        ref={mapRef}
        //onRegionChangeComplete={onRegionChange}
      >
        {/* Agregar marcadores */}
        {markers.map((marker, index) => (
          
          <Marker
            key={index}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            onPress={() => onMarkerSelected(marker.name)}
          >
            {/* Contenedor de la imagen personalizada */}
            <Image
              source={marker.icon}
              style={styles.icon} // Estilo para ajustar tamaño
            />
          </Marker>
        ))}
      </MapView>
      {/* Modal para mostrar la información */}
      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {/* Título dinámico con el nombre de la zona */}
            <Text style={styles.modalTitle}>{selectedMarker}</Text>
            
            {/* Botón para agregar ciudad */}
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => {
                seleccionarZona(marker.name);
                closeModal();
              }}
            >
              <Text style={styles.addButtonText}>Agregar ciudad</Text>
            </TouchableOpacity>

            {/* Botón para cerrar */}
            <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 40, // Ajusta el tamaño del ícono aquí
    height: 40, // Ajusta el tamaño del ícono aquí
    resizeMode: 'contain', // Asegura que la imagen no se deforme
  },
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 550,
  },
  closeButton: {
    marginTop: 20,
    alignSelf: "center",
    padding: 10,
    backgroundColor: "#007BFF",
    borderRadius: 5,
  },
  closeButtonText: {
    color: "white",
    fontWeight: "bold",
  },

  container: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    maxHeight: "80%", // Asegura que el modal no ocupe toda la pantalla
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  scrollContent: {
    paddingBottom: 20, // Espacio adicional para evitar que el contenido quede cortado
  },
  closeButton: {
    marginTop: 10,
    alignSelf: "center",
    padding: 10,
    backgroundColor: "#007BFF",
    borderRadius: 5,
  },
  closeButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  addButton: {
    backgroundColor: "#007BFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginBottom: 10,
  },
  addButtonText: {
    color: "white",
    fontSize: 16,
  },
});
