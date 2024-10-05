import { Text, TextInput, Pressable } from 'react-native';
import React, { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';
import { Link } from 'expo-router'
import { Radio_Button } from './RadioButton';
import ModalTerminos from './ModalTerminos'; // Importamos el modal

export function Customer_register() {
    const insets = useSafeAreaInsets();  
    const [modalVisible, setModalVisible] = useState(false);
    const [tipo, setTipo] = useState(1);  // Cambiamos 'var tipo' a un estado
    
    function modal(num){
        setTipo(num);  // Cambiamos el valor del estado 'tipo'
        setModalVisible(true);  // Mostramos el modal
    }

    return (
        <View style={{paddingRight: insets.right, paddingLeft: insets.left,gap:15,paddingTop: insets.top}}>
            <Text style={styles.text_Principal}>Registro de Cliente</Text>
            
            <View style={{gap:15,alignItems:'flex-start'}}>
                <TextInput 
                    style={styles.input}
                    placeholder='Nombre de Usuario'
                    keyboardType='email-address'
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Correo Electronico'
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Numero Telefónico'
                />
                <TextInput 
                    style={styles.input}
                    placeholder='Contraseña'
                    secureTextEntry={true}
                />                
            
                <View style={{marginLeft:insets.top}}>
                    <Text style={styles.text_Secundario}>¿Ya tienes cuenta? 
                        <Link asChild style={{color:'#216EEF',opacity:1}} href={'/Customer_Login'}>
                            <Text> Ingresa Aquí</Text>
                        </Link>
                    </Text>
                </View>

                <View style={{display: 'flex', flexDirection:'row',flexWrap:'wrap', marginLeft:25}}>
                    <Radio_Button text={'Acepto los términos y condiciones de uso.'} value={'Terminos'} />
                    <Pressable style={{justifyContent:'center'}} onPress={() => {modal(1)}}>
                        <Text style={styles.text_modal}> Leer</Text>
                    </Pressable>

                    <Radio_Button text={'Acepto la política de privacidad.'} value={'Privacidad'}/>
                    <Pressable style={{justifyContent:'center'}} onPress={() => {modal(2)}}>
                        <Text style={styles.text_modal}> Leer</Text>
                    </Pressable>
                </View>
            </View>
            
            <View style={{alignItems:'flex-end',marginRight:30,marginTop:insets.top}}>
                <Link asChild href={"/Customer_Login"}>
                    <Pressable
                        style={{backgroundColor: '#216EEF', borderRadius: 10, width: 140,height:40,alignContent:'center',justifyContent:'center',alignItems:'center', borderColor:'#216EEF', borderWidth: 1.5}} 
                    >
                        <Text 
                            style={{color:'white', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                            Registrarse
                        </Text>
                    </Pressable>
                </Link>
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
