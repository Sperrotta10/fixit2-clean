import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RadioButton } from 'react-native-paper';

export function Radio_Button({ text }) {
  const [checked, setChecked] = React.useState('rejected'); // Inicialmente rechazado

  const toggleRadioButton = () => {
    setChecked((prev) => (prev === 'accepted' ? 'rejected' : 'accepted')); // Alternar entre aceptado y rechazado
  };

  return (
    <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <RadioButton
        value="accepted"
        status={checked === 'accepted' ? 'checked' : 'unchecked'}
        onPress={toggleRadioButton}
      />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: '#162855',
    fontSize: 13,
    fontFamily: 'MadimiOne',
    opacity: 0.7,
  },
});
