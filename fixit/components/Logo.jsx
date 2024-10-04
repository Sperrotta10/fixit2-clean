import { Text,StyleSheet } from "react-native";

export function Logo() { 
    return (
        <Text style={styles.text_Principal}>FixIt</Text>
    )
}

const styles=StyleSheet.create({
    text_Principal: {
        color: '#162855',
        fontSize: 26,
        textAlign: 'center',
        margin: 10,
        marginBottom: 30,
        alignContent:'center',
    }
})