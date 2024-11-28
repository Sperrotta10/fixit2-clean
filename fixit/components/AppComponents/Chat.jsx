import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import Globals from '../../services/server/config_ip';

export function Chat() {
    const [tokenData, setTokenData] = useState(null);  // Para almacenar el token decodificado
    const [contacts, setContacts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [role, setRole] = useState(null);  // Aquí controlamos el rol
    const router = useRouter();

    // obtenemos config para las fetch
    const IP = Globals.getIp();
    const PORT = Globals.getPort();

    // Función para obtener el token y decodificarlo
    async function getTokenData() {
        try {
            const token = await AsyncStorage.getItem('userToken');
            //console.log('Token obtenido:', token);

            if (!token) {
                console.error('Token no encontrado');
                return;
            }

            const response = await fetch(`http://${IP}:${PORT}/decodificarToken`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token }),  // Enviamos el token como JSON en el body
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Token decodificado:', data);

                // Guardamos el token decodificado en AsyncStorage para acceso futuro
                await AsyncStorage.setItem('decodedToken', JSON.stringify(data));

                // Establecer el estado con el objeto decodificado
                setTokenData(data);  // Puedes usar este setState para manejar el estado de todo el token

            } else {
                const errorData = await response.json();
                setError(errorData.error || 'Error desconocido');
            }

        } catch (error) {
            console.error('Error al obtener el token:', error);
            setError('Error al obtener el token');
        }
    }


    // UseEffect para cargar los contactos según el rol
    useEffect(() => {
        const fetchContacts = async () => {
            // Primero, verificamos si los datos del token ya están cargados en el estado
            if (!tokenData) {
                // Si no tenemos el token decodificado, lo obtenemos
                await getTokenData();
                return;
            }
    
            const role = tokenData.rol; // Extraemos el rol del token decodificado
            if (!role) {
                console.error('Rol no encontrado en el token');
                return;
            }
    
            // Si ya tenemos el rol, procedemos a cargar los contactos
            setLoading(true);
            try {
                let response;
    
                if (role === 'usuario') {
                    // Si es un usuario, obtenemos los técnicos
                    response = await fetch(`http://${IP}:${PORT}/obtener_tecnicos`);
                } else if (role === 'tecnico') {
                    // Si es un técnico, obtenemos los usuarios
                    response = await fetch(`http://${IP}:${PORT}/obtener_usuarios`);
                } else {
                    throw new Error("Rol desconocido");
                }
    
                const data = await response.json();
                setContacts(data[0]); // Suponemos que la respuesta es un array con los contactos
            } catch (error) {
                console.error('Error al obtener contactos:', error);
                setError('No se pudieron cargar los contactos. Intenta nuevamente.');
            } finally {
                setLoading(false);
            }
        };
    
        fetchContacts();
    }, [tokenData]);  // Dependencia: cuando tokenData cambie, se ejecutará este efecto
    

    const handleSelectContact = async (id) => {
        try {
            // Verificamos que el ID esté definido antes de guardar
            if (id) {

                const role = tokenData.rol;

                if(role === 'usuario'){

                    //console.log('ID seleccionado:', id);
                    //console.log(tokenData);
                    //console.log(tokenData.user_id);
                    await AsyncStorage.setItem('selectedChatId', id.toString());
                    await AsyncStorage.setItem('userId', tokenData.user_id.toString()); // Puedes cambiar esto por el ID del usuario actual si lo tienes

                } else if (role === 'tecnico') {
                    
                    //console.log('ID seleccionado:', id);
                    //console.log(tokenData.user_id);
                    await AsyncStorage.setItem('selectedChatId', tokenData.user_id.toString());
                    await AsyncStorage.setItem('userId', id.toString()); // Puedes cambiar esto por el ID del usuario actual si lo tienes
                }
                
                // Navegar a la pantalla del chat
                router.push('/Chat_message');
            } else {
                console.error('El ID del contacto no está definido');
            }
        } catch (error) {
            console.error('Error al guardar el ID en AsyncStorage:', error);
        }
    };

    if (loading) {
        return <Text>Cargando contactos...</Text>;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Selecciona un Contacto para Chatear</Text>
            {error && <Text style={{ color: 'red' }}>{error}</Text>}
            <FlatList
                data={contacts}
                renderItem={({ item }) => {
                    // Verificamos que cada item tenga un ID antes de intentar acceder
                    const contactId = item.id_usuario || item.id_tecnico;

                    if (!contactId) {
                        return null; // Si el ID no está definido, no renderizamos este contacto
                    }

                    // Condicional para renderizar diferente según el rol
                    const isUsuario = item.hasOwnProperty('especializaciones'); // Si tiene "especializaciones", es un técnico
                    return (
                        <View style={styles.item}>
                            <Text style={styles.name}>{item.nombre} {item.apellido}</Text>
                            {isUsuario && (
                                <Text style={styles.specialty}>{item.especializaciones}</Text> // Si es un técnico, mostramos especialización
                            )}
                            <Button
                                title="Seleccionar"
                                onPress={() => handleSelectContact(contactId)} 
                                color="#6200EE"
                            />
                        </View>
                    );
                }}
                keyExtractor={item => (item.id_usuario || item.id_tecnico)?.toString() || 'undefined'} // Aseguramos que el key sea único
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
