import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, addDoc, query, orderBy, onSnapshot, where } from 'firebase/firestore';
import { database } from '../../services/server/fireBase';
import { Stack } from 'expo-router';
import Globals from '../../services/server/config_ip';


export function Chat_message() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [userId, setUserId] = useState(null);
  const [technicianId, setTechnicianId] = useState(null);
  const [chatId, setChatId] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // Cargar IDs y rol desde AsyncStorage
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUserId = await AsyncStorage.getItem('userId');
        const storedTechnicianId = await AsyncStorage.getItem('selectedChatId');
        const storedToken = await AsyncStorage.getItem('decodedToken');
        const TokenData = storedToken ? JSON.parse(storedToken) : null;

        if (storedUserId && storedTechnicianId) {
          setUserId(storedUserId);
          setTechnicianId(storedTechnicianId);
          setChatId(`${storedUserId}_${storedTechnicianId}`);
        }

        if (TokenData?.rol) {
          setUserRole(TokenData.rol);
        }
      } catch (error) {
        console.error('Error al cargar los datos de usuario:', error);
      }
    };
    loadUserData();
  }, []);

  // Subscripción a mensajes del chat
  useEffect(() => {
    if (!chatId) return;

    const chatRef = collection(database, 'chat');
    const q = query(chatRef, orderBy('timestamp'), where('chatId', '==', chatId));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedMessages = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(fetchedMessages);
    });

    return () => unsubscribe();
  }, [chatId]);

  // Enviar mensaje
  const handleSend = async () => {
    if (inputMessage.trim() === '' || !userId || !technicianId || !chatId) return;

    try {
      const storedToken = await AsyncStorage.getItem('decodedToken');
      const TokenData = storedToken ? JSON.parse(storedToken) : null;
      if (!TokenData || !TokenData.rol) return; // Verifica que el rol esté definido

      const senderId = TokenData.rol === 'usuario' ? userId : technicianId;
      const receiverId = TokenData.rol === 'usuario' ? technicianId : userId;
      console.log('Datos del mensaje:', { senderId, receiverId, chatId });
      const newMessage = {
        text: inputMessage,
        senderId,
        receiverId,
        chatId,
        timestamp: new Date(),
      };

      const chatRef = collection(database, 'chat');
      await addDoc(chatRef, newMessage);
      setInputMessage('');
    } catch (error) {
      console.error('Error al enviar el mensaje:', error);
    }
  };

  // Manejar solicitud
  const handleRequest = async () => {
    
    const solicitud_servicio = {
      id_request: null, // ID de la solicitud (se genera automáticamente)
      id_usuario : 1, // ID del usuario que hace la solicitud
      id_tecnico : 1, // id_tecnico puede ser null si no está asignado aún
      tipo_servicio: 'reparación', // Tipo de servicio por defecto
      tipo_aparato: 'computadora', // Tipo de aparato por defecto
      descripcion_problema: 'Problema no especificado', // Descripción por defecto
      fecha_solicitud: new Date().toISOString().split('T')[0], // Fecha actual
      estado_servicio: 'pendiente', // Estado inicial
      hora_servicio: new Date().toISOString().split('T')[1].slice(0, 5), // Hora actual
      calificaciones: 2, // Calificación inicial
      estatus_servicio: 'abierto', // Estatus inicial

    };
    const IP = Globals.getIp();
    const PORT = Globals.getPort();
  
    
    const url = `http://${IP}:${PORT}/solicitudes`;
  
    console.log(`URL de la solicitud: ${url}`);
    console.log('Datos del cliente:', solicitud_servicio);
  
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(solicitud_servicio),
      });
  
      if (!response.ok) {
        if (response.status === 404) {
          console.log(`La URL ${url} no se encontró.`);
          Alert.alert('Error', 'No se pudo realizar la solicitud. La URL no se encontró.');
        } else if (response.status === 400) {
          Alert.alert('Información', 'El cliente ya está registrado.');
          console.log('El cliente ya está registrado.');
        } else {
          console.error(`Error en la solicitud: ${response.status}`);
          Alert.alert('Error', 'Ha ocurrido un error al procesar la solicitud.');
        }
        return;
      }
  
      console.log('Respuesta exitosa.');
      Alert.alert('Éxito', 'La solicitud fue procesada exitosamente.');
    } catch (error) {
      console.error('Error en la solicitud:', error);
      Alert.alert('Error', 'Hubo un problema al procesar la solicitud.');
    }
  };
  

  // Renderizar mensajes
  const renderMessage = ({ item }) => {
    const isUserMessage = item.senderId === userId;
    return (
      <View
        style={[
          styles.messageContainer,
          isUserMessage ? styles.sentMessageContainer : styles.receivedMessageContainer,
        ]}
      >
        {!isUserMessage && (
          <Image
            source={require('../../assets/shinji.jpg')} // Aquí puedes poner la imagen del técnico
            style={styles.avatar}
          />
        )}
        <View
          style={[
            styles.messageBubble,
            isUserMessage ? styles.sentMessage : styles.receivedMessage,
          ]}
        >
          <Text style={styles.messageText}>{item.text}</Text>
        </View>
        {isUserMessage && (
          <Image
            source={require('../../assets/shinji.jpg')} // Aquí puedes poner la imagen del usuario
            style={styles.avatar}
          />
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerTitle: 'FixIt Chat',
        }}
      />
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id || item.timestamp.toString()}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatContainer}
      />
      {userRole === 'usuario' && (
        <TouchableOpacity style={styles.requestButton} onPress={handleRequest}>
          <Text style={styles.requestButtonText}>Hacer solicitud</Text>
        </TouchableOpacity>
      )}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe un mensaje..."
          value={inputMessage}
          onChangeText={setInputMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 15,
    backgroundColor: '#007BFF',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  chatContainer: {
    flexGrow: 1,
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  sentMessageContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  receivedMessageContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    margin: 5,
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 15,
  },
  sentMessage: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end',
  },
  receivedMessage: {
    backgroundColor: '#E8E8E8',
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: 16,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  sendButton: {
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 20,
    marginLeft: 10,
  },
  sendButtonText: {
    color: '#fff',
  },
  requestButton: {
    margin: 10,
    padding: 15,
    backgroundColor: '#007BFF',
    borderRadius: 10,
    alignItems: 'center',
  },
  requestButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
