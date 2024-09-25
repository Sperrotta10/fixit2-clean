import { Text, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';


export function Main() {
 
    const insets = useSafeAreaInsets();  
    
    return (
        
    <View style={{paddingTop: insets.top, paddingRight: insets.right, paddingLeft: insets.left}}>
            <View style={{margin:20}}>
            <Image source={require('../assets/LoginIMG.png')} style={{ width: 350, height: 200 }} />
            </View>
            <Text style={styles.text}>Bienvenido a FixIt</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    text: {
        color: '#162855',
        fontSize: 26,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        
    }
  });
  

