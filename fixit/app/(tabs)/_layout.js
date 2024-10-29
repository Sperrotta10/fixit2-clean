import { Stack, Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from 'react-native'; // Asegúrate de importar Image

export default function TabsLayout() {   
    const insets = useSafeAreaInsets();  
    
    return (
        <>
            <Stack.Screen options={{headerBackVisible:false}}/>
            
            <Tabs
                sceneContainerStyle={{paddingBottom: insets.bottom, backgroundColor: 'white'}}
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {paddingBottom:10, marginBottom: insets.bottom, height: 60, backgroundColor: 'white'},
                    tabBarLabelStyle: {fontSize: 16, fontFamily: 'MadimiOne', color: '#162855'},
                }}
            >
                
                <Tabs.Screen 
                    name="Home"
                    options={{
                        tabBarLabel: 'Inicio',
                        tabBarIcon: () => (
                            <Image 
                                source={require('../../assets/home-icon.png')} // Ruta de tu imagen de inicio
                                style={{ width: 24, height: 24 }} // Ajusta el tamaño según sea necesario
                            />
                        ),
                    }}
                />

                <Tabs.Screen 
                    name="Services"
                    options={{
                        tabBarLabel: 'Servicios',
                        tabBarIcon: () => (
                            <Image 
                                source={require('../../assets/bombilla.png')} // Ruta de tu imagen de servicios
                                style={{ width: 24, height: 24 }} // Ajusta el tamaño según sea necesario
                            />
                        ),
                    }}
                />

                <Tabs.Screen 
                    name="Chat"
                    options={{
                        tabBarLabel: 'Mensajes',
                        tabBarIcon: () => (
                            <Image 
                                source={require('../../assets/conversacion.png')} // Ruta de tu imagen de servicios
                                style={{ width: 24, height: 24 }} // Ajusta el tamaño según sea necesario
                            />
                        ),
                    }}
                />

            </Tabs>
        </>
    );
};
