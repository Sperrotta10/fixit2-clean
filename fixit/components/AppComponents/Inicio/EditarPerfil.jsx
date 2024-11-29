import { ScrollView, Image, Text, Pressable } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import TextField from './TextField';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function EditarPerfil() {
  const insets = useSafeAreaInsets();

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');

  // Recupera los datos de AsyncStorage
  const loadUserDataFromStorage = async () => {
    try {
      const data_perfil = await AsyncStorage.getItem('dataPerfil');
      const perfil = JSON.parse(data_perfil);

      const nombreStored = perfil[0].nombre;
      const apellidoStored = perfil[0].apellido;
      const telefonoStored = perfil[0].telefono;
      const emailStored = perfil[0].email;

      if (nombreStored) setNombre(nombreStored);
      if (apellidoStored) setApellido(apellidoStored);
      if (telefonoStored) setTelefono(telefonoStored);
      if (emailStored) setEmail(emailStored);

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
      <ScrollView contentContainerStyle={{ flexGrow: 1 , gap:20,alignItems:"center" }}>
        <Image 
            source={require('../../../assets/shinji.jpg')}
            style={styles.profileImage} 
        />
        <Text style={{fontSize:16, fontWeight:'bold',backgroundColor:'#f9f9f9',color:'#1B48B2',borderRadius:10,padding:5}}>Subir imagen</Text>
       
       
        <TextField 
            label="Nombre" 
            placeholder={nombre} 
        />

        <TextField 
            label="Apellido" 
            placeholder={apellido} 
        />

        <TextField 
            label="Correo Electrónico" 
            placeholder={email}
            editable={false}
        />

        <TextField 
            label="Numero de Telefono" 
            placeholder={telefono}
        />

        <View style={{width:'80%',paddingTop:insets.top,alignItems:'flex-end'}}>
            <Pressable
            onPress={() => console.log('Hola')}
            style={{backgroundColor: '#216EEF', borderRadius: 10, width: 140,height:40,justifyContent:'center',alignItems:'center', borderColor:'#216EEF', borderWidth: 1.5}} 
            >
                <Text 
                style={{color:'white', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                    Guardar Cambios
                </Text>
            </Pressable>
        </View>
        

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
UserName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B48B2',
    backgroundColor: '#f9f9f9',
    },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 100,
    objectFit: 'cover',
  },

});
