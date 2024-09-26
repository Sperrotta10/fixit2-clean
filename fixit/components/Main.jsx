import { Text, Image,Button,Alert, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';
import { Link } from 'expo-router';
 
export function Main() {
 
    const insets = useSafeAreaInsets();  
    
    return (
        
        
    <View style={{paddingRight: insets.right, paddingLeft: insets.left,gap:20}}>
            <View>
            <Image source={require('../assets/LoginIMG.png')} style={{ width: 350, height: 200 }} />
            </View>

            <Text style={styles.text_Principal}>Bienvenido a FixIt</Text>
            
            <View style={{marginBottom:20}}>
            <Text style={styles.text_Secundario}>El lugar donde encuentras la </Text>
            <Text style={styles.text_Secundario}>solucion a tus problemas</Text>
            </View>

            <Text style={styles.text_Terciario}>Que modo deseas usar?</Text>

            <View style={{flexDirection: 'column', alignItems:'center', margin: 20, gap: 20}}>
                
                <Link asChild href={"/loginClient"}>
                    <Pressable
                    style={{backgroundColor: '#216EEF', borderRadius: 10, width: 140,height:40,alignContent:'center',justifyContent:'center',alignItems:'center'}} 
                    >
                        <Text 
                        style={{color:'white', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                            Cliente
                        </Text>
                    </Pressable>
                </Link>

                <Link asChild href={"/loginTecnico_1"}>
                    <Pressable
                    style={{backgroundColor: '#ffff', borderRadius: 10, width: 140,height:40,alignContent:'center',justifyContent:'center',alignItems:'center', borderColor:'#216EEF', borderWidth: 1.5}} 
                    >
                        <Text 
                        style={{color:'#216EEF', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                            Técnico
                        </Text>
                    </Pressable>
                </Link>
            </View> 
    </View>
  );
}

const styles = StyleSheet.create({
    text_Principal: {
        color: '#162855',
        fontSize: 26,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        margin: 10,
        marginBottom: 30
    },
    text_Secundario: {
        color: '#162855',
        fontSize: 16,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        opacity: 0.7,
        
        justifyContent: 'center'
    },
    text_Terciario: {
        color: '#162855',
        fontSize: 13,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        opacity: 0.6,
        marginTop: 20,
        justifyContent: 'center'
    },
  
        
    
  });
  

