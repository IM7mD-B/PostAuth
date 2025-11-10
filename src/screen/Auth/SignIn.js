import { StyleSheet, View, Text, TextInput, TouchableOpacity, ImageBackground, Alert } from "react-native";
import React, { useState } from "react";
import Image from '../../../assets/images/1.jpeg';
import apiRequests from '../api/Api';


const SignIN = ({ navigation }) => {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!userName || !password) {
            Alert.alert("Missing Info", "Please enter both username and password");
            return;
        };

        try {
            setLoading(true);

            const response = await apiRequests.loginUser(userName, password);

            console.log("Login Success ✅", response.data);

            Alert.alert("Welcome", `Hello ${response.data.username}!`);

            navigation.navigate('Home', {userData: response.data});

        } catch (error) {
            console.log("Login Failed ❌", error.response?.data || error.message);
            Alert.alert("Login Faild", error.response?.data?.message || "Invalid credentials");
        } finally {
            setLoading(false);
        };
    };


    return (
        <ImageBackground source={Image} style={styles.images}>;
            <View style={styles.container}>;

                <View style={styles.signInCon}>

                    {/*========== Welcome Message ========= */}
                    <Text style={styles.welcomeText}>
                        أهلاً بك في عالم المغامرات! {'\n'}
                        كل ركن هنا يحكي قصة… أنت بطلها الآن! ✨
                    </Text>

                    {/*========== User Name Input ========= */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            value={userName}
                            onChangeText={setUserName}
                            placeholder='User Name'
                            secureTextEntry />
                    </View>

                    {/*========== Password Input ========= */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            value={password}
                            onChangeText={setPassword}
                            placeholder='Password'
                            secureTextEntry />
                    </View>

                    {/*========== Enter Button ========= */}
                    <TouchableOpacity onPress={handleLogin} disabled={loading}>
                        <View style={[styles.buttonContainer, loading && { opacity: 0.6 }]}>
                            <Text style={styles.buttonText}> {loading ? "Loading..." : "Enter"}</Text>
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
        fontWeight: "bold",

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