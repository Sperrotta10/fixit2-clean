import { ScrollView, Image, Text, Pressable } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import TextField from './TextField';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Globals from '../../../services/server/config_ip';

export function PasswordSecurity() {
  const insets = useSafeAreaInsets();

  // Estados para almacenar las contraseñas
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [email,setEmail] = useState('');

  // obtenemos config para las fetch
  const IP = Globals.getIp();
  const PORT = Globals.getPort();

  async function obtener_datos() {

    try {
        const data_perfil = await AsyncStorage.getItem('dataPerfil');
        const perfil = JSON.parse(data_perfil);

        return perfil[0].email;  // Devuelve el email directamente.

    } catch (error) {
        console.log("Error al obtener los datos", error);
        return null;  // Retorna null si ocurre un error
    }
  }
  
  const handleSave = async () => {

    const emailFromStorage = await obtener_datos();  // Obtén el email directamente de AsyncStorage
    console.log('Email obtenido:', emailFromStorage);

    console.log('Contraseña Actual:', currentPassword);
    console.log('Contraseña Nueva:', newPassword);
    console.log('Confirmar Contraseña:', confirmPassword);

    // Verificar si el email y las contraseñas están presentes
    if (!emailFromStorage.trim() || !currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
        console.log('Faltan datos para completar la solicitud');
        return;
    }

    try {
        const response = await fetch(`http://${IP}:${PORT}/comparar_password`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: emailFromStorage, password: currentPassword }),
        });

        if(response.ok) {

            if (newPassword === confirmPassword) {
                console.log('Contraseñas coinciden. Guardando cambios...');

                try {
                    const responseChange = await fetch(`http://${IP}:${PORT}/change_password`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email: emailFromStorage, password : confirmPassword }),
                    });

                    if(responseChange.ok) {
                        console.log("Password actualizado con exito!!");
                        setCurrentPassword('');
                        setNewPassword('');
                        setConfirmPassword('');
                    }

                } catch (error) {
                    console.log("Error al actualizar la password", error);
                }

            } else {
                console.log('Las contraseñas no coinciden.');
            }
        } else {
            console.log('Error en la comparación de la contraseña');
        }
        
    } catch (error) {
        console.log("Error al obtener una respuesta", error);
    }
  }
    



  return (
    <View
      style={{
        paddingRight: insets.right,
        paddingLeft: insets.left,
        marginTop: 10,
        backgroundColor: 'white',
        flex: 1, // Asegura que el View ocupe toda la pantalla disponible
      }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, gap: 20, alignItems: 'center' }}>
        
        
        <Text style={styles.screenTitle}>Cambiar Contraseña</Text>
        
        <TextField 
          label="Contraseña Actual" 
          placeholder="Ingrese la contraseña actual" 
          secureTextEntry={true}
          value={currentPassword}
          onChangeText={setCurrentPassword}
        />
        <TextField 
          label="Contraseña Nueva" 
          placeholder="Ingrese la contraseña nueva"
          secureTextEntry={true}
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <TextField 
          label="Confirmar Contraseña" 
          placeholder="Confirmar contraseña nueva"
          secureTextEntry={true}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        
        {/* Botón de guardar cambios */}
        <View style={styles.buttonContainer}>
          <Pressable
            onPress={handleSave}
            style={styles.saveButton}
          >
            <Text style={styles.saveButtonText}>Guardar Cambios</Text>
          </Pressable>
        </View>
        
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1B48B2',
    marginBottom: 20,
  },
  buttonContainer: {
    width: '80%',
    paddingTop: 20,
    alignItems: 'flex-end',
  },
  saveButton: {
    backgroundColor: '#216EEF',
    borderRadius: 10,
    width: 180,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#216EEF',
    borderWidth: 1.5,
  },
  saveButtonText: {
    color: 'white',
    fontFamily: 'MadimiOne',
    letterSpacing: 0.2,
    fontSize: 16,
  },
});
