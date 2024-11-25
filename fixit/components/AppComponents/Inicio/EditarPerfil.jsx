import { ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import TextField from './TextField';

export function EditarPerfil() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        paddingRight: insets.right,
        paddingLeft: insets.left,
        marginTop: 10,
        backgroundColor: 'white',
      }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 , gap:10,alignItems:"center" }}>
        <Image 
            source={require('../../../assets/shinji.jpg')}
            style={styles.profileImage} 
        />
       
       
        <TextField 
            label="Nombre" 
            placeholder="Manudeowo"
            
        />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
UserName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B48B2',
    backgroundColor: '#f9f9f9',
    },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 100,
    objectFit: 'cover',
  },

});
