import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Radio_Button } from './RadioButton';
import ModalTerminos from './ModalTerminos'; // Importamos el modal
import Globals from '../../services/server/config_ip';

export function Tech_register() {
    const insets = useSafeAreaInsets();  
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        password: '',
        telefono: '',
        direccion: '',
        especializaciones: '',
        certificaciones: '',
        anosExp: '',
        categorias: [], // Se manejarán como IDs seleccionados
        empresa: '',
        cargo: '',
        descripcion: '',
        fecha_inicio: '',
        fecha_fin: ''
    });

    const [step, setStep] = useState(1); // Paso actual (1, 2 o 3)
    const [modalVisible, setModalVisible] = useState(false);
    const [tipo, setTipo] = useState(1);  // Cambiamos 'var tipo' a un estado
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

    // obtenemos config para las fetch
    const IP = Globals.getIp();
    const PORT = Globals.getPort();

    const router = useRouter(); // Usa useRouter para la navegación

    const categoriasDisponibles = [
        { id: 1, nombre: 'Electricidad' },
        { id: 2, nombre: 'Plomería' },
        { id: 3, nombre: 'Reparación de electrodomésticos' },
    ];

    function modal(num) {
        setTipo(num);  
        setModalVisible(true);  
    }

    // funcion para redirigir al login
    const handleLoginRedirect = () => {
        router.push('/Tech_Login'); 
    };

    const handleRegister = () => {
        if (!formData.nombre || !formData.apellido || !formData.email || !formData.password || !formData.empresa || !formData.cargo) {
            Alert.alert('Error', 'Todos los campos son obligatorios.');
            return;
        }

        fetch('https://tu-api/register-tecnico', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
        })
        .then((response) => response.json())
        .then((data) => {
            if (data.success) {
                Alert.alert('Éxito', '¡Técnico registrado correctamente!');
            } else {
                Alert.alert('Error', 'Ocurrió un problema al registrar el técnico.');
            }
        })
        .catch((error) => console.error(error));
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Registro de Técnico</Text>

            {/* Paso 1: Información Básica */}
            {step === 1 && (
                <View>
                    <TextInput style={styles.input} placeholder="Nombre" value={formData.nombre} onChangeText={(text) => setFormData({ ...formData, nombre: text })} />
                    <TextInput style={styles.input} placeholder="Apellido" value={formData.apellido} onChangeText={(text) => setFormData({ ...formData, apellido: text })} />
                    <TextInput style={styles.input} placeholder="Correo Electrónico" keyboardType="email-address" value={formData.email} onChangeText={(text) => setFormData({ ...formData, email: text })} />
                    <TextInput style={styles.input} placeholder="Contraseña" secureTextEntry={true} value={formData.password} onChangeText={(text) => setFormData({ ...formData, password: text })} />
                    <TextInput style={styles.input} placeholder="Teléfono" keyboardType="phone-pad" value={formData.telefono} onChangeText={(text) => setFormData({ ...formData, telefono: text })} />
                    <TextInput style={styles.input} placeholder="Dirección" value={formData.direccion} onChangeText={(text) => setFormData({ ...formData, direccion: text })} />

                    <View style={styles.linkContainer}>
                        <Text style={styles.text_Secundario}>¿Ya tienes cuenta? 
                            <Text style={styles.linkText} onPress={handleLoginRedirect}> Ingresa Aquí</Text>
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.button} onPress={() => setStep(2)}>
                        <Text style={styles.buttonText}>Siguiente</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Paso 2: Información Detallada */}
            {step === 2 && (
                <View>
                    <TextInput style={styles.input} placeholder="Especializaciones" value={formData.especializaciones} onChangeText={(text) => setFormData({ ...formData, especializaciones: text })} />
                    <TextInput style={styles.input} placeholder="Certificaciones" value={formData.certificaciones} onChangeText={(text) => setFormData({ ...formData, certificaciones: text })} />
                    <TextInput style={styles.input} placeholder="Años de experiencia" keyboardType="numeric" value={formData.anosExp} onChangeText={(text) => setFormData({ ...formData, anosExp: text })} />

                    <Text style={styles.label}>Categorías:</Text>
                    {categoriasDisponibles.map((categoria) => (
                        <TouchableOpacity key={categoria.id} style={styles.checkboxContainer} onPress={() => {
                            const selected = formData.categorias.includes(categoria.id);
                            const updatedCategorias = selected
                                ? formData.categorias.filter((id) => id !== categoria.id)
                                : [...formData.categorias, categoria.id];
                            setFormData({ ...formData, categorias: updatedCategorias });
                        }}>
                            <Text style={styles.checkbox}>{formData.categorias.includes(categoria.id) ? '☑️' : '⬜'}</Text>
                            <Text style={styles.checkboxLabel}>{categoria.nombre}</Text>
                        </TouchableOpacity>
                    ))}

                    <TouchableOpacity style={styles.button} onPress={() => setStep(3)}>
                        <Text style={styles.buttonText}>Siguiente</Text>
                    </TouchableOpacity>

                    
                </View>
            )}

            {/* Paso 3: Experiencia Laboral */}
            {step === 3 && (
                <View>
                    <TextInput style={styles.input} placeholder="Empresa" value={formData.empresa} onChangeText={(text) => setFormData({ ...formData, empresa: text })} />
                    <TextInput style={styles.input} placeholder="Cargo" value={formData.cargo} onChangeText={(text) => setFormData({ ...formData, cargo: text })} />
                    <TextInput style={styles.input} placeholder="Descripción" value={formData.descripcion} onChangeText={(text) => setFormData({ ...formData, descripcion: text })} />
                    <TextInput style={styles.input} placeholder="Fecha de inicio" value={formData.fecha_inicio} onChangeText={(text) => setFormData({ ...formData, fecha_inicio: text })} />
                    <TextInput style={styles.input} placeholder="Fecha de finalización" value={formData.fecha_fin} onChangeText={(text) => setFormData({ ...formData, fecha_fin: text })} />


                    <View style={styles.radioContainer}>
                        <View style={styles.radioAndText}>
                            <Radio_Button text={'Acepto los términos y condiciones de uso.'} value={'Terminos'} checked={acceptedTerms} setChecked={setAcceptedTerms} />
                            <Pressable style={styles.modalLink} onPress={() => {modal(1)}}>
                                <Text style={styles.text_modal}> Leer</Text>
                            </Pressable>
                        </View>

                        <View style={styles.radioAndText}>
                            <Radio_Button text={'Acepto la política de privacidad.'} value={'Privacy'} checked={acceptedPrivacy} setChecked={setAcceptedPrivacy} />
                            <Pressable style={styles.modalLink} onPress={() => {modal(2)}}>
                                <Text style={styles.text_modal}> Leer</Text>
                            </Pressable>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.button} onPress={handleRegister}>
                        <Text style={styles.buttonText}>Registrarse</Text>
                    </TouchableOpacity>
                    
                    <ModalTerminos 
                        modalVisible={modalVisible} 
                        setModalVisible={setModalVisible} 
                        tipo={tipo} 
                    />
                </View>

                
            )}

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { 
        paddingHorizontal: 20,  // Espacio general
        paddingTop: 20, 
        backgroundColor: '#fff', 
        flexGrow: 1,
    },
    title: { 
        color: '#162855',
        fontSize: 26,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        margin: 10,
        marginBottom: 10
    },
    input: { 
        borderBottomColor: '#162855',
        borderBottomWidth: 1,
        padding: 5,
        width: 300,
        alignSelf: 'center',
        marginVertical: 15,  // Aumenta el margen entre los campos de entrada
    },
    label: { 
        fontWeight: 'bold', 
        marginVertical: 20 
    },
    checkboxContainer: { 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 20,  // Aumento el margen inferior para un mejor espaciado
        paddingHorizontal: 20,  // Padding horizontal para las categorías
    },
    checkbox: { 
        fontSize: 18, 
        marginRight: 10 
    },
    checkboxLabel: { 
        fontSize: 16 
    },
    button: { 
        backgroundColor: '#216EEF',
        borderRadius: 10, 
        width: 140,
        height: 40,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#216EEF',
        borderWidth: 1.5,
        alignSelf: 'flex-end',  // Ubica el botón a la derecha
        marginTop: 30, // Aumento el espacio superior para separar del campo anterior
    },
    buttonText: { 
        color: '#fff', 
        fontSize: 16, 
        fontWeight: 'bold',
        fontFamily: 'MadimiOne',
    },
    text_Secundario: { 
        color: '#162855',
        fontSize: 16,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        opacity: 0.7,
        marginBottom:10,
        justifyContent: 'center'
    },
    linkText: { 
        color: '#216EEF', opacity: 1
    },
    radioContainer: { 
        marginVertical: 15,  // Aumento de espacio en la parte superior e inferior de las categorías
        paddingHorizontal: 5, 
    },
    radioAndText: {
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 10
    },
    modalLink: { 
        alignItems: 'center' 
    },
    text_modal: { 
        color: '#216EEF',
        fontSize: 13,
        textAlign: 'center',
        fontFamily: 'MadimiOne',
        opacity: 0.7,
        textAlignVertical:'center',
    },
    linkContainer: { 
        flexDirection: 'row', 
        justifyContent: 'center', 
        marginTop: 15 
    },
});

