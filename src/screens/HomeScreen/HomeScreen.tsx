import React, { useState } from 'react';
import { FlatList, StatusBar, Text, View } from 'react-native';
import { TitleComponent } from '../../components/TitleComponent';
import { BodyComponent } from '../../components/BodyComponent';
import { PRIMARY_COLOR } from '../../commons/constants';
import { CardProduct } from './components/CardProduct';
import Icon from 'react-native-vector-icons/MaterialIcons';


//interface - arreglo productos
export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    pathImagen: string;
    description: string;
}

export const HomeScreen = () => {
    const [cart, setCart] = useState<{ id: number, quantity: number }[]>([]);

    // arreglo de productos
    const products: Product[] = [
        {
            id: 1, name: 'IPhone 14 Pro Max', price: 750, stock: 10,
            description: 'Pantalla OLED 6.7", chip A18, 8 GB RAM, 128 GB almacenamiento, iOS 18', pathImagen: 'https://s3.amazonaws.com/iwm-ebay/images/products/iPhone+14+Pro+Max/iPhone+14+Pro+Max+Purple.jpg'
        },
        {
            id: 2, name: 'Samsung S23 Ultra', price: 1412, stock: 3,
            description: 'Pantalla AMOLED 6.8", Snapdragon 8 Gen 3, cámara 200 MP, 12 GB RAM, 512 GB almacenamiento', pathImagen: 'https://tienda.movistar.com.ec/media/catalog/product/cache/d730591e49ae7d4a1adb9133c8cae915/s/a/samsung-s23-ultra-negro-posterior-movistar_hgjbmsjfobog5r27.png'
        },
        {
            id: 3, name: 'Honor Magic7 Pro', price: 664, stock: 8,
            description: 'Pantalla OLED WQHD+, Snapdragon 8 Elite, cámara cuádruple 50 MP, 12 GB RAM, 512 GB', pathImagen: 'https://i.ytimg.com/vi/e-BX0Sig3rQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDWZqiWZSq6skGwbcqmLrr4py0gag'
        },
        {
            id: 4, name: 'Oppo Find X8 Pro', price: 999, stock: 20,
            description: 'Diseño premium, cámara avanzada, carga rápida 100W, Android 15', pathImagen: 'https://i.blogs.es/aea1dc/oppo2/450_1000.jpeg'
        },
        {
            id: 5, name: 'Xiaomi Redmi Note 14', price: 232, stock: 16,
            description: 'Cámara 108 MP, 8 GB RAM, 256 GB, pantalla FHD+ de 6.6"', pathImagen: 'https://http2.mlstatic.com/D_NQ_NP_892434-MLA81955438610_022025-O.webp'
        },

    ];

    const addToCart = (product: Product, quantity: number) => {
        setCart(prev => {
            const found = prev.find(item => item.id === product.id);
            if (found) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { id: product.id, quantity }];
        });
    };

    // Calcular el total a pagar
    const total = cart.reduce((acc, item) => {
        const product = products.find(p => p.id === item.id);
        return product ? acc + product.price * item.quantity : acc;
    }, 0);



    return (
        <View style={{ flex: 1 }}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />

            {/* Ícono del carrito y contador */}
            <View style={{ position: 'absolute', top: 40, right: 30, zIndex: 10 }}>
                <Icon name="shopping-cart" size={32} color={PRIMARY_COLOR} />
                <View style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    backgroundColor: 'red',
                    borderRadius: 10,
                    minWidth: 20,
                    height: 20,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}>
                    <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 12 }}>{cart.reduce((acc, item) => acc + item.quantity, 0)}</Text>
                </View>
            </View>

            {/* Total a pagar */}
            <Text style={{ position: 'absolute', top: 80, right: 30, fontWeight: 'bold', fontSize: 16, backgroundColor: 'white', padding: 6, borderRadius: 8, color: PRIMARY_COLOR, zIndex: 10 }}>
                Total a pagar: ${total.toFixed(2)}
            </Text>

            <TitleComponent title='Productos' />
            <BodyComponent>
                <FlatList
                    data={products}
                    renderItem={({ item }) => <CardProduct product={item} addToCart={addToCart} />}
                    keyExtractor={item => item.id.toString()} />

            </BodyComponent>
        </View>
    )
}