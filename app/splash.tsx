// app/splash.tsx
import React, { useEffect, useRef } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    Animated,
    Easing,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Splash() {
    const router = useRouter();

    // Animation values
    const scale = useRef(new Animated.Value(0.3)).current; // start small
    const opacity = useRef(new Animated.Value(0)).current; // fade in

    useEffect(() => {
        // Logo zoom-in + fade-in
        Animated.parallel([
            Animated.timing(scale, {
                toValue: 1.1, // slight overshoot
                duration: 900,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 500,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }),
        ]).start(() => {
            // settle back to final size
            Animated.timing(scale, {
                toValue: 1,
                duration: 180,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        });

        // Check if user is logged in after animation finishes
        const timer = setTimeout(async () => {
            try {
                const authToken = await AsyncStorage.getItem("authToken");
                if (authToken) {
                    router.replace("/(tabs)");
                } else {
                    router.replace("/login");
                }
            } catch (error) {
                router.replace("/login");
            }
        }, 1300); // matches the total animation time

        return () => clearTimeout(timer);
    }, [router, scale, opacity]);

    return (
        <View style={styles.container}>
            <Animated.View
                style={[
                    styles.content,
                    {
                        opacity,
                        transform: [{ scale }],
                    },
                ]}
            >
                {/* Logo */}
                <Image
                    source={require("../assets/images/hear-logo.png")}
                    style={styles.logo}
                    resizeMode="contain"
                />

                {/* App Name */}
                <Text style={styles.title}>H . E . A . R</Text>

                {/* Optional small subtitle */}
                <Text style={styles.tagline}>Hear Better. Live Clearer.</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff", // pure white background
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        alignItems: "center",
    },
    logo: {
        width: 140,
        height: 140,
        marginBottom: 16,
    },
    title: {
        fontSize: 30,
        letterSpacing: 6,
        color: "#000000",
        fontFamily: "PacificaCondensed", // uses your loaded font
        marginBottom: 4,
    },
    tagline: {
        fontSize: 13,
        color: "#555555",
    },
});