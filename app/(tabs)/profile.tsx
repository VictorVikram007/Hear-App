import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    Pressable,
    TextInput,
    Modal,
    Switch,
    TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
    const [isEditing, setIsEditing] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [theme, setTheme] = useState("light");
    const [reports, setReports] = useState([]);

    const isDark = theme === "dark";

    const colors = {
        bg: isDark ? "#0f172a" : "#f4f6fb",
        card: isDark ? "#1e293b" : "#ffffff",
        text: isDark ? "#f8fafc" : "#000",
        muted: isDark ? "#94a3b8" : "#6b7280",
        primary: "#ff5c8a",
    };

    const [profile, setProfile] = useState({
        name: "Asha Raman",
        email: "asha.raman@example.com",
        gender: "Female",
        dob: "12 Aug 1998",
        location: "Chennai, India",
    });

    const pickReport = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            quality: 1,
        });

        if (!result.canceled) {
            setReports([...reports, result.assets[0].uri]);
        }
    };

    return (
        <>
            <ScrollView style={[styles.page, { backgroundColor: colors.bg }]}>
                {/* HEADER */}
                <LinearGradient colors={["#1c7bf7ff", "#7dabefff"]} style={styles.header}>
                    <TouchableOpacity
                        style={styles.settingsIcon}
                        onPress={() => setShowSettings(true)}
                    >
                        <Ionicons name="settings-outline" size={26} color="#fff" />
                    </TouchableOpacity>

                    <Image
                        source={{
                            uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
                        }}
                        style={styles.avatar}
                    />

                    <Text style={styles.userName}>{profile.name}</Text>
                    <Text style={styles.subText}>Premium Patient</Text>
                </LinearGradient>

                {/* PROFILE INFO */}
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                        Personal Information
                    </Text>

                    <Info label="Email" value={profile.email} color={colors} />
                    <Info label="Gender" value={profile.gender} color={colors} />
                    <Info label="DOB" value={profile.dob} color={colors} />
                    <Info label="Location" value={profile.location} color={colors} />

                    <Pressable style={styles.primaryBtn}>
                        <Text style={styles.primaryText}>Edit Profile</Text>
                    </Pressable>
                </View>

                {/* HEARING SUMMARY */}
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                        Hearing Summary
                    </Text>
                    <Text style={{ color: colors.text }}>Status: Normal ✅</Text>
                    <Text style={{ color: colors.muted }}>
                        Last Check: 12 March 2025
                    </Text>
                </View>

                {/* AUDIOLOGIST */}
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                        Your Audiologist
                    </Text>

                    <View style={styles.audiologistRow}>
                        <Image
                            source={{
                                uri: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
                            }}
                            style={styles.audiologistAvatar}
                        />
                        <View style={{ marginLeft: 12 }}>
                            <Text style={{ color: colors.text, fontWeight: "700" }}>
                                Dr. R. Karthik, Au.D
                            </Text>
                            <Text style={{ color: colors.muted }}>Clinical Audiologist</Text>
                            <Text style={{ color: colors.muted }}>8+ Years Experience</Text>
                        </View>
                    </View>
                </View>

                {/* REPORTS */}
                <View style={[styles.card, { backgroundColor: colors.card }]}>
                    <Text style={[styles.cardTitle, { color: colors.text }]}>
                        Hearing Reports
                    </Text>

                    {reports.length === 0 ? (
                        <Text style={{ color: colors.muted }}>No reports uploaded</Text>
                    ) : (
                        reports.map((_, i) => (
                            <Text key={i} style={{ color: colors.text }}>
                                📄 Report {i + 1}
                            </Text>
                        ))
                    )}

                    <Pressable style={styles.outlineBtn} onPress={() => router.push('/report-upload')}>
                        <Text style={{ color: colors.primary }}>Upload Report</Text>
                    </Pressable>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* SETTINGS PANEL */}
            <Modal visible={showSettings} animationType="slide" transparent>
                <View style={styles.overlay}>
                    <View style={[styles.drawer, { backgroundColor: colors.card }]}>
                        <View style={styles.drawerHeader}>
                            <Text style={[styles.drawerTitle, { color: colors.text }]}>
                                Settings
                            </Text>
                            <Pressable onPress={() => setShowSettings(false)}>
                                <Ionicons name="close" size={24} color={colors.text} />
                            </Pressable>
                        </View>

                        {/* THEME */}
                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>Theme</Text>
                            {["light", "dark"].map((item) => (
                                <Pressable
                                    key={item}
                                    style={styles.option}
                                    onPress={() => setTheme(item)}
                                >
                                    <Text>{item.toUpperCase()}</Text>
                                </Pressable>
                            ))}
                        </View>

                        {/* NOTIFICATIONS */}
                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>Notifications</Text>
                            <View style={styles.row}>
                                <Text>Enable Notifications</Text>
                                <Switch value={notifications} onValueChange={setNotifications} />
                            </View>
                        </View>

                        {/* HELP & SUPPORT */}
                        <View style={styles.card}>
                            <Text style={styles.cardTitle}>Help & Support</Text>

                            <Pressable style={styles.option}>
                                <Ionicons name="chatbubble-ellipses-outline" size={18} />
                                <Text style={styles.optionText}>Chat with Us</Text>
                            </Pressable>

                            <Pressable style={styles.option}>
                                <Ionicons name="help-circle-outline" size={18} />
                                <Text style={styles.optionText}>Help Center</Text>
                            </Pressable>

                            <Pressable style={styles.option}>
                                <Ionicons name="mail-outline" size={18} />
                                <Text style={styles.optionText}>Contact Support</Text>
                            </Pressable>
                        </View>

                        {/* LOGOUT */}
                        <View style={styles.card}>
                            <Pressable style={styles.logoutBtn}>
                                <Text style={styles.logoutText}>Log Out</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </>
    );
}

/* COMPONENTS */
const Info = ({ label, value, color }) => (
    <View style={{ marginBottom: 10 }}>
        <Text style={{ color: color.muted }}>{label}</Text>
        <Text style={{ color: color.text, fontWeight: "600" }}>{value}</Text>
    </View>
);

/* STYLES */
const styles = StyleSheet.create({
    page: { flex: 1 },

    header: {
        alignItems: "center",
        paddingVertical: 36,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },

    settingsIcon: {
        position: "absolute",
        top: 50,
        right: 20,
        zIndex: 10,
    },

    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        borderWidth: 3,
        borderColor: "#fff",
        marginBottom: 10,
    },

    userName: { fontSize: 18, fontWeight: "800", color: "#fff" },
    subText: { color: "#ffe6ee" },

    card: {
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 24,
        padding: 16,
    },

    cardTitle: {
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 12,
    },

    primaryBtn: {
        backgroundColor: "#5c85ffff",
        paddingVertical: 12,
        borderRadius: 999,
        alignItems: "center",
        marginTop: 12,
    },

    primaryText: { color: "#fff", fontWeight: "700" },

    audiologistRow: {
        flexDirection: "row",
        alignItems: "center",
    },

    audiologistAvatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },

    outlineBtn: {
        borderWidth: 1,
        borderColor: "#ff5c8a",
        paddingVertical: 12,
        borderRadius: 999,
        alignItems: "center",
        marginTop: 10,
    },

    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "flex-end",
    },

    drawer: {
        height: "85%",
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 16,
    },

    drawerHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    drawerTitle: {
        fontSize: 18,
        fontWeight: "700",
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    option: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 12,
    },

    optionText: {
        fontSize: 14,
    },

    logoutBtn: {
        backgroundColor: "#ffe4e6",
        paddingVertical: 14,
        borderRadius: 999,
        alignItems: "center",
    },

    logoutText: {
        color: "#dc2626",
        fontWeight: "700",
    },
});