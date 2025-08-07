import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

const TextField = ({ 
    label, 
    placeholder, 
    value, 
    onChangeText, 
    keyboardType = 'default', 
    secureTextEntry = false, 
    style,
    editable = true
}) => {
    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={styles.input}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                keyboardType={keyboardType}
                secureTextEntry={secureTextEntry}
                placeholderTextColor="#bbb"
                editable ={editable}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        width: '80%',
        alignSelf: 'center',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1B48B2',
        marginBottom: 5,
    },
    input: {
        height: 40,
        borderBottomWidth: 1,
        borderBottomColor: '#1B48B2', // Color del borde inferior
        shadowColor: '#000', // Sombra en iOS
        paddingHorizontal: 15,
        fontSize: 14,
        color: '#1B48B2',
        backgroundColor: '#fff',
        borderRadius: 10,
    },
    
});

export default TextField;
