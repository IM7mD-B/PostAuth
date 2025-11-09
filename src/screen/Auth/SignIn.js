import { StyleSheet, View, Text, TextInput, TouchableOpacity,ImageBackground } from "react-native";
import React from "react";
import Image from '../../../assets/images/1.jpeg'


const SignIN = ({ navigation }) => {
    return (
        <ImageBackground source={Image} style={styles.images}>
            <View style={styles.container}>

                <View style={styles.signInCon}>

                    <Text style={styles.welcomeText}>
                        أهلاً بك في عالم المغامرات! {'\n'}
                        كل ركن هنا يحكي قصة… أنت بطلها الآن! ✨
                    </Text>

                    <View style={styles.inputContainer}>
                        <TextInput style={styles.textInput} placeholder='User Name' secureTextEntry />
                    </View>

                    <View style={styles.inputContainer}>
                        <TextInput style={styles.textInput} placeholder='Password' secureTextEntry />
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                        <View style={styles.buttonContainer}>
                            <Text style={styles.buttonText}> Enter </Text>
                        </View>
                    </TouchableOpacity>
                </View>

            </View>
        </ImageBackground>
    )
}
export default SignIN

const styles = StyleSheet.create({
    images: {
        flex: 1,

    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    signInCon: {
        backgroundColor: "#aaaaaa51",
        borderRadius: 20,
        height: 500,
        marginBottom: 200,
        alignItems: 'center',
        justifyContent: 'center',
    },
    welcomeText: {
        fontSize: 20,
        color: '#ffffff',
        textAlign: "center",
        marginBottom: 50,
        elevation: 10,
        fontWeight:"bold",

    },
    inputContainer: {
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        borderRadius: 20,
        marginHorizontal: 40,
        elevation: 10,
        marginVertical: 10,
        alignItems: "center",
        height: 50,
        width: 300,
        paddingLeft: 15,
        
    },
    buttonContainer: {
        backgroundColor: "#555555a8",
        borderRadius: 10,
        width: 150,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 40,
        


    },
    buttonText: {
        color: '#ffffff',
        fontSize: 18,
        
    },

})