import { Stack } from 'expo-router'
import { Text, StyleSheet } from 'react-native';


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
                <Stack

                screenOptions={

                
                    {
                      contentStyle: {backgroundColor: 'white'},
                      headerTitle: (props) => (
                        <Text style={styles.text_Principal}>FixIt</Text>
                      ),
                      headerTitleStyle: {
                        fontFamily: 'MadimiOne',
                        fontSize: 26,
                        color: '#162855',
                        textAlign: 'center',
                      },
                      headerShadowVisible: false,
                      headerTitleAlign: 'center',
                      
                      
                     
                    }
                }
                
                />
    )
}


const styles=StyleSheet.create({
  text_Principal: {
      color: '#162855',
      fontSize: 26,
      textAlign: 'center',
      fontFamily: 'MadimiOne',
      alignContent:'center',
      justifyContent:'center',
      alignItems:'center',
  }
})