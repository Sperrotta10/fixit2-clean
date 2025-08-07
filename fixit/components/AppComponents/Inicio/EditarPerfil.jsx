import { ScrollView, Image, Text, Pressable } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import TextField from './TextField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Globals from '../../../services/server/config_ip';

export function EditarPerfil() {
  const insets = useSafeAreaInsets();

  const [placeHoldernombre, placeHoldersetNombre] = useState('');
  const [placeHolderapellido, placeHoldersetApellido] = useState('');
  const [placeHoldertelefono, placeHoldersetTelefono] = useState('');
  const [placeHolderemail, placeHoldersetEmail] = useState('');

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [telefono, setTelefono] = useState('');

  // obtenemos config para las fetch
  const IP = Globals.getIp();
  const PORT = Globals.getPort();

  // Recupera los datos de AsyncStorage
  const loadUserDataFromStorage = async () => {
    try {
      const data_perfil = await AsyncStorage.getItem('dataPerfil');
      const perfil = JSON.parse(data_perfil);

      const nombreStored = perfil[0].nombre;
      const apellidoStored = perfil[0].apellido;
      const telefonoStored = perfil[0].telefono;
      const emailStored = perfil[0].email;

      if (nombreStored) placeHoldersetNombre(nombreStored);
      if (apellidoStored) placeHoldersetApellido(apellidoStored);
      if (telefonoStored) placeHoldersetTelefono(telefonoStored);
      if (emailStored) placeHoldersetEmail(emailStored);

    } catch (error) {
      console.error('Error al obtener datos de AsyncStorage', error);
    }
  };

  useEffect(() => {
    loadUserDataFromStorage(); // Llama a esta función al cargar el componente
  }, []);

  const update_dataPerfil = async () => {

    let data = {email : placeHolderemail}
    let modifications = {};

    if(nombre !== placeHoldernombre && nombre !== '' && nombre.length >= 2){
      modifications["nombre"] = nombre;
    } else {
      console.log("error al actualizar el nombre");
    }

    if(apellido !== placeHolderapellido && apellido !== '' && apellido.length >= 2  ) {
      modifications["apellido"] = apellido;
    } else {
      console.log("error al actualizar el apellido");
    }

    if(telefono !== placeHoldertelefono && telefono !== '' && (telefono.length > 10 && telefono.length < 12)) {
      modifications["telefono"] = telefono;
    } else {
      console.log("error al actualizar el numero de telefono");
    }

    if(Object.keys(modifications).length === 0) {

      console.log("No hay modificaciones")
      return;
    } 

    data["modifications"] = modifications;

    console.log(data);

    try {
      const response = await fetch(`http://${IP}:${PORT}/updateProfile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data), // Enviar las modificaciones
      });
  
      if (response.ok) {

        // Actualizar AsyncStorage con los nuevos datos
        const perfilActualizado = {
          ...modifications,
          email: placeHolderemail, // Mantén el email actual
          nombre: modifications.nombre || placeHoldernombre,
          apellido: modifications.apellido || placeHolderapellido,
          telefono: modifications.telefono || placeHoldertelefono,
        };

        await AsyncStorage.setItem(
          'dataPerfil',
          JSON.stringify([perfilActualizado]) // Actualizar con el nuevo perfil
        );

        console.log("Datos actualizados con éxito en AsyncStorage.");
        // Actualiza los placeholders para reflejar los cambios en la UI
        if (modifications.nombre) placeHoldersetNombre(modifications.nombre);
        if (modifications.apellido) placeHoldersetApellido(modifications.apellido);
        if (modifications.telefono) placeHoldersetTelefono(modifications.telefono);

        setNombre('');
        setApellido('');
        setTelefono('');
        console.log("Datos actualizados con éxito.");

      } else {
        console.log("Error al actualizar los datos.");
      }
    } catch (error) {
      console.error("Error en la solicitud:", error);
    }


  }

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
            placeholder={placeHoldernombre} 
            value={nombre}
            onChangeText={setNombre}
        />

        <TextField 
            label="Apellido" 
            placeholder={placeHolderapellido} 
            value={apellido}
            onChangeText={setApellido}
        />

        <TextField 
            label="Correo Electrónico" 
            placeholder={placeHolderemail}
            editable={false}
        />

        <TextField 
            label="Numero de Telefono" 
            placeholder={placeHoldertelefono}
            value={telefono}
            onChangeText={setTelefono}
        />

        <View style={{width:'80%',paddingTop:insets.top,alignItems:'flex-end'}}>
            <Pressable
            onPress={(update_dataPerfil)}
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
