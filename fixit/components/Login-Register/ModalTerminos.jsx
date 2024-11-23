import React from 'react';
import { Modal, View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';

const ModalTerminos = ({ modalVisible, setModalVisible, tipo }) => {
  let text = '';

  if (tipo === 1) {
    text = 'Términos y condiciones de fixit.  Aquí puedes incluir todo el texto relacionado con los términos y condiciones que deseas mostrar. Asegúrate de que sea lo suficientemente largo para poder ver el efecto de desplazamiento si es necesario.';
  } else if (tipo === 2) {
    text = 'Política de privacidad de fixit. Aquí puedes incluir todos los detalles sobre cómo se manejarán los datos personales de los usuarios. Debería ser extenso para poder demostrar el desplazamiento.';
  } else {
    text = "Algo salió mal";
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => {
        setModalVisible(!modalVisible);
      }}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          {/* Botón para cerrar en la esquina superior derecha */}
          <Pressable
            style={styles.closeButton}
            onPress={() => setModalVisible(!modalVisible)}>
            <Text style={styles.closeButtonText}>X</Text>
          </Pressable>

          {/* Contenido del modal */}
          <ScrollView contentContainerStyle={styles.scrollView}>
            <Text style={styles.modalText}>{text}</Text>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    maxWidth: '80%',
    maxHeight: '50%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FF0000',
    borderRadius: 20,
    padding: 6,
    zIndex: 1,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'justify',
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: 'center', // Centrar el contenido si es más pequeño que el contenedor
  },
});

export default ModalTerminos;
