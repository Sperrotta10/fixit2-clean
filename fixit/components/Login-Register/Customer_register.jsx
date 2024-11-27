import { Text, TextInput, Pressable, Alert } from 'react-native';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Radio_Button } from './RadioButton';
import ModalTerminos from './ModalTerminos'; // Importamos el modal
import Globals from '../../services/server/config_ip';

export function Customer_register() {
    const insets = useSafeAreaInsets();  
    const [modalVisible, setModalVisible] = useState(false);
    const [tipo, setTipo] = useState(1);  // Cambiamos 'var tipo' a un estado

    // entrada de datos
    const [nombre, set_nombre] = useState("");
    const [apellido, set_apellido] = useState("");
    const [email, set_email] = useState("");
    const [telefono, set_telefono] = useState("");
    const [password, set_password] = useState("");
    const [direccion, set_direccion] = useState("");

    // estados para los radio buttons
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

    // obtenemos config para las fetch
    const IP = Globals.getIp();
    const PORT = Globals.getPort();


    const router = useRouter(); // Usa useRouter para la navegación
    
    function modal(num){
        setTipo(num);  // Cambiamos el valor del estado 'tipo'
        setModalVisible(true);  // Mostramos el modal
    }

    // funcion para redirigir al login
    const handleLoginRedirect = () => {
        router.push('/Customer_Login'); // Redirigir a la página de inicio de sesión
      };

    // funcion para registrarse el cliente
    const register_cliente = async () => {

        const datos_cliente = {
            nombre : nombre,
            apellido : apellido,
            email : email,
            password : password,
            telefono : telefono
            
        }

        console.log(`http://${IP}:${PORT}/register`);
        console.log(datos_cliente);

        try{
            const response = await fetch(`http://${IP}:${PORT}/register`, {
                method : 'POST',
                headers : {
                    'Content-Type': 'application/json',
                },
                body : JSON.stringify(datos_cliente),
            });
    
            if(!response.ok){
                if (response.status === 404) {
                    console.log(`La URL http://${IP}:${PORT}/register no se encontró.`);
                    Alert.alert("Error en el registro");

                
                } else if(response.status === 400){
                    handleLoginRedirect() // si el status es 400 el register ya existe, entonces lo rederijimos al login
                    Alert.alert("Message","Ya estas Registrado.");
                } else {
                    Alert.alert("Error","Ha ocurrido un error al Registrarse.");
                    throw new Error(`Error en la solicitud: ${response.status}`);
                }
                return
            } else {
                console.log("Respuesta Exitosa");
                Alert.alert("Éxito", "El Register fue exitoso.");
                handleLoginRedirect();
            }

        } catch(error) {

            console.log("Error en el registro", error);

        }
        
    }

    return (
        <View style={{paddingRight: insets.right, paddingLeft: insets.left,gap:15,paddingTop: insets.top}}>
            <Text style={styles.text_Principal}>Registro de Cliente</Text>
            
            <View style={{gap:15,alignItems:'flex-start'}}>
                <TextInput 
                    style={styles.input}
                    placeholder='Nombre'
                    value = {nombre}
                    onChangeText = {set_nombre}
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Apellido'
                    value = {apellido}
                    onChangeText = {set_apellido}
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Correo Electronico'
                    keyboardType='email-address'
                    value = {email}
                    onChangeText = {set_email}
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Contraseña'
                    secureTextEntry={true}
                    value = {password}
                    onChangeText = {set_password}
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Numero Telefónico'
                    keyboardType='phone-pad'
                    value = {telefono}
                    onChangeText = {set_telefono}
                />
        
                    
                <View style={{marginLeft:insets.top}}>
                    <Text style={styles.text_Secundario}>¿Ya tienes cuenta? 
                        
                        <Text 
                            style={{ color: '#216EEF', opacity: 1 }} 
                            onPress={handleLoginRedirect} 
                        >
                            Ingresa Aquí
                        </Text>
                    </Text>
                </View>

                <View style={{display: 'flex', flexDirection:'row',flexWrap:'wrap', marginLeft:25}}>
                    <Radio_Button text={'Acepto los términos y condiciones de uso.'} value={'Terminos'} checked={acceptedTerms} setChecked={setAcceptedTerms} />
                    <Pressable style={{justifyContent:'center'}} onPress={() => {modal(1)}}>
                        <Text style={styles.text_modal}> Leer</Text>
                    </Pressable>

                    <Radio_Button text={'Acepto la política de privacidad.'} value={'Privacidad'} checked={acceptedPrivacy} setChecked={setAcceptedPrivacy} />
                    <Pressable style={{justifyContent:'center'}} onPress={() => {modal(2)}}>
                        <Text style={styles.text_modal}> Leer</Text>
                    </Pressable>
                </View>
            </View>
            
            <View style={{alignItems:'flex-end',marginRight:30,marginTop:insets.top}}>
                
                <Pressable
                    onPress={register_cliente}
                    style={{backgroundColor: '#216EEF', borderRadius: 10, width: 140,height:40,alignContent:'center',justifyContent:'center',alignItems:'center', borderColor:'#216EEF', borderWidth: 1.5}} 
                    disabled={!acceptedTerms || !acceptedPrivacy || nombre === '' || email === '' || telefono === '' || password === ''}
                >
                    <Text 
                        style={{color:'white', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                        Registrarse
                    </Text>
                </Pressable>
                
            </View>
            
            <ModalTerminos 
                modalVisible={modalVisible} 
                setModalVisible={setModalVisible} 
                tipo={tipo}  // Pasamos el valor de 'tipo' al modal
            />
        </View>
    );
};

const styles = StyleSheet.create({
    text_Principal: {
        color: '#162855',
        fontSize: 26,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        margin: 10,
        marginBottom: 10
    },
    text_Secundario: {
        color: '#162855',
        fontSize: 16,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        opacity: 0.7,
        marginBottom:10,
        justifyContent: 'center'
    },
    input: {
        borderBottomColor: '#162855',
        borderBottomWidth:1,
        padding:5,
        width:300,
        alignContent:'center',
        alignSelf:'center',
        margin:10
    },
    text_modal: {
        color: '#216EEF',
        fontSize: 13,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        opacity: 0.7,
        textAlignVertical:'center',
    }
});
