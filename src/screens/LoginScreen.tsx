import React, { useState } from 'react';
import { Alert, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { TitleComponent } from '../components/TitleComponent';
import { PRIMARY_COLOR } from '../commons/constants';
import { BodyComponent } from '../components/BodyComponent';
import { styles } from '../Theme/appTheme';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import Icon from 'react-native-vector-icons/MaterialIcons'
import { CommonActions, useNavigation } from '@react-navigation/native';
import { User } from '../navigator/StackNavigator';

//interface - props
interface Props {
  users: User[]  // arreglo con la lista de usuarios
}

// interface -formulario login
interface FormLogin {
  email: string;
  password: string;
}


export const LoginScreen = ({ users }: Props) => {

  //hook useState: cambiar el estado del formulario
  const [formLogin, setFormLogin] = useState<FormLogin>({
    email: '',
    password: ''
  });

  //hook useState: manipular la visibilidad de la contraseña
  const [hiddenPassword, setHiddenPassword] = useState<boolean>(true);

  // hook useNavigation: navegar de una pantalla a otra
  const navigation = useNavigation();

  //funcion actualizar el estado del formulario
  const handleSetValues = (name: string, value: string) => {
    setFormLogin({
      ...formLogin,
      [name]: value
    });
  }

  //funcion para iniciar sesion 
  const handleSingIn = () => {

    // validar que todos los campos esten llenos
    if (formLogin.email === '' || formLogin.password === '') {

      Alert.alert(
        'Error',
        'Por favor, completa todos los campos',
      )
      return;
    }

    // validar que el usario si exista (registrado)
    if (!verifyUser()) {
      Alert.alert(
        'Error',
        'Correo o contraseña incorrectos',
      );
      return;

    }
    // si inicio sesion correctamente ir al Home Screen
    navigation.dispatch(CommonActions.navigate({ name: 'Home' }));
    
    //console.log(formLogin);

  }

  //funcion permite verificar si el usuario esta registrado
  const verifyUser = () => {
    const existUser = users.filter(user => user.email === formLogin.email && user.password === formLogin.password)[0];
    return existUser
  }

  return (
    <View>
      <StatusBar backgroundColor={PRIMARY_COLOR} />
      <TitleComponent title='Iniciar Sesion' />
      <BodyComponent>
        <View>
          <Text style={styles.titleBody}>Bienvenido de Nuevo</Text>
    <Text style={styles.descriptionCard}>Realiza tus compras de forma segura</Text>
        </View>

        <View style={styles.contentInputs}>
          <InputComponent
            placeholder='Correo'
            handleSetValues={handleSetValues}
            name='email' />

          <InputComponent
            placeholder='Contraseña'
            handleSetValues={handleSetValues}
            name='password'
            isPassword={hiddenPassword}
            hasIcon={true}
            accionIcon={() => setHiddenPassword(!hiddenPassword)} />

        </View>

        <ButtonComponent textButton='Iniciar Sesion' onPress={handleSingIn} />
        <TouchableOpacity
          onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Register' }))}>
          <Text
            style={styles.textRedirection}>
            ¿No tienes una cuenta? Registrate Ahora</Text>
        </TouchableOpacity>

      </BodyComponent>
    </View>
  )
}
