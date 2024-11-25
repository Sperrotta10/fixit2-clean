import React, { useState, useEffect, useRef } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Callout, Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from 'expo-router';
import { markers } from '../../../assets/markers';  // Asegúrate de tener tus datos de marcador en este archivo

const INITIAL_REGION = {
  latitude: 10.2,
  longitude: -68,
  latitudeDelta: 0.07,
  longitudeDelta: 0.07
};

export function Mapa() {
  const insets = useSafeAreaInsets();
  const mapRef = useRef(null);
  const navigation = useNavigation();

  // Configuración para el botón de navegación
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={focusMap}>
          <View style={{ padding: 10 }}>
            <Text>Focus</Text>
          </View>
        </TouchableOpacity>
      )
    });
  }, []);

  // Función para hacer zoom en un lugar específico
  const focusMap = () => {
    const GreenBayStadium = {
      latitude: 44.5013,
      longitude: -88.0622,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1
    };

    mapRef.current?.animateToRegion(GreenBayStadium);
  };

  // Maneja la selección de un marcador
  const onMarkerSelected = (marker) => {
    Alert.alert(marker.name);
  };

  // Callback para cuando la región cambia
  const onRegionChange = (region) => {
    console.log(region);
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
        onRegionChangeComplete={onRegionChange}
      >
        {/* Agregar marcadores */}
        {markers.map((marker, index) => (
          <Marker
            key={index}
            title={marker.name}
            coordinate={marker}
            onPress={() => onMarkerSelected(marker)}
          >
            <Callout>
              <View style={{ padding: 10 }}>
                <Text style={{ fontSize: 24 }}>Técnico</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
