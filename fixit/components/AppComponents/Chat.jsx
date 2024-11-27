import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, getDocs } from 'firebase/firestore';
import { database } from '../../services/server/fireBase'; // Asegúrate de que la configuración de Firebase esté correcta
import { useRouter } from 'expo-router';

export function Chat() {
    const [tecnicos, setTecnicos] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchTechnicians = async () => {
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(database, 'Tecnicos'));
                const technicansList = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setTecnicos(technicansList);
            } catch (error) {
                console.error('Error al obtener técnicos:', error);
                setError('No se pudieron cargar los técnicos. Intenta nuevamente.');
            } finally {
                setLoading(false);
            }
        };

        fetchTechnicians();
    }, []);

    const handleSelectTechnician = async (id) => {
        try {
            // Guardar el ID en AsyncStorage
            console.log(id);
            await AsyncStorage.setItem('selectedChatId', id);
            await AsyncStorage.setItem('userId', '2');

            // Navegar a la pantalla del chat
            router.push('/Chat_message');
        } catch (error) {
            console.error('Error al guardar el ID en AsyncStorage:', error);
        }
    };

    if (loading) {
        return <Text>Cargando técnicos...</Text>;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Selecciona un Técnico para Chatear</Text>
            {error && <Text style={{ color: 'red' }}>{error}</Text>}
            <FlatList
                data={tecnicos}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text style={styles.name}>{item.nombre}</Text>
                        <Text style={styles.specialty}>{item.especialidad}</Text>
                        <Button
                            title="Seleccionar"
                            onPress={() => handleSelectTechnician(item.id)} 
                            color="#6200EE"
                        />
                    </View>
                )}
                keyExtractor={item => item.id}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        textAlign: 'center',
        marginBottom: 20,
        fontWeight: 'bold',
    },
    item: {
        marginBottom: 20,
        padding: 15,
        borderRadius: 8,
        backgroundColor: '#f4f4f4',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 3 },
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    specialty: {
        fontSize: 14,
        color: 'gray',
        marginVertical: 5,
    },
});
