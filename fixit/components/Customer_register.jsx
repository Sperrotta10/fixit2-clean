import { Text, Image, TextInput, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';
import { Link } from 'expo-router'

export function Customer_register() {
    const insets = useSafeAreaInsets();  

    return (
        <View style={{paddingRight: insets.right, paddingLeft: insets.left,gap:15}}>
            <View>
                <Image source={require('../assets/LoginIMG.png')} style={{ width: 350, height: 200 }} />
            </View>

            <Text style={styles.text_Principal}>Registro</Text>
            
            <View style={{gap:15,alignItems:'flex-start'}}>
                <TextInput 
                    style={styles.input}
                    placeholder='Nombre de Usuario'
                    keyboardType='email-address'
                >
                </TextInput>

                <TextInput 
                    style={styles.input}
                    placeholder='Correo Electronico'
                >
                </TextInput>   

                <TextInput 
                    style={styles.input}
                    placeholder='Contraseña'
                    secureTextEntry={true}                >
                </TextInput>                
            
                <View style={{marginLeft:30}}>
                    <Text style={styles.text_Secundario}>Ya tienes cuenta? 
                        <Link asChild style={{color:'#216EEF',opacity:1}} href={'/Customer_Login'}>
                            <Text> Ingresa Aqui</Text>
                        </Link>
                    </Text>
                </View>
            </View>
            
            <View style={{alignItems:'flex-end',marginRight:30,marginTop:80}}>
                <Link asChild href={"/home"}>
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