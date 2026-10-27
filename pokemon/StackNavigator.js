import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './login/login';
import Inicio from './inicio/inicio';
import Pokemon from './pokemon';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={Login}
        />

        <Stack.Screen
          name="Inicio"
          component={Inicio}
        />

        <Stack.Screen
          name="Pikachu"
          component={Pokemon}
          initialParams={{ nome: 'Pikachu', numero: 25, tipo: 'Elétrico' }}
        />

        <Stack.Screen
          name="Charizard"
          component={Pokemon}
          initialParams={{ nome: 'Charizard', numero: 6, tipo: 'Fogo e Voador' }}
        />

        <Stack.Screen
          name="Squirtle"
          component={Pokemon}
          initialParams={{ nome: 'Squirtle', numero: 7, tipo: 'Água' }}
        />

        <Stack.Screen
          name="Bulbasaur"
          component={Pokemon}
          initialParams={{ nome: 'Bulbasaur', numero: 1, tipo: 'Planta e Veneno' }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}