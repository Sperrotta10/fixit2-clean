import { Stack, Tabs, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabsLayout() {
    const insets = useSafeAreaInsets();
    const router = useRouter(); // Obtener el objeto router
    return (
        <>
            <Stack.Screen
                options={{
                    headerTitle: "FixIt", // Título del encabezado
                    headerRight: () => (
                        <Pressable onPress={() => router.push("/Perfil")}>
                            <Image
                            source={require('../../assets/shinji.jpg')} // Ruta de tu imagen
                            style={styles.headerImage}
                            
                            />
                        </Pressable>
                    ),
                    headerTitleAlign: 'center', // Centra el título
                    headerStyle: {
                        backgroundColor: 'white', // Fondo del encabezado
                        justifyContent: 'center', // Centra los elementos del encabezado
                    },
                }}
            />

            <Tabs
                sceneContainerStyle={{ paddingBottom: insets.bottom, backgroundColor: 'white' }}
                screenOptions={{
                    headerShown: false, // Oculta el encabezado por defecto en las Tabs
                    tabBarStyle: {
                        paddingBottom: 10,
                        marginBottom: insets.bottom,
                        height: 60,
                        backgroundColor: 'white',
                    },
                    tabBarLabelStyle: {
                        fontSize: 16,
                        fontFamily: 'MadimiOne',
                        color: '#162855',
                    },
                }}
            >
                <Tabs.Screen
                    name="Home"
                    options={{
                        tabBarLabel: 'Inicio',
                        tabBarIcon: () => (
                            <Image
                                source={require('../../assets/casita.png')} // Ruta de tu imagen de inicio
                                style={{ width: 24, height: 24 }}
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
                                style={{ width: 24, height: 24 }}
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
                                source={require('../../assets/conversacion.png')} // Ruta de tu imagen de mensajes
                                style={{ width: 24, height: 24 }}
                            />
                        ),
                    }}
                />
            </Tabs>
        </>
    );
}

const styles = StyleSheet.create({
    headerImage: {
        width: 40,
        height: 40,
        marginBottom: 5, // Añade espacio entre la imagen y el borde inferior
        borderRadius: 20, // Haz la imagen circular si es un avatar
        marginRight: 10, // Añade espacio entre la imagen y el borde derecho
    },
});
