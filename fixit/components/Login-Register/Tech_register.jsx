import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { Radio_Button } from './RadioButton';
import ModalTerminos from './ModalTerminos'; // Importamos el modal
import Globals from '../../services/server/config_ip';
import { useNavigation } from '@react-navigation/native';
import MapaRegistro from './MapaRegistro'; // Verifica esta ruta


export function Tech_register() {
    const navigation = useNavigation(); // Inicializa la navegación


    const [showStartDatePicker, setShowStartDatePicker] = useState(false);
    const [showEndDatePicker, setShowEndDatePicker] = useState(false);
    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        email: '',
        password: '',
        telefono: '',
        direccion: '',
        especializaciones: '',
        certificaciones: '',
        years_exp: '',
        categorias: [], // Se manejarán como IDs seleccionados
        empresa: '',
        cargo: '',
        descripcion: '',
        zona: '',
        fecha_inicio: null,
        fecha_fin: null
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
        { id: 2, nombre: 'Dispositivos Tecnologicos' },
        { id: 3, nombre: 'Reparación de electrodomésticos' },
    ];

    // funcion para abrir la modal
    function modal(num) {
        setTipo(num);  
        setModalVisible(true);  
    }

    // funcion para redirigir al login
    const handleLoginRedirect = () => {
        router.push('/Tech_Login'); 
    };

    // funcion para validar si los datos son vacios
    function validate_step1() {
        if (!formData.nombre || !formData.apellido || !formData.email || !formData.password || !formData.telefono || !formData.direccion || !formData.zona) {
            return false;
        }
        return true;
    }

    // funcion para validar si los datos son vacios
    function validate_step2() {
        if (!formData.especializaciones || !formData.certificaciones || !formData.years_exp || !formData.categorias) {
            return false;
        }
        return true;
    }

    // funcion para validar si los datos son vacios
    function validate_step3() {
        if (!formData.empresa || !formData.cargo || !formData.descripcion || !formData.fecha_inicio || !formData.fecha_fin || !acceptedPrivacy || !acceptedTerms) {
            return false;
        }
        return true;
    }



    // funcion para gestionar el register de un tecnico
    const handleRegister = async () => {
        
        console.log("Hola1");
        if(!validate_step1() || !validate_step2() || !validate_step3()) {
            console.log(formData);
            Alert.alert("todos los campos deben ser completados."); 
            return;
        } 
        console.log(formData.zona);
        console.log("Hola2");

        try{

            console.log("Hola3");

            const body = JSON.stringify(formData); 
            console.log('Cuerpo del request:', body); // Aquí puedes verificar el contenido de formData    

            const response = await fetch(`http://${IP}:${PORT}/register_tech`, {
                method : 'POST',
                headers : {
                    'Content-Type': 'application/json',
                },
                body : body,
                
            });
    
            console.log("Hola4");
            if(!response.ok){
                if (response.status === 404) {
                    console.log(`La URL http://${IP}:${PORT}/register no se encontró.`);
                    Alert.alert("Error en el registro");

                
                } else if(response.status === 400){
                    handleLoginRedirect() // si el status es 400 el register ya existe, entonces lo rederijimos al login
                    Alert.alert("Message","Ya estas Registrado.");
                } else {
                    Alert.alert("Error","Ha ocurrido un error al Registrarse.");
                    throw new Error(`Error en la solicitud: ${response.status}`);
                }
                return
            } else {
                console.log("Respuesta Exitosa");
                Alert.alert("Éxito", "El Register fue exitoso.");
                handleLoginRedirect();
            }

        } catch(error) {

            console.log("Error en el registro", error);

        }
        

        
    };

    // Función para mostrar el selector de fecha de inicio
    const showStartDatePickerDialog = () => setShowStartDatePicker(true);

    // Función para mostrar el selector de fecha de fin
    const showEndDatePickerDialog = () => setShowEndDatePicker(true);


    // Función para formatear fechas al formato "YYYY-MM-DD"
    const formatDateToYMD = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Mes comienza desde 0
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    // Función que maneja el cambio de fecha de inicio
    const onStartDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || formData.fecha_inicio;
        setShowStartDatePicker(false);
        setFormData({ 
            ...formData, 
            fecha_inicio: currentDate ? formatDateToYMD(currentDate) : null // Guardamos la fecha formateada
        });
    };

    // Función que maneja el cambio de fecha de fin
    const onEndDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || formData.fecha_fin;
        setShowEndDatePicker(false);
        setFormData({ 
            ...formData, 
            fecha_fin: currentDate ? formatDateToYMD(currentDate) : null // Guardamos la fecha formateada
        });
    };

    // Maneja la selección de zona
    const handleZonaSeleccionada = (zonaSeleccionada) => {
        console.log("Zona seleccionada:", zonaSeleccionada); // Asegúrate de que esta línea muestra el valor esperado
        setFormData((prevFormData) => ({ 
            ...prevFormData, 
            zona: zonaSeleccionada 
        }));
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
                    <View style={styles.inputRow}>
                    {/* Campo de texto "Zona" no editable */}
                    <TextInput
                        style={[styles.input, styles.zonaInput]}
                        placeholder="Zona"
                        value={formData.zona || ''} // Asegúrate de que "zona" está en el estado
                        editable={false} // No editable
                    />
                    
                    {/* Botón para abrir el mapa */}
                    <TouchableOpacity
                        style={styles.mapButton}
                        onPress={() => navigation.navigate('MapaRegistro', {
                            handleZonaSeleccionada: handleZonaSeleccionada, 
                        })}

                    >
                        <Text style={styles.mapButtonText}>Mapa</Text>
                    </TouchableOpacity>
                    </View>

                    <View style={styles.linkContainer}>
                        <Text style={styles.text_Secundario}>¿Ya tienes cuenta? 
                            <Text style={styles.linkText} onPress={handleLoginRedirect}> Ingresa Aquí</Text>
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.button} onPress={() => {
                        console.log("Datos enviados al servidor:", formData);
                        setStep(2);
                    }}>
                        <Text style={styles.buttonText}>Siguiente</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* Paso 2: Información Detallada */}
            {step === 2 && (
                <View>
                    <TextInput style={styles.input} placeholder="Especializaciones" value={formData.especializaciones} onChangeText={(text) => setFormData({ ...formData, especializaciones: text })} />
                    <TextInput style={styles.input} placeholder="Certificaciones" value={formData.certificaciones} onChangeText={(text) => setFormData({ ...formData, certificaciones: text })} />
                    <TextInput style={styles.input} placeholder="Años de experiencia" keyboardType="numeric" value={formData.years_exp} onChangeText={(text) => setFormData({ ...formData, years_exp: text })} />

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

                    <View style={styles.buttonContainer}>
                        
                        <TouchableOpacity style={styles.button_volver} onPress={() => setStep(1)}>
                            <Text style={styles.buttonText}>Volver al Paso 1</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button} onPress={() => {
                            console.log("Datos enviados al servidor:", formData);
                            setStep(3);
                        }}>
                            <Text style={styles.buttonText}>Siguiente</Text>
                        </TouchableOpacity>

                    </View>
                    
                </View>
            )}

            {/* Paso 3: Experiencia Laboral */}
            {step === 3 && (
                <View>
                    <TextInput style={styles.input} placeholder="Empresa" value={formData.empresa} onChangeText={(text) => setFormData({ ...formData, empresa: text })} />
                    <TextInput style={styles.input} placeholder="Cargo" value={formData.cargo} onChangeText={(text) => setFormData({ ...formData, cargo: text })} />
                    <TextInput style={styles.input} placeholder="Descripción" value={formData.descripcion} onChangeText={(text) => setFormData({ ...formData, descripcion: text })} />
                    <TextInput
                        style={styles.input}
                        placeholder="Seleccionar fecha de inicio"
                        value={formData.fecha_inicio || ''} // Mostramos la fecha formateada o una cadena vacía
                        onFocus={showStartDatePickerDialog}
                    />



                    {showStartDatePicker && (
                        <DateTimePicker
                            value={formData.fecha_inicio || new Date()} // Si no hay fecha seleccionada, pasamos la fecha actual
                            mode="date"
                            display="default"
                            onChange={onStartDateChange}
                        />
                    )}
                    <TextInput
                        style={styles.input}
                        placeholder="Seleccionar fecha de finalización"
                        value={formData.fecha_fin || ''} // Mostramos la fecha formateada o una cadena vacía
                        onFocus={showEndDatePickerDialog}
                    />



                    {showEndDatePicker && (
                        <DateTimePicker
                            value={formData.fecha_fin || new Date()} // Lo mismo para la fecha de fin
                            mode="date"
                            display="default"
                            onChange={onEndDateChange}
                        />
                    )}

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

                    <View style={styles.buttonContainer}>
                        
                        <TouchableOpacity style={styles.button_volver} onPress={() => setStep(2)}>
                            <Text style={styles.buttonText}>Volver al Paso 2</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button} onPress={handleRegister}>
                            <Text style={styles.buttonText}>Registrarse</Text>
                        </TouchableOpacity>
                    </View>
                    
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
    button_volver: { 
        backgroundColor: '#216EEF',
        borderRadius: 10, 
        width: 140,
        height: 40,
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: '#216EEF',
        borderWidth: 1.5,
        alignSelf: 'flex-start',  // Ubica el botón a la derecha
        marginTop: 30, // Aumento el espacio superior para separar del campo anterior
    },
    buttonContainer: {
        flexDirection: 'row',  // Alinea los botones en una fila
        justifyContent: 'space-between', // Asegura que los botones tengan espacio entre ellos
        marginTop: 20, // Espacio entre los campos de entrada y los botones
        paddingHorizontal: 20,  // Agrega un poco de espacio lateral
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
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15, // Espaciado entre filas
        },
    zonaInput: {
        flex: 1, // Ocupa el espacio disponible
        marginRight: 10, // Espaciado entre el campo y el botón
        },
    mapButton: {
        backgroundColor: '#007BFF',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 5,
        },
    mapButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        },
});

