import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import Login from './screens/login/Login';
import Cadastro from './screens/cadastro/Cadastro';
import Home from './screens/home/Home';
import Perfil from './screens/perfil/Perfil';
import Editar from './screens/editar/Editar';
import Sobre from './screens/sobre/Sobre';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator initialRouteName="Login" screenOptions={{
        headerStyle: { backgroundColor: '#F3F7F4' },
        headerTintColor: '#173B32',
        headerTitleStyle: { fontWeight: '800' },
        contentStyle: { backgroundColor: '#F3F7F4' }
      }}>
        <Stack.Screen name="Login" component={Login} options={{ title: 'Rotina+' }} />
        <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: 'Criar conta' }} />
        <Stack.Screen name="Home" component={Home} options={{ title: 'Minhas tarefas', headerBackVisible: false }} />
        <Stack.Screen name="Perfil" component={Perfil} options={{ title: 'Meu perfil' }} />
        <Stack.Screen name="Editar" component={Editar} options={{ title: 'Editar perfil' }} />
        <Stack.Screen name="Sobre" component={Sobre} options={{ title: 'Sobre o aplicativo' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
