import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import Login from './screens/login/Login';
import Home from './screens/home/Home';

const Stack = createNativeStackNavigator();

// Paleta Pokémon
export const pokemonColors = {
  red: '#EE1515',      // Pokébola
  darkRed: '#B71010',
  yellow: '#FFDE00',   // Pikachu
  blue: '#3B4CCA',     // Pokédex
  darkBlue: '#2A3590',
  white: '#FFFFFF',
  black: '#222224',
};

const PokemonTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: pokemonColors.red,
    background: pokemonColors.yellow,
    card: pokemonColors.red,
    text: pokemonColors.black,
    border: pokemonColors.black,
    notification: pokemonColors.blue,
  },
};

export default function App() {
  return (
    <NavigationContainer theme={PokemonTheme}>
      <StatusBar style="light" backgroundColor={pokemonColors.red} />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: pokemonColors.yellow },
        }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
