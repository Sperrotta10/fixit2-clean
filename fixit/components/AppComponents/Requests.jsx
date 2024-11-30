import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function Requests() {
    return (
        <View style={styles.container}>
            <Text>Bandeja de Entrada</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
});
