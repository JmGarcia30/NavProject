import React from "react";
import { View, Text, Button, Image, ScrollView, StyleSheet, } from "react-native";

const HomeScreen = ({ navigation, route }) => {
    const { userName } = route.params || { userName: "User" };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <Image source={require("../assets/logo.png")} style={styles.logo} />
            <View style={styles.container}>
                <Text style={styles.welcome}>Welcome To our company, {userName}!</Text>
                <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
            </View>
        </ScrollView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        justifyContent: "center",
        backgroundColor: "#f2f2f2",
    },
    container: {
        alignItems: "center",
        padding: 20,
        backgroundColor: "#ffffff",
    },
    logo: {
        width: 200,
        height: 200,
        marginBottom: 20,
        borderRadius: 30,
        resizeMode: "contain",
        alignSelf: "center",
    },
    welcome: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },
});