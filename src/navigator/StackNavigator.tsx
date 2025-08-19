import { createStackNavigator } from '@react-navigation/stack';
import { LoginScreen } from '../screens/LoginScreen';
import { PRIMARY_COLOR } from '../commons/constants';
import { RegisterScreen } from '../screens/RegisterScreen';
import { useState } from 'react';
import { HomeScreen } from '../screens/HomeScreen/HomeScreen';

//Interface - arreglos usuarios
export interface User {
  id: number;
  email: string;
  password: string;
}

const Stack = createStackNavigator();

export const StackNavigator = () => {
  // arreglo de usuaruis para el inicio de sesion
  const users: User[] = [
    { id: 1, email: 'admin', password: '123456' },
    { id: 1, email: 'itsqmet', password: '12345678' }
  ];

  //hook useState : manipulacion del arreglo con la lista de usuario
  const [listUsers, setListUsers] = useState(users);

  //funcion permite añadir nuevos usuarioi al arreglo
  const handleAddUser = (user: User) => {
    // añadir nuevo elementos en el listUsers
    //operador de propagacion ...
    setListUsers([...listUsers, user]);
  }

  return (
    <Stack.Navigator
      screenOptions={{
        cardStyle: {
          backgroundColor: PRIMARY_COLOR
        }
      }}>
      <Stack.Screen
        options={{ headerShown: false }}
        name="Login"
        children={() => <LoginScreen users={listUsers} />} />

      <Stack.Screen
        options={{ headerShown: false }}
        name="Register"
        children={() => <RegisterScreen users={listUsers} handleAddUser={handleAddUser} />} />

      <Stack.Screen
        options={{ headerShown: false }}
        name="Home"
        component={HomeScreen}
      />

    </Stack.Navigator>
  );
}