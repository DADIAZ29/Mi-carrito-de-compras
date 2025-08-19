import React from 'react';
import { Text, View } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { styles } from '../Theme/appTheme';
import { PRIMARY_COLOR } from '../commons/constants';
import Icon from 'react-native-vector-icons/MaterialIcons'

// INTERFACE - PROPS

interface Props {
  placeholder: string;
  handleSetValues: (name: string, value: string) => void;
  name: string;
  isPassword?: boolean; // propiedad opcional
  hasIcon?: boolean; // propiedad opcional
  accionIcon?: () => void;
}

export const InputComponent = ({ placeholder, handleSetValues, name, isPassword = false, hasIcon = false, accionIcon }: Props) => {

  return (
    <View>
      {
        (hasIcon)
          ? <Icon
            name='visibility'
            size={24}
            color={PRIMARY_COLOR}
            onPress={accionIcon}
            style={styles.iconPassword} />
          : null
      }

      <TextInput
        placeholder={placeholder}
        keyboardType='default'
        style={styles.inputText}
        secureTextEntry={isPassword}
        onChangeText={(value) => handleSetValues(name, value)} />
    </View>
  )
}