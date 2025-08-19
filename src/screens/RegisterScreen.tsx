import React, { useState } from 'react';
import { StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { PRIMARY_COLOR } from '../commons/constants';
import { TitleComponent } from '../components/TitleComponent';
import { BodyComponent } from '../components/BodyComponent';
import { styles } from '../Theme/appTheme';
import { InputComponent } from '../components/InputComponent';
import { ButtonComponent } from '../components/ButtonComponent';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { User } from '../navigator/StackNavigator';
import { Alert } from 'react-native';

// interfcae - props
interface Props {
    users: User[]  // arreglo con la lista de usuarios
    handleAddUser: (user: User) => void; //funcion para agregar un nuevo usuario
}


// Interface - formulario registro
interface FormRegister {
    email: string;
    password: string;
}

export const RegisterScreen = ({ users, handleAddUser }: Props) => {
    // hook useState: manipular el estado del formulario

    const [formRegister, setFormRegister] = useState<FormRegister>({
        email: '',
        password: ''
    });

    //hook useState: manipular la visibilidad de la contraseña
    const [hiddenPassword, setHiddenPassword] = useState<boolean>(true);


    // hook useNavigation:permite navegar entre pantallas
    const navigation = useNavigation();



    //funcion actualizar el estado del formulario
    const handleSetValues = (name: string, value: string) => {
        setFormRegister({
            ...formRegister,
            [name]: value
        });
    };

    //funcion registrar nuevos usuarios
    const handleSignUp = () => {
        // validar que los campos del formularios no esten vacios
        if (formRegister.email === '' || formRegister.password === '') {
            Alert.alert(
                'Error',
                'Por favor, completa todos los campos',
            );
            return;
        }

        // validando que el usuario no se encuentra registrado 
        if (verifyUser() != null) {
            Alert.alert(
                'Error',
                'El correo ya se encuentra registrado'
            );
            return;
        }

        //Generar la informacion del nuevo usuario ()<objeto -usur
        const getIdUsers = users.map(user => user.id) // [1,2]
        //generar el id para el nuevo usuario
        const getNewId = Math.max(...getIdUsers) + 1;
        //crear el nuevo usuario 
        const newUser: User = {
            id: getNewId,
            email: formRegister.email,
            password: formRegister.password
        }

        //Agregando el nuevo usuario 
        handleAddUser(newUser);
        Alert.alert(
            'Registro exitoso',
            'El usuario ha sido registrado correctamente'
        );
        navigation.goBack();
        //console.log(formRegister);
    };

    //funcion para validar que el usuarion no este registrado 
    const verifyUser = () => {
        const existUser = users.filter(user => user.email === formRegister.email)[0];
        return existUser;  // user 
    }

    return (
        <View>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <TitleComponent title='Registrate' />
            <BodyComponent>

                <View>
                    <Text style={styles.titleBody}>Estas muy cerca</Text>
                    <Text style={styles.descriptionBody}>Realiza tus compras de forma segura</Text>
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

                <ButtonComponent textButton='Registrar' onPress={handleSignUp} />
                <TouchableOpacity
                    onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Login' }))}>
                    <Text
                        style={styles.textRedirection}>
                        Ya tienes una cuenta? Inicia Sesion Ahora</Text>
                </TouchableOpacity>

            </BodyComponent>

        </View>
    )
}