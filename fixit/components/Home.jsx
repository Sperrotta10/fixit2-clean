import { Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View,StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
 
export function Home() {
 
    const insets = useSafeAreaInsets();  
    
    return (
        
        
    <View style={{paddingRight: insets.right, paddingLeft: insets.left,gap:20,backgroundColor:'white'}}>
        <ScrollView>
            <Text style={styles.text_Principal}>Bienvenido a Fixit</Text>
        </ScrollView>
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
  

