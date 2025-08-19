import React from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { styles } from '../Theme/appTheme';

export const BodyComponent = (props:any) => {
//HOOK useWindowDimension : tamaño de la pantalla
const { height } = useWindowDimensions();

  return (
    <View style = {{
        ...styles.contentBody,
        height: height * 0.85
    }}>
        {props.children}
    </View>
  )
}