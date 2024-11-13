import { Text, Image, TextInput, Pressable, Alert } from 'react-native';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';
import { useRouter,useNavigationContainerRef } from 'expo-router'
import { StackActions } from '@react-navigation/native';




export function LoginClient_1() {
    const insets = useSafeAreaInsets();  
    const rootNavigation = useNavigationContainerRef();

    // entrada de datos
    const [email, set_email] = useState("");
    const [password, set_password] = useState("");

    // Dirección ipv4
    
    const IP='localhost'

    
    // const IP='localhost'

    
    // const IP='localhost'

    
    // const IP='localhost'

    // IP web
    // const IP ='localhost'

    const WEB=3000
    const MOVIL=8081


    const router = useRouter(); // Usa useRouter para la navegación

    // navegation al home
    const navigate = () => {
	    rootNavigation.dispatch(StackActions.popToTop());
	    router.replace('/(tabs)/Home');
    };

    // funcion para navegar a la pagina de register del cliente
    const handleNavigate = () => {
        router.push('/Customer_register'); // Navegar a la nueva página
    };

    // funcion para logear al cliente
    const login_cliente = async () => {

        const datos_cliente = {
            email : email,
            password : password,
        }

        console.log(datos_cliente);

        try{

            const response = await fetch(`http://${IP}:${MOVIL}/login`,{
                method : 'POST',
                headers : {
                    'Content-Type': 'application/json',
                },
                body : JSON.stringify(datos_cliente),
            })

            if(!response.ok){
                if (response.status === 404) {
                    console.log(`La URL http://${IP}:${MOVIL}/login no se encontró.`);
                    Alert.alert("Error al Logearse");
                } else {
                    Alert.alert("Error","Ha ocurrido un error al Logearse.");
                    throw new Error(`Error en la solicitud: ${response.status}`);
                }
                return
            } else {
                console.log("Login Exitoso!");
                Alert.alert("Exito", "Login Exitoso");
                navigate();
            }

        } catch(error) {
            console.log("Error en el login.", error);
        }
    }

    return (
        <View style={{paddingRight: insets.right, paddingLeft: insets.left,gap:15}}>
            <View>
                <Image source={require('../assets/LoginIMG.png')} style={{ width: 350, height: 200 }} />
            </View>

            <Text style={styles.text_Principal}>Inicio de Sesión</Text>
            
            <View style={{gap:15,alignItems:'flex-start'}}>
                <TextInput 
                    style={styles.input}
                    placeholder='Nombre de Usuario/Correo Electronico'
                    keyboardType='email-address'
                    value = {email}
                    onChangeText = {set_email}
                >
                </TextInput>

                <TextInput 
                    style={styles.input}
                    placeholder='Contraseña'
                    secureTextEntry={true} 
                    value = {password}
                    onChangeText = {set_password}               >
                </TextInput>                
            
                <View style={{marginLeft:30}}>
                    <Text style={styles.text_Secundario}>No tienes cuenta? 
                        
                        <Text
                            onPress={handleNavigate} // Cambiar a onPress
                            style={{ color: '#216EEF', opacity: 1 }}
                        > 
                        Crea una nueva
                        </Text>
                        
                    </Text>
                </View>
                
            </View>
            
            <View style={{alignItems:'flex-end',marginRight:30,paddingTop:insets.top}}>
                        <Pressable
                        onPress={login_cliente}
                        style={{backgroundColor: '#216EEF', borderRadius: 10, width: 140,height:40,alignContent:'center',justifyContent:'center',alignItems:'center', borderColor:'#216EEF', borderWidth: 1.5}} 
                        >
                            <Text 
                            style={{color:'white', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                                Iniciar Sesión
                            </Text>
                        </Pressable>
            </View>
            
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
        }

  
        
    
  });