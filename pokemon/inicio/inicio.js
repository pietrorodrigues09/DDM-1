import { StyleSheet, Text, View, Button, Image } from 'react-native';

export default function Inicio({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlWoEn5M7-m3CxyBDru9M0tqeEWwNxXq22f8-fYew-ww&s=10'
        }}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.subtitulo}>
        Escolha seu Pokémon!
      </Text>

      <View style={styles.botao}>
        <Button
          title="Pikachu"
          color="#E6B800"
          onPress={() => navigation.navigate('Pikachu')}
        />
      </View>

      <View style={styles.botao}>
        <Button
          title="Charizard"
          color="#E65C00"
          onPress={() => navigation.navigate('Charizard')}
        />
      </View>

      <View style={styles.botao}>
        <Button
          title="Squirtle"
          color="#2196F3"
          onPress={() => navigation.navigate('Squirtle')}
        />
      </View>

      <View style={styles.botao}>
        <Button
          title="Bulbasaur"
          color="#388E3C"
          onPress={() => navigation.navigate('Bulbasaur')}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    width: 280,
    height: 130,
    alignSelf: 'center',
    marginBottom: 20,
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },

  botao: {
    marginVertical: 8,
    borderRadius: 10,
    overflow: 'hidden',
  },
});