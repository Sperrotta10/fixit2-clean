import { Slot } from 'expo-router'
import {  StyleSheet, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


import { useFonts } from 'expo-font'; 
import * as SplashScreen from 'expo-splash-screen'; 
import {useEffect} from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [loaded, error] = useFonts({
      'MadimiOne': require('../assets/fonts/MadimiOne.ttf'),
    });
   
    useEffect(() => {
      if (loaded || error) {
        SplashScreen.hideAsync();
      }
    }, [loaded, error]);
   
    if (!loaded && !error) {
      return null;
    }
   
    return (
     <Layout />
    )
   }


export  function Layout() {

    return (
        <ScrollView>
        <SafeAreaView style={{alignItems:'center'}}> 
            
                <Text style={styles.text_Principal}>FixIt</Text>
                <Slot />
            
        </SafeAreaView>
        </ScrollView>
    )
}

const styles=StyleSheet.create({
    text_Principal: {
        color: '#162855',
        fontSize: 26,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        margin: 10,
        marginBottom: 30,
        alignContent:'center',
    }
}
)