import { Text, ScrollView, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Elemento = ({ content,imageUrl,onPress }) => {
  return (
    <Pressable 
        style={styles.card}
        onPress={() => onPress ? onPress() : null}
     >
      <View style={styles.row}>

        <Image
             style={styles.Img}
             source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl} // Acepta URLs y `require()`

        />
          <Text style={styles.title}>{content}</Text>
      </View>
    </Pressable>
  );
};

const PerfilCard = ({ Nombre,imageUrl }) => {
    return (
        <View style={styles.column}>
          <Image
               style={styles.profileImage}
               source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl} // Acepta URLs y `require()`
          />
            <Text style={styles.UserName}>{Nombre}</Text>
        </View>
    );
};



export function Perfil() {
    const router = useRouter();

  const insets = useSafeAreaInsets();


  const cerrar_seccion = async () => {
    try {
      // Eliminar el token del almacenamiento local
      await AsyncStorage.removeItem('userToken');
  
      // Redirigir al usuario al login
      router.replace('/index'); // arreglar la navegacion (Manu xd)
  
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  }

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
        
        <PerfilCard
          Nombre="Manudeowo"
          imageUrl={require('../../../assets/shinji.jpg')}
        />
        
        <Elemento
          content="Editar Perfil"
          imageUrl={require('../../../assets/editing.png')}
          onPress={() => router.push('/EditarPerfil')}

        />

        <Elemento
          content="Eliminar Cuenta"
          imageUrl={require('../../../assets/trash.png')}
          onPress={() => console.log('Eliminar Cuenta')}

        />

        <Elemento
          content="Cerrar Sesión"
          imageUrl={require('../../../assets/logout.png')}
          onPress={cerrar_seccion}

        />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    shadowColor: '#000',
    elevation: 5,
    width: "80%",
    height: 50,
    justifyContent: "center",
  },
  column: {
    marginVertical: 10,
    marginHorizontal: 20,
    flexDirection: 'column',
    shadowColor: '#000',
    elevation: 5,
    gap: 20,
    backgroundColor: '#f9f9f9',
    width: "80%",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 20,
},
UserName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B48B2',
    backgroundColor: '#f9f9f9',
    },
  textContainer: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1B48B2',
    marginBottom: 5,
  },
  profileImage: {
    width: 70,
    height: 70,
    borderRadius: 30,
    objectFit: 'cover',
  },
  Img: {
    width: 25,
    height: 25,
  },
});
