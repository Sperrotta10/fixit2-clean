import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RadioButton } from 'react-native-paper';

export function Radio_Button({ text, checked, setChecked }) {

  const toggleRadioButton = () => {
    setChecked(prev => !prev); // Alternar el estado
  };

  return (
    <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <RadioButton
        value="accepted"
        status={checked ? 'checked' : 'unchecked'}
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
