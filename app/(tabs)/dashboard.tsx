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

/* ===================== DASHBOARD ===================== */

export default function Dashboard() {
    return (
        <ScrollView style={styles.container}>
            {/* AIRPODS PANEL */}
            <AirPodsPanel />

            {/* STATUS CARDS */}
            <StatusCards />

            {/* QUICK ACTIONS */}
            <Text style={styles.sectionTitle}>Quick Actions</Text>

            <View style={styles.actionsGrid}>
                {[
                    { icon: "volume-high", label: "Adjust Volume" },
                    { icon: "sync", label: "Sync Device" },
                    { icon: "play", label: "Test Audio" },
                    { icon: "settings", label: "Settings" },
                ].map((item, index) => (
                    <Pressable key={index} style={styles.actionCard}>
                        <Ionicons name={item.icon as any} size={24} color="#2563eb" />
                        <Text style={styles.actionText}>{item.label}</Text>
                    </Pressable>
                ))}
            </View>
        </ScrollView>
    );
}

/* ===================== AIRPODS PANEL ===================== */

function AirPodsPanel() {
    const [connected, setConnected] = useState(true);
    const [left, setLeft] = useState(72);
    const [right, setRight] = useState(88);
    const [ambient, setAmbient] = useState(false);
    const [mute, setMute] = useState(false);

    return (
        <View style={styles.airpodCard}>
            <View style={styles.airpodHeader}>
                <Text style={styles.airpodTitle}>AirPods Pro</Text>

                <Pressable
                    style={[
                        styles.statusPill,
                        { backgroundColor: connected ? "#dcfce7" : "#fee2e2" },
                    ]}
                    onPress={() => setConnected(!connected)}
                >
                    <View
                        style={[
                            styles.dot,
                            { backgroundColor: connected ? "#22c55e" : "#ef4444" },
                        ]}
                    />
                    <Text style={styles.statusText}>
                        {connected ? "Connected" : "Disconnected"}
                    </Text>
                </Pressable>
            </View>

            {/* POD IMAGES */}
            <View style={styles.podsRow}>
                <Image
                    source={{
                        uri: "https://i.ebayimg.com/images/g/l7QAAeSw3BZoleyG/s-l140.webp",
                    }}
                    style={styles.pod}
                />
                <Image
                    source={{
                        uri: "https://i.ebayimg.com/images/g/7ecAAOSwuMliK-IY/s-l140.webp",
                    }}
                    style={[styles.pod, { transform: [{ scaleX: -1 }] }]}
                />
            </View>

            {/* BATTERY */}
            <View style={styles.batteryRow}>
                <Battery label="L" value={left} />
                <Battery label="R" value={right} />
            </View>

            {/* VOLUME */}
            <View style={styles.controlRow}>
                <Control label="Left" value={left} setValue={setLeft} />
                <Control label="Right" value={right} setValue={setRight} />
            </View>

            {/* TOGGLES */}
            <Toggle label="Ambient Mode" value={ambient} onChange={setAmbient} />
            <Toggle label="Mute Microphone" value={mute} onChange={setMute} />
        </View>
    );
}

/* ===================== STATUS CARDS ===================== */

function StatusCards() {
    const stats = [
        {
            title: "Device Status",
            value: "Connected",
            icon: "checkmark-circle",
            color: "#22c55e",
        },
        {
            title: "Battery",
            value: "82%",
            icon: "battery-half",
            color: "#3b82f6",
        },
        {
            title: "Audio Quality",
            value: "Optimal",
            icon: "volume-high",
            color: "#8b5cf6",
        },
        {
            title: "Speech Clarity",
            value: "+12%",
            icon: "trending-up",
            color: "#f59e0b",
        },
    ];

    return (
        <View style={styles.statsGrid}>
            {stats.map((item, i) => (
                <View key={i} style={styles.statCard}>
                    <Ionicons name={item.icon as any} size={26} color={item.color} />
                    <Text style={styles.statTitle}>{item.title}</Text>
                    <Text style={[styles.statValue, { color: item.color }]}>
                        {item.value}
                    </Text>
                </View>
            ))}
        </View>
    );
}

/* ===================== SMALL COMPONENTS ===================== */

function Battery({ label, value }: any) {
    return (
        <View style={styles.batteryCol}>
            <Text style={styles.batteryLabel}>{label} {value}%</Text>
            <View style={styles.batteryBar}>
                <View style={[styles.batteryFill, { width: `${value}%` }]} />
            </View>
        </View>
    );
}

function Control({ label, value, setValue }: any) {
    return (
        <View style={styles.controlBox}>
            <Text style={styles.controlLabel}>{label}</Text>
            <Text style={styles.controlValue}>{value}</Text>
            <View style={styles.controlBtns}>
                <Pressable onPress={() => setValue(value - 1)}>
                    <Text style={styles.controlBtn}>−</Text>
                </Pressable>
                <Pressable onPress={() => setValue(value + 1)}>
                    <Text style={styles.controlBtn}>+</Text>
                </Pressable>
            </View>
        </View>
    );
}

function Toggle({ label, value, onChange }: any) {
    return (
        <View style={styles.toggleRow}>
            <Text style={styles.toggleText}>{label}</Text>
            <Switch value={value} onValueChange={onChange} />
        </View>
    );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8fafc",
        padding: 14,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        marginVertical: 12,
    },

    /* AIRPODS */
    airpodCard: {
        backgroundColor: "#fff",
        borderRadius: 22,
        padding: 16,
        marginBottom: 20,
        elevation: 4,
    },

    airpodHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    airpodTitle: {
        fontSize: 18,
        fontWeight: "800",
    },

    statusPill: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },

    statusText: {
        fontSize: 12,
        fontWeight: "600",
    },

    podsRow: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginVertical: 16,
    },

    pod: {
        width: 90,
        height: 90,
        resizeMode: "contain",
    },

    batteryRow: {
        flexDirection: "row",
        gap: 12,
    },

    batteryCol: {
        flex: 1,
    },

    batteryLabel: {
        fontSize: 12,
        marginBottom: 4,
    },

    batteryBar: {
        height: 6,
        backgroundColor: "#e5e7eb",
        borderRadius: 6,
    },

    batteryFill: {
        height: 6,
        backgroundColor: "#22c55e",
        borderRadius: 6,
    },

    controlRow: {
        flexDirection: "row",
        gap: 12,
        marginTop: 14,
    },

    controlBox: {
        flex: 1,
        padding: 10,
        borderRadius: 14,
        backgroundColor: "#f9fafb",
    },

    controlLabel: {
        fontSize: 12,
    },

    controlValue: {
        fontSize: 20,
        fontWeight: "800",
    },

    controlBtns: {
        flexDirection: "row",
        gap: 10,
        marginTop: 6,
    },

    controlBtn: {
        fontSize: 22,
        fontWeight: "700",
        color: "#2563eb",
    },

    toggleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 12,
    },

    toggleText: {
        fontSize: 13,
        fontWeight: "600",
    },

    /* STATUS */
    statsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginBottom: 20,
    },

    statCard: {
        width: "48%",
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 14,
        marginBottom: 12,
        alignItems: "center",
        elevation: 3,
    },

    statTitle: {
        fontSize: 12,
        fontWeight: "600",
        marginTop: 6,
    },

    statValue: {
        fontSize: 16,
        fontWeight: "800",
        marginTop: 4,
    },

    /* ACTIONS */
    actionsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },

    actionCard: {
        width: "48%",
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 14,
        alignItems: "center",
        marginBottom: 12,
        elevation: 2,
    },

    actionText: {
        marginTop: 6,
        fontWeight: "600",
    },
});