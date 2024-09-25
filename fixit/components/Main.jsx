import { Text, Image,Button,Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';


export function Main() {
 
    const insets = useSafeAreaInsets();  
    
    return (
        
    <View style={{paddingTop: insets.top, paddingRight: insets.right, paddingLeft: insets.left,gap:20}}>
            <View style={{margin:20}}>
            <Image source={require('../assets/LoginIMG.png')} style={{ width: 350, height: 200, margin:10 }} />
            </View>

            <Text style={styles.text_Principal}>Bienvenido a FixItll</Text>
            
            <View style={{marginBottom:20}}>
            <Text style={styles.text_Secundario}>El lugar donde encuentras la </Text>
            <Text style={styles.text_Secundario}>solucion a tus problemas</Text>
            </View>

            <Text style={styles.text_Terciario}>Que modo deseas usar?</Text>

            <View style={{flexDirection: 'column', alignItems:'center', margin: 20, gap: 20}}>
                <Button 
                title='Cliente' 
                style={styles.Client_Button}
                onPress={() => Alert.alert('Eres un papu cliente :V')}
                />

                <Button 
                title='Técnico' 
                style={styles.Technician_Button}
                onPress={() => Alert.alert('Eres un papu técnico :V')}
                />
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
        margin: 20,
        justifyContent: 'center'
    },
    Client_Button: {
        backgroundColor: '#00000',
        borderRadius: 20,
        padding: 10,
        margin: 10,
        width: 200,
        fontFamily: 'MadimiOne',
        fontSize: 26,
    },
    Technician_Button: {
        borderRadius: 20,
        
        padding: 10,
        margin: 10,
        width: 200,
        fontFamily: 'MadimiOne',
        fontSize: 26,

        
    },
  });
  

