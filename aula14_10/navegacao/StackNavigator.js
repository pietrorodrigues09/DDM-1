import { NavigationContainer } from 'expo-status-bar';
import { ScreateNativeStackNavigator } from 'react-native';

import Login from '..?screens/login/login';

const Stack = createNativeStackNavigator();

export default function StackNavigator(){ 
  return (
    <NavigationContainer>
      <StackNavigator>
        <Stack.Screen 
          name = 'login'
          componet = {login}
        />

      </StackNavigator>
    </NavigationContainer>
  );
}