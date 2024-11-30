import React, { useState, useEffect } from 'react';
import { Text, ScrollView, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { useRouter, useNavigationContainerRef } from 'expo-router';
import { StackActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Elemento = ({ content,imageUrl,onPress }) => {
  return (
    <Pressable 
        style={styles.card}
        onPress={() => onPress ? onPress() : null}
     >
      <View style={styles.row}>

        <Image
             style={styles.Img}
             source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl} // Acepta URLs y require()

        />
          <Text style={styles.title}>{content}</Text>
      </View>
    </Pressable>
  );
};

const PerfilCard = ({ Nombre,Apellido,imageUrl }) => {
    
    return (
        <View style={styles.column}>
          <Image
               style={styles.profileImage}
               source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl} // Acepta URLs y require()
          />
            <Text style={styles.UserName}>{Nombre} {Apellido}</Text>
        </View>
    );
};



export function Perfil() {
    const router = useRouter();
    const rootNavigation = useNavigationContainerRef();

    const insets = useSafeAreaInsets();

    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');


    const cerrar_seccion = async () => {
      try {
        // Eliminar el token del almacenamiento local
        await AsyncStorage.removeItem('userToken');
    
        // Redirigir al usuario al login
        rootNavigation.dispatch(StackActions.popToTop());
        router.replace('/');
    
      } catch (error) {
        console.error("Error al cerrar sesión:", error);
      }
    }

    // Recupera los datos de AsyncStorage
    const loadUserDataFromStorage = async () => {
      try {
        const data_perfil = await AsyncStorage.getItem('dataPerfil');
        const perfil = JSON.parse(data_perfil);
        const nombreStored = perfil[0].nombre;
        const apellidoStored = perfil[0].apellido;

        if (nombreStored) setNombre(nombreStored);
        if (apellidoStored) setApellido(apellidoStored);

      } catch (error) {
        console.error('Error al obtener datos de AsyncStorage', error);
      }
    };

    useEffect(() => {
      loadUserDataFromStorage(); // Llama a esta función al cargar el componente
    }, []);

    return (
      <View
        style={{
          paddingRight: insets.right,
          paddingLeft: insets.left,
          marginTop: 10,
          backgroundColor: 'white',
        }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 , gap:10,alignItems:"center" }}>
          
          <PerfilCard
            Nombre={nombre}
            Apellido={apellido}
            imageUrl={require('../../../assets/shinji.jpg')}
          />
          
          <Elemento
            content="Editar Perfil"
            imageUrl={require('../../../assets/editing.png')}
            onPress={() => router.push('/EditarPerfil')}

          />

          <Elemento
            content="Contraseña y Seguridad"
            imageUrl={require('../../../assets/politica-de-privacidad.png')}
            onPress={() => router.push('/PasswordSecurity')}

          />

          <Elemento
            content="Cerrar Sesión"
            imageUrl={require('../../../assets/logout.png')}
            onPress={cerrar_seccion}

          />

          <Elemento
            content="Eliminar Cuenta"
            imageUrl={require('../../../assets/trash.png')}
            onPress={() => console.log('Eliminar Cuenta')}

          />

        </ScrollView>
      </View>
    );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    shadowColor: '#000',
    elevation: 5,
    width: "80%",
    minHeight: 60, // Aseguramos un tamaño mínimo mayor
    justifyContent: "center",
  },
  column: {
    marginVertical: 10,
    marginHorizontal: 20,
    flexDirection: 'column',
    shadowColor: '#000',
    elevation: 5,
    gap: 20,
    backgroundColor: '#f9f9f9',
    width: "80%",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 10, // Espaciado entre imagen y texto
  },
  UserName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B48B2',
    backgroundColor: '#f9f9f9',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B48B2',
    marginBottom: 5,
    textAlign: 'center', // Centrar texto
    lineHeight: 20, // Espacio vertical para evitar cortes
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    resizeMode: 'cover',
  },
  Img: {
    width: 25,
    height: 25,
  },
});
