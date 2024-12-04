import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, FlatList, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import Globals from '../../services/server/config_ip';
import { TouchableOpacity } from 'react-native';

export function Chat() {
    const [tokenData, setTokenData] = useState(null);  // Para almacenar el token decodificado
    const [contacts, setContacts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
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
                            <View style={{flexDirection:'column',maxWidth:200,justifyContent:'flex-start'}}>
                                <Text style={styles.name}>{item.nombre} {item.apellido}</Text>
                                {isUsuario && (
                                    <Text style={styles.specialty}>{item.especializaciones}</Text> // Si es un técnico, mostramos especialización
                                )}
                            </View>
                            <TouchableOpacity 
                                style={styles.chatButton} 
                                onPress={() =>handleSelectContact(contactId)}>
                                <Image
                                    source={require('../../assets/conversacion.png')}
                                    style={styles.icon}
                                />
                                <Text style={styles.chatText}>Chat</Text>
                            </TouchableOpacity>
                        </View>
                    );
                }}
                keyExtractor={item => (item.id_usuario || item.id_tecnico)?.toString() || 'undefined'} // Aseguramos que el key sea único
            />
        </View>
    );
}
const styles = StyleSheet.create({
    // Contenedor principal
    container: {
      flex: 1,
      padding: 20,
      justifyContent: 'center',
      gap: 30,
      backgroundColor: '#fff', // Fondo general suave
    },
    // Título de la pantalla o sección
    title: {
      color: '#162855',
      fontSize: 22,
      textAlign: 'center',
      fontFamily: 'MadimiOne',
      fontWeight: '600',
    },
    // Estilo para cada tarjeta
    item: {
      marginBottom: 20,
      padding: 10,
      borderRadius: 12, // Bordes más redondeados
      backgroundColor: '#ffffff', // Fondo blanco limpio
      borderWidth: 1, // Agrega un borde sutil
      borderColor: '#e0e0e0', // Color del borde
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 4 },
      elevation: 3, // Sombra más ligera
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignContent: 'center',
    },
    // Nombre principal en la tarjeta
    name: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#1B48B2', // Azul principal
      marginBottom: 8, // Separación del siguiente elemento
      alignSelf: 'center',
    },
    // Especialidad o subtítulo
    specialty: {
      fontSize: 14,
      color: '#6b6b6b', // Gris para subtítulos
      marginVertical: 5,
      lineHeight: 20, // Mejora la legibilidad
    },
        // Estilo del botón de chat
    chatButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        maxHeight: 40,
        alignSelf: 'center',
        paddingHorizontal: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#1B48B2',
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
        elevation: 3, // Sombra en Android
    },
    // Estilo del texto del botón de chat
    chatText: {
        fontSize: 14,
        color: '#1B48B2',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    // Estilo del ícono de la imagen
    icon: {
        width: 20,
        height: 20,
    },


  });
  