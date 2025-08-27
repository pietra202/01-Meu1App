//importa os módulos necessários do react e react native

import { StyleSheet, Text, View } from "react-native";



//define componente principal da aplicação
//a frase "export default" o torna disponivel para ser usado em outras partes da aplicaçãp
export default function APP(){
 // o componente retorna uma e4strutura de UI ( interface do usuario) em jsx
 return(
    //view é um container flexivel equivalente a uma <div>
     <View style = {styles.container}>
     {/*  'Text é um componente para utilização de texto' */}
     <Text style={styles.title}>Meu primeiro app</Text>

   {/* outro componente de texto */}
     <Text style={styles.subtitle}>bem vindo ao React-Native</Text>
 </View>
 );
}

//cria um objeto de estilos usando a API de StyleSheet
//isso otimiza o desempenho e facilita a organização dos estilos
const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor:' #d9d9d9 ',
        alignItems: "center",
        justifyContent:"center"
    },
    title:{
        fontSize: 24,
        fontWeight: "bold",
        color:' #E62727',
        marginBottom: 20,
    },
    subtitle:{
  fontSize:16,
  color: ' #1E93AB'
    }
})