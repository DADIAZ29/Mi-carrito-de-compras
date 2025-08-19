import React, { useState } from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { Product } from '../HomeScreen';
import { styles } from '../../../Theme/appTheme';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PRIMARY_COLOR } from '../../../commons/constants';
import { ModalProduct } from './ModalProduct';

// interface -props
interface Props {
    product: Product;
    addToCart: (product: Product, quantity: number) => void;
}

export const CardProduct = ({ product, addToCart }: Props) => {
    const [showModal, setShowModal] = useState<boolean>(false);

    return (
        <View>
            <View style={styles.contentCard}>
                <Image
                    source={{ uri: product.pathImagen }}
                    style={styles.imageCard} />

                <View style={{ flex: 1 }}>
                    <Text style={styles.titleCard}>{product.name}</Text>
                    <Text style={styles.descriptionCard}>{product.description}</Text>
                    <Text> Precio: ${product.price.toFixed(2)}</Text>
                </View>
                <View style={styles.iconCard}>
                    <TouchableOpacity onPress={() => setShowModal(!showModal)}>
                        <Icon
                            name='add-shopping-cart'
                            size={30}
                            color={PRIMARY_COLOR}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <ModalProduct
                isVisible={showModal}
                setShowModal={() => setShowModal(!showModal)}
                product={product}
                addToCart={addToCart}
            />
        </View>
    );
};

export default CardProduct;