
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../Theme/appTheme';


// interface - props
interface Props {
  textButton: string;
  onPress: () => void; // Optional onPress function
}

export const ButtonComponent = ({ textButton, onPress }: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.button}
    >
      <Text
        style={styles.buttonText}
      >{textButton}</Text>
    </TouchableOpacity>
  )
}