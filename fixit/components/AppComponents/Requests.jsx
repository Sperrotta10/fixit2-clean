import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ScrollView } from 'react-native';




const Solicitud = ({ titulo, descripcion, estado }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>{titulo}</Text>
        <Text style={styles.estadoText}>{estado}</Text>

      </View>

      <View style={styles.row}>
        <Text style={styles.description}>{descripcion}</Text>
        <TouchableOpacity 
          style={styles.chatButton} 
          onPress={() => console.log('Abrir chat')}>
          <Image
            source={require('../../assets/conversacion.png')}
            style={styles.icon}
          />
          <Text style={styles.chatText}>Chat</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, styles.acceptButton]}
          onPress={() => console.log('Aceptar')}
        >
          <Text style={styles.buttonText}>Aceptar</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.rejectButton]}
          onPress={() => console.log('Rechazar')}
        >
          <Text style={styles.buttonText}>Rechazar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};



export function Bandeja() {
  
  return (
    <View>
      <Text style={styles.text_Principal}>Bandeja de Solicitudes</Text>
          <ScrollView>
            <Solicitud titulo={'solicitud 1'} descripcion={'reparacion de neveras'} estado={'En progreso'}/>
            <Solicitud titulo={'solicitud 1'} descripcion={'reparacion de neveras'} estado={'Completada'}/>
            <Solicitud titulo={'solicitud 1'} descripcion={'reparacion de neveras'} estado={'Cancelada'}/>
            <Solicitud titulo={'solicitud 1'} descripcion={'reparacion de neveras'} estado={'En progreso'}/>
            <Solicitud titulo={'solicitud 1'} descripcion={'reparacion de neveras'} estado={'Cancelada'}/>
            
          </ScrollView>
    </View>


  );
}



const styles = StyleSheet.create({
  text_Principal: {
    color: '#162855',
    fontSize: 24,
    textAlign: 'center',
    fontFamily: 'MadimiOne',
    margin: 20,
    fontWeight: '600',
  },
  
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 10,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    gap: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B48B2',
    flex: 1,
  },
  description: {
    fontSize: 14,
    color: '#6b6b6b',
    flex: 1,
    marginRight: 10,
    marginVertical: 8,
    lineHeight: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 5,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  acceptButton: {
    backgroundColor: '#fff',
    borderColor: '#216EEF',
    borderWidth: 2,
  },
  rejectButton: {
    backgroundColor: '#fff',
    borderColor: '#F44336',
    borderWidth: 2,
  },
  buttonText: {
    color: 'gray', // Color del texto para el botón aceptar
    fontWeight: 'bold',
    fontSize: 14,
  },

  estadoText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8e8e8e',
    backgroundColor: '#f0f0f0',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  // Estilos para el botón de chat
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#1B48B2',
    backgroundColor: '#fff',
  },
  chatText: {
    fontSize: 14,
    color: '#1B48B2',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  icon: {
    width: 20,
    height: 20,
  },
});