import { ScrollView, Image, Text, Pressable } from 'react-native';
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
      <ScrollView contentContainerStyle={{ flexGrow: 1 , gap:20,alignItems:"center" }}>
        <Image 
            source={require('../../../assets/shinji.jpg')}
            style={styles.profileImage} 
        />
        <Text style={{fontSize:16, fontWeight:'bold',backgroundColor:'#f9f9f9',color:'#1B48B2',borderRadius:10,padding:5}}>Subir imagen</Text>
       
       
        <TextField 
            label="Nombre" 
            placeholder="Manudeowo" 
        />

        <TextField 
            label="Correo Electrónico" 
            placeholder="manu@gmail.com" 
        />

        <TextField 
            label="Numero de Telefono" 
            placeholder="0424-1234567" 
        />
        
        <TextField 
            label="Contraseña" 
            placeholder="********"
            secureTextEntry={true} 
        />

        <View style={{width:'80%',paddingTop:insets.top,alignItems:'flex-end'}}>
            <Pressable
            onPress={() => console.log('Hola')}
            style={{backgroundColor: '#216EEF', borderRadius: 10, width: 140,height:40,justifyContent:'center',alignItems:'center', borderColor:'#216EEF', borderWidth: 1.5}} 
            >
                <Text 
                style={{color:'white', alignContent:'center',justifyContent:'center',fontFamily:'MadimiOne',letterSpacing:0.2,fontSize:15}}>
                    Guardar Cambios
                </Text>
            </Pressable>
        </View>
        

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
