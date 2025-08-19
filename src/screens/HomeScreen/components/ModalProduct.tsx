import React, { useState } from 'react';
import { Image, Modal, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Text, View } from 'react-native';
import { styles } from '../../../Theme/appTheme';
import { Product } from '../HomeScreen';
import Icon from 'react-native-vector-icons/MaterialIcons';

//interface -props
interface Props {
    product: Product;
    isVisible: boolean;
    setShowModal: () => void; // funcion para cerrar el modal
    addToCart: (product: Product, quantity: number) => void;
}

export const ModalProduct = ({ isVisible, setShowModal, product, addToCart }: Props) => {
    //hook useWindowDimension: tomar el tamaño de de la pantalla
    const { width } = useWindowDimensions();

    //hook useState:manipular el estado del contador
    const [quantity, setQuantity] = useState<number>(1);

    //Funcion para actualizar el contador
    const handleChangeQuantity = (value: number) => {
        setQuantity(quantity + value);
    }

    return (
        <Modal visible={isVisible} animationType='slide' transparent={true}>
            <View style={styles.contentPrincipal}>
                <View style={{
                    ...styles.contentModal,
                    width: width * 0.80
                }}>
                    <View style={styles.headerModal}>

                        <Text style={styles.titleModal}>
                            {product.name} - ${product.price.toFixed(2)}
                        </Text>
                        <View style={styles.iconCard}>
                            <Icon
                                name="cancel"
                                size={25}
                                color="black"
                                onPress={setShowModal} />
                        </View>
                    </View >
                    <View style={styles.contentImageModal}>
                        <Image
                            source={{ uri: product.pathImagen }}
                            style={styles.imageModal} />
                    </View>
                    {
                        (product.stock === 0)
                            ? <Text style={styles.textStock}>Producto Agotado</Text>
                            :
                            <View>

                                <View style={styles.contentQuantity}>
                                    <TouchableOpacity
                                        onPress={() => handleChangeQuantity(1)}
                                        disabled={quantity === product.stock}

                                        style={styles.buttonQuantity}>
                                        <Text style={styles.textButtonQuantity}> + </Text>
                                    </TouchableOpacity>
                                    <Text style={styles.TextQuantity}>{quantity}</Text>

                                    <TouchableOpacity
                                        onPress={() => handleChangeQuantity(-1)}
                                        disabled={quantity === 1}
                                        style={styles.buttonQuantity}>

                                        <Text style={styles.textButtonQuantity}> - </Text>
                                    </TouchableOpacity>
                                </View>
                                <View>
                                    <Text style={styles.TextQuantity}>Total : ${(product.price * quantity).toFixed(2)}</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.buttonAddCard}
                                    onPress={() => {
                                        addToCart(product, quantity);
                                        setShowModal();
                                    }}>
                                    <Text style={styles.textButtonAddCard}>Agregar Carrito</Text>
                                </TouchableOpacity>
                            </View>
                    }

                </View>
            </View>
        </Modal>
    )
}