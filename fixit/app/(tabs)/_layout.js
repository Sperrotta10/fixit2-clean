import { Stack, Tabs, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Globals from '../../services/server/config_ip';

export default function TabsLayout() {
    const [role, setRole] = useState(null);

    useEffect(() => {
        const fetchUserRole = async () => {
            try {
                const token = await AsyncStorage.getItem('userToken');
                if (!token) {
                    console.error('Token no encontrado');
                    return;
                }

                const response = await fetch(`http://${Globals.getIp()}:${Globals.getPort()}/decodificarToken`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ token }),
                });

                if (response.ok) {
                    const data = await response.json();
                    setRole(data.rol);
                } else {
                    console.error('Error al obtener el rol');
                }
            } catch (error) {
                console.error('Error al obtener el token:', error);
            }
        };

        fetchUserRole();
    }, []);

    if (role === null) {
        return <Text>Cargando...</Text>; // Componente de carga
    }

    // Condicional para redirigir a diferentes grupos de tabs
    return (
        <Tabs>
            {role === 'tecnicos' ? (
                <Tabs.Screen
                    name="tecnicosTabs"
                    options={{ tabBarLabel: 'Tecnicos' }}
                    redirect="/(tabs-tech)/Home"  // Redirigir a la ruta de tecnico
                />
            ) : (
                <Tabs.Screen
                    name="UserTabs"
                    options={{ tabBarLabel: 'Usuarios' }}
                    redirect="/(tabs-user)/Home"  // Redirigir a la ruta de usuario
                />
            )}
        </Tabs>
    );
}
