import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Image } from "react-native";

const LoginScreen = ({ navigation }) => {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        navigation.navigate("Home", { userName: name });
    };

    return (
        <View style={styles.container}>
            <Image source={require("../assets/profile.png")} style={styles.logo} />
            <Text style={styles.title}>User Login</Text>

            <TextInput
                style={styles.input}
                placeholder="Username"
                value={name}
                onChangeText={setName}
            />

            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <Button title="Login" onPress={handleLogin} />


        </View>
    );
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f8f9fa",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
        fontSize: 16,
    },

    logo: {
        width: 150,
        height: 150,
        alignSelf: "center",
        marginBottom: 20,
        borderRadius: 75,
        resizeMode: "contain",
    },
});