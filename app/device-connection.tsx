import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Pressable,
    Switch,
    Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function DeviceConnection() {
    const [connected, setConnected] = useState(false);
    const [scanning, setScanning] = useState(false);

    const handleConnect = () => {
        setScanning(true);
        setTimeout(() => {
            setConnected(true);
            setScanning(false);
        }, 2000);
    };

    return (
        <ScrollView style={styles.container}>
            {/* CONNECTION STATUS */}
            <View style={styles.statusCard}>
                <Ionicons 
                    name={connected ? "checkmark-circle" : "close-circle"} 
                    size={48} 
                    color={connected ? "#22c55e" : "#ef4444"} 
                />
                <Text style={styles.statusTitle}>
                    {connected ? "Connected" : "Disconnected"}
                </Text>
                <Text style={styles.statusSubtitle}>
                    {connected ? "Your hearing device is ready" : "No device connected"}
                </Text>
            </View>

            {/* DEVICE INFO */}
            {connected && (
                <View style={styles.deviceCard}>
                    <Text style={styles.cardTitle}>Connected Device</Text>
                    <View style={styles.deviceInfo}>
                        <Image
                            source={{
                                uri: "https://i.ebayimg.com/images/g/l7QAAeSw3BZoleyG/s-l140.webp",
                            }}
                            style={styles.deviceImage}
                        />
                        <View style={styles.deviceDetails}>
                            <Text style={styles.deviceName}>Hearing Aid Pro</Text>
                            <Text style={styles.deviceModel}>Model: HA-2024</Text>
                            <Text style={styles.deviceBattery}>Battery: 85%</Text>
                        </View>
                    </View>
                </View>
            )}

            {/* CONNECTION CONTROLS */}
            <View style={styles.controlsCard}>
                <Text style={styles.cardTitle}>Device Controls</Text>
                
                <Pressable 
                    style={[styles.connectBtn, scanning && styles.scanningBtn]}
                    onPress={handleConnect}
                    disabled={scanning || connected}
                >
                    <Text style={styles.connectBtnText}>
                        {scanning ? "Scanning..." : connected ? "Connected" : "Connect Device"}
                    </Text>
                </Pressable>

                {connected && (
                    <Pressable 
                        style={styles.disconnectBtn}
                        onPress={() => setConnected(false)}
                    >
                        <Text style={styles.disconnectBtnText}>Disconnect</Text>
                    </Pressable>
                )}
            </View>

            {/* SETTINGS */}
            {connected && (
                <View style={styles.settingsCard}>
                    <Text style={styles.cardTitle}>Device Settings</Text>
                    
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Auto-Connect</Text>
                        <Switch value={true} />
                    </View>
                    
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Low Battery Alerts</Text>
                        <Switch value={true} />
                    </View>
                    
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Connection Notifications</Text>
                        <Switch value={false} />
                    </View>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8fafc",
        padding: 16,
    },
    statusCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        alignItems: "center",
        marginBottom: 16,
        elevation: 2,
    },
    statusTitle: {
        fontSize: 20,
        fontWeight: "700",
        marginTop: 12,
    },
    statusSubtitle: {
        fontSize: 14,
        color: "#6b7280",
        marginTop: 4,
    },
    deviceCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginBottom: 12,
    },
    deviceInfo: {
        flexDirection: "row",
        alignItems: "center",
    },
    deviceImage: {
        width: 60,
        height: 60,
        resizeMode: "contain",
    },
    deviceDetails: {
        marginLeft: 16,
        flex: 1,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: "600",
    },
    deviceModel: {
        fontSize: 14,
        color: "#6b7280",
        marginTop: 2,
    },
    deviceBattery: {
        fontSize: 14,
        color: "#22c55e",
        marginTop: 2,
    },
    controlsCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
    },
    connectBtn: {
        backgroundColor: "#2563eb",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        marginTop: 8,
    },
    scanningBtn: {
        backgroundColor: "#6b7280",
    },
    connectBtnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    disconnectBtn: {
        backgroundColor: "#ef4444",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        marginTop: 8,
    },
    disconnectBtnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    settingsCard: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        elevation: 2,
    },
    settingRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#f3f4f6",
    },
    settingLabel: {
        fontSize: 14,
        fontWeight: "500",
    },
});