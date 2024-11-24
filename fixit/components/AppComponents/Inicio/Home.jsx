import { Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Anuncio from './Anuncio';
import { MejoresTecnicos } from './TecnicosdelMes';

const Elemento = ({ title, description, buttonText, ruta }) => {
  const router = useRouter();
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {description && <Text style={styles.description}>{description}</Text>}
        </View>
        {buttonText && (
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push(ruta)}
          >
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export function Home() {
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
      <ScrollView contentContainerStyle={{ flexGrow: 1 , gap:20 }}>
        <Elemento
          title="¿Necesitas un servicio técnico?"
          description="¡Contácta uno ya!"
          buttonText="Pulsa Aquí"
          ruta="/Services"
        />
        <Anuncio
          title="Nestlé: Calidad que une a las familias"
          description="Visita nuestro sitio web para conocer más sobre nuestros productos."
          buttonText="Ir al sitio"
          imageUrl={require("../../../assets/nestle.png")}
          URL="https://www.nestle.com"
        />
        <MejoresTecnicos />
        
        <Elemento
          title="Tienes Algun Problema?"
          description="Contáctanos para ayudarte"
          buttonText="Ir"
          ruta="/Help"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  text_Principal: {
    color: '#162855',
    fontSize: 26,
    textAlign: 'center',
    fontFamily: 'MadimiOne',
    margin: 10,
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B48B2',
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#1957DC',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#162855',
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
});
