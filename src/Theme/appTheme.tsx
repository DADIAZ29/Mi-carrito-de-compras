import { StyleSheet } from "react-native";
import { INPUT_COLOR, PRIMARY_COLOR, SECUNDARY_COLOR } from "../commons/constants";


// estilos globales
export const styles = StyleSheet.create({
    imageModal: {
        width: 300,
        height: 300,
        borderRadius: 10
    },
    globalTitle: {
        color: SECUNDARY_COLOR,
        fontSize: 24,
        paddingHorizontal: 30,
        paddingVertical: 50,
        fontWeight: 'bold'
    },

    contentBody: {
        backgroundColor: SECUNDARY_COLOR,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingHorizontal: 30,
        paddingTop: 20

    },

    titleBody: {
        fontSize: 25,
        fontWeight: 'bold',
        color: 'black',

    },
    descriptionCard: {
        fontSize: 12,
        color: '#333',
        maxWidth: 120,
        flexWrap: 'wrap',
    },
    inputText: {
        backgroundColor: INPUT_COLOR,
        paddingHorizontal: 20,
        paddingVertical: 20,
        borderRadius: 10
    },

    contentInputs: {
        marginTop: 30,
        gap: 10,
    },

    button: {
        backgroundColor: PRIMARY_COLOR,
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20
    },
    buttonText: {
        color: SECUNDARY_COLOR,
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    iconPassword: {
        position: 'absolute',
        right: 20,
        zIndex: 1,
        marginTop: 20
    },

    textRedirection: {
        color: PRIMARY_COLOR,
        marginTop: 30,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center'
    },

    contentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 28,
        minWidth: 250,
        shadowColor: '#000',
        borderColor: '#ccc',
        borderWidth: 2,
        borderRadius: 10,
        /* shadowOffset: { width: 0, height: 2 },
         shadowOpacity: 0.25,
         shadowRadius: 3.84,
         elevation: 3,*/
        marginBottom: 15,
    },

    titleCard: {
        fontWeight: 'bold',
        color: 'black',
        fontSize: 15,
    },

    imageCard: {
        width: 45,
        height: 45,
        borderRadius: 10
    },

    iconCard: {
        flex: 1,
        alignItems: 'flex-end',

    },

    contentPrincipal: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)' // Fondo semitransparente

    },

    contentModal: {
        padding: 25,
        backgroundColor: SECUNDARY_COLOR,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },

    headerModal: {
        flexDirection: 'row',
        borderBottomColor: '#ccc',
        borderBottomWidth: 2,
        padding: 10,

    },
    titleModal: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },

    contentImageModal: {
        alignItems: 'center',

    },
    contentQuantity: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonQuantity: {
        width: 50,
        height: 50,
        borderRadius: 100,
        backgroundColor: PRIMARY_COLOR,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 15,
    },

    textButtonQuantity: {
        color: SECUNDARY_COLOR,
        fontSize: 20,
        fontWeight: 'bold',
    }, 
    TextQuantity: {
        color: 'black',
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    buttonAddCard: {
        backgroundColor: PRIMARY_COLOR,
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20
    },
    textButtonAddCard:{
        color: SECUNDARY_COLOR,
        fontWeight: 'bold',
    },
    textStock:{
        fontSize: 16,
        color: '#6F1313',
        textAlign: 'center',
        fontWeight: 'bold',
        
    }

})  