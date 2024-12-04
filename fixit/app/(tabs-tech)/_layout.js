import { Tabs, Stack, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image, StyleSheet, Pressable } from 'react-native';

export default function TecnicosTabsLayout() {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    return (

        <>
            <Stack.Screen
                options={{
                headerTitle: "FixIt",
                headerRight: () => (
                    <Pressable onPress={() => router.push("/Perfil")}>
                    <Image
                        source={require('../../assets/shinji.jpg')}
                        style={styles.headerImage}
                    />
                    </Pressable>
                ),
                headerTitleAlign: 'center',
                headerStyle: {
                    backgroundColor: 'white',
                    justifyContent: 'center',
                },
                }}
            />

            <Tabs
                sceneContainerStyle={{ paddingBottom: insets.bottom, backgroundColor: 'white' }}
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        paddingBottom: 10,
                        marginBottom: insets.bottom,
                        height: 60,
                        backgroundColor: 'white',
                    },
                    tabBarLabelStyle: {
                        fontSize: 16,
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
                                source={require('../../assets/casita.png')}
                                style={{ width: 24, height: 24 }}
                            />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="Requests"
                    options={{
                        tabBarLabel: 'Solicitudes',
                        tabBarIcon: () => (
                            <Image
                                source={require('../../assets/bandeja_entrada.png')}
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
                                source={require('../../assets/conversacion.png')}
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
        marginBottom: 5,
        borderRadius: 20,
        marginRight: 10,
    },
});
