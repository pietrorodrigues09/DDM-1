import { View, Text, Image, StyleSheet, Button } from 'react-native';

export default function Pokemon({ route, navigation }) {
  const { nome, numero, tipo } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{nome}</Text>

      <Image
        source={{
          uri: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${numero}.png`
        }}
        style={styles.imagem}
        resizeMode="contain"
      />

      <Text style={styles.texto}>Número: #{numero}</Text>
      <Text style={styles.texto}>Tipo: {tipo}</Text>

      <View style={styles.botao}>
        <Button
        title="Voltar ao início"
        onPress={() => navigation.popToTop()}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
  },

  imagem: {
    width: 250,
    height: 250,
  },

  texto: {
    fontSize: 20,
    marginVertical: 5,
  },

  botao: {
    marginTop: 25,
  },
});