import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './screens/WelcomeScreen';
import OperationSelectionScreen from './screens/OperationSelectionScreen';
import ValueInputScreen from './screens/ValueInputScreen';
import ResultScreen from './screens/ResultScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Benvenuto">
          <Stack.Screen name="Benvenuto" component={WelcomeScreen} />
          <Stack.Screen name="Seleziona Operazione" component={OperationSelectionScreen} />
          <Stack.Screen name="Valori" component={ValueInputScreen} />
          <Stack.Screen name="Risultato" component={ResultScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
    
  );
}

