import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Icon from "react-native-vector-icons/FontAwesome";
import { router } from "expo-router";

export default function App() {
    const [isSignup, setIsSignup] = useState(false);

    const handleLogin = () => {
        router.replace("/(tabs)");
    };

    return (
        <LinearGradient
            colors={["#f9fafb", "#eef2f7"]}
            style={styles.container}
        >
            <StatusBar barStyle="dark-content" />

            {/* Brand */}
            <View style={styles.brandContainer}>
                <Text style={styles.brand}>Hear</Text>
                <Text style={styles.tagline}>
                    Designed for better listening
                </Text>
            </View>

            {/* Card */}
            <View style={styles.card}>
                <Text style={styles.heading}>
                    {isSignup ? "Create account" : "Welcome back"}
                </Text>

                <Text style={styles.subHeading}>
                    {isSignup
                        ? "Start your hearing journey"
                        : "Sign in to continue"}
                </Text>

                {isSignup && (
                    <TextInput
                        placeholder="Full name"
                        placeholderTextColor="#94a3b8"
                        style={styles.input}
                    />
                )}

                <TextInput
                    placeholder="Email address"
                    placeholderTextColor="#94a3b8"
                    keyboardType="email-address"
                    style={styles.input}
                />

                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#94a3b8"
                    secureTextEntry
                    style={styles.input}
                />

                <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
                    <Text style={styles.primaryText}>
                        {isSignup ? "Create account" : "Sign in"}
                    </Text>
                </TouchableOpacity>

                {/* Divider */}
                <View style={styles.divider}>
                    <View style={styles.line} />
                    <Text style={styles.or}>OR</Text>
                    <View style={styles.line} />
                </View>

                {/* Social */}
                <View style={styles.socialRow}>
                    <TouchableOpacity style={styles.socialBtn} onPress={handleLogin}>
                        <Icon name="google" size={18} color="#EA4335" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.socialBtn} onPress={handleLogin}>
                        <Icon name="apple" size={20} color="#111" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.socialBtn} onPress={handleLogin}>
                        <Icon name="facebook" size={18} color="#1877F2" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
                    <Text style={styles.switchText}>
                        {isSignup
                            ? "Already have an account? Sign in"
                            : "New here? Create an account"}
                    </Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 26,
        justifyContent: "center",
    },

    brandContainer: {
        marginBottom: 30,
    },

    brand: {
        fontSize: 36,
        fontWeight: "700",
        color: "#0f172a",
    },

    tagline: {
        fontSize: 15,
        color: "#64748b",
        marginTop: 4,
    },

    card: {
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 5,
    },

    heading: {
        fontSize: 22,
        fontWeight: "600",
        color: "#0f172a",
    },

    subHeading: {
        fontSize: 14,
        color: "#64748b",
        marginTop: 6,
        marginBottom: 18,
    },

    input: {
        borderWidth: 1,
        borderColor: "#e5e7eb",
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        marginBottom: 14,
        backgroundColor: "#fafafa",
    },

    primaryButton: {
        backgroundColor: "#2563eb",
        paddingVertical: 14,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 6,
    },

    primaryText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },

    divider: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 18,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#e5e7eb",
    },

    or: {
        marginHorizontal: 10,
        color: "#9ca3af",
        fontSize: 13,
    },

    socialRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    socialBtn: {
        borderWidth: 1,
        borderColor: "#e5e7eb",
        padding: 12,
        borderRadius: 14,
        width: "30%",
        alignItems: "center",
    },

    switchText: {
        textAlign: "center",
        marginTop: 20,
        color: "#475569",
    },
});