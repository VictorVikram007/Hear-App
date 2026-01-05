import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Modal,
    TextInput,
} from "react-native";
import Slider from "@react-native-community/slider";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from "react-native-svg";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function ControlPanel() {
    const [formula, setFormula] = useState("NAL-NL2");
    const [showFormulaMenu, setShowFormulaMenu] = useState(false);
    const [showFrequencyMenu, setShowFrequencyMenu] = useState(false);

    const [isEditing, setIsEditing] = useState(false);
    const [showAuth, setShowAuth] = useState(false);
    const [password, setPassword] = useState("");

    const [reverb, setReverb] = useState(7);
    const [stereoWidth, setStereoWidth] = useState(0);
    const [volume, setVolume] = useState(80);

    const [freqs, setFreqs] = useState([
        { label: "125Hz", L: -10, R: 10, G: 18 },
        { label: "250Hz", L: 15, R: 15, G: 12 },
        { label: "500Hz", L: 25, R: 25, G: 18 },
        { label: "1kHz", L: 35, R: 35, G: 25 },
        { label: "2kHz", L: 45, R: 45, G: 22 },
    ]);

    const [selectedFreq, setSelectedFreq] = useState("125Hz");

    /* ---------- AUTH ---------- */
    const unlock = () => {
        if (password === "121") {
            setIsEditing(true);
            setShowAuth(false);
            setPassword("");
        } else alert("Wrong password");
    };

    const saveAndLock = () => {
        setIsEditing(false);
    };

    /* ---------- GRAPH ---------- */
    const values = freqs.map((f) => f.G);
    const max = Math.max(...values);
    const min = Math.min(...values);

    const scaleX = (i: number) =>
        (i / (values.length - 1)) * (SCREEN_WIDTH - 40);

    const scaleY = (v: number) =>
        200 - ((v - min) / (max - min)) * 200;

    const path = values
        .map((v, i) => `${i === 0 ? "M" : "L"} ${scaleX(i)} ${scaleY(v)}`)
        .join(" ");

    const updateFreq = (key: "L" | "R" | "G", value: number) => {
        if (!isEditing) return;
        setFreqs((prev) =>
            prev.map((f) =>
                f.label === selectedFreq ? { ...f, [key]: value } : f
            )
        );
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>

            {/* HEADER */}
            <View style={styles.header}>
                <Ionicons name="chevron-back" size={26} />
                <Text style={styles.title}>Control Panel</Text>
                <View style={{ width: 26 }} />
            </View>

            {/* GRAPH */}
            <View style={styles.section}>
                <View style={styles.graphHeader}>
                    <Text style={styles.sectionTitle}>Hearing Graph</Text>

                    <TouchableOpacity
                        style={styles.formulaBox}
                        onPress={() => setShowFormulaMenu(true)}
                    >
                        <Text style={styles.formulaText}>{formula}</Text>
                        <Ionicons name="chevron-down" size={18} />
                    </TouchableOpacity>
                </View>

                <Svg width={SCREEN_WIDTH - 40} height={200}>
                    <Defs>
                        <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0%" stopColor="#ff4d4d" stopOpacity="0.4" />
                            <Stop offset="100%" stopColor="#ff4d4d" stopOpacity="0.05" />
                        </LinearGradient>
                    </Defs>

                    <Path d={`${path} L ${SCREEN_WIDTH - 40} 200 L 0 200 Z`} fill="url(#grad)" />
                    <Path d={path} stroke="#ff4d4d" strokeWidth={3} fill="none" />

                    {values.map((v, i) => (
                        <Circle key={i} cx={scaleX(i)} cy={scaleY(v)} r={4} fill="#ff4d4d" />
                    ))}
                </Svg>
            </View>

            {/* FREQUENCY RESPONSE */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Frequency Response</Text>

                <TouchableOpacity
                    style={styles.dropdown}
                    onPress={() => setShowFrequencyMenu(true)}
                >
                    <Text>{selectedFreq}</Text>
                    <Ionicons name="chevron-down" size={18} />
                </TouchableOpacity>

                {["L", "R", "G"].map((key) => (
                    <View key={key}>
                        <Text style={styles.earLabel}>
                            {key === "L" ? "Left" : key === "R" ? "Right" : "Gain"} —{" "}
                            {freqs.find((f) => f.label === selectedFreq)![key]} dB
                        </Text>

                        <Slider
                            disabled={!isEditing}
                            minimumValue={key === "G" ? 0 : -50}
                            maximumValue={key === "G" ? 30 : 50}
                            value={freqs.find((f) => f.label === selectedFreq)![key]}
                            onValueChange={(v) => updateFreq(key as any, v)}
                            minimumTrackTintColor={isEditing ? "#ff4d4d" : "#aaa"}
                            maximumTrackTintColor="#ddd"
                        />
                    </View>
                ))}
            </View>

            {/* QUICK PRESETS */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Presets</Text>

                <View style={styles.presetRow}>
                    <PresetButton icon="chatbubble-ellipses" label="Speech" />
                    <PresetButton icon="musical-notes" label="Music" />
                    <PresetButton icon="leaf" label="Outdoor" />

                    {!isEditing ? (
                        <TouchableOpacity
                            style={[styles.presetBtn, { borderColor: "#ff4d4d" }]}
                            onPress={() => setShowAuth(true)}
                        >
                            <Ionicons name="lock-closed" size={22} color="#ff4d4d" />
                            <Text style={{ marginTop: 4, color: "#ff4d4d" }}>Unlock</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity
                            style={[styles.presetBtn, { borderColor: "#4CAF50" }]}
                            onPress={saveAndLock}
                        >
                            <Ionicons name="save" size={22} color="#4CAF50" />
                            <Text style={{ marginTop: 4, color: "#4CAF50" }}>Save</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* SPATIAL AUDIO */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Spatial Audio</Text>
                <SliderRow label="Reverb" value={reverb} onChange={setReverb} />
                <SliderRow label="Stereo Width" value={stereoWidth} onChange={setStereoWidth} />
            </View>

            {/* MASTER VOLUME */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Master Volume</Text>
                <Slider
                    value={volume}
                    onValueChange={setVolume}
                    minimumValue={0}
                    maximumValue={100}
                    minimumTrackTintColor="#ff4d4d"
                    maximumTrackTintColor="#ddd"
                />
            </View>

            {/* FORMULA MODAL */}
            <Modal visible={showFormulaMenu} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.formulaModal}>
                        {["NAL-NL2", "DSL-v5", "Proprietary"].map((item) => (
                            <TouchableOpacity
                                key={item}
                                style={styles.formulaOption}
                                onPress={() => {
                                    setFormula(item);
                                    setShowFormulaMenu(false);
                                }}
                            >
                                <Text style={styles.formulaOptionText}>{item}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>

            {/* FREQUENCY MODAL */}
            <Modal visible={showFrequencyMenu} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.formulaModal}>
                        {freqs.map((f) => (
                            <TouchableOpacity
                                key={f.label}
                                style={styles.formulaOption}
                                onPress={() => {
                                    setSelectedFreq(f.label);
                                    setShowFrequencyMenu(false);
                                }}
                            >
                                <Text style={styles.formulaOptionText}>{f.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>

            {/* PASSWORD MODAL */}
            <Modal visible={showAuth} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Verify it's you</Text>

                        <TextInput
                            style={styles.input}
                            secureTextEntry
                            placeholder="Enter password"
                            value={password}
                            onChangeText={setPassword}
                        />

                        <View style={{ flexDirection: "row", marginTop: 15 }}>
                            <TouchableOpacity
                                style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                                onPress={() => setShowAuth(false)}
                            >
                                <Text>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.modalBtn, { backgroundColor: "#ff4d4d" }]}
                                onPress={unlock}
                            >
                                <Text style={{ color: "#fff" }}>Verify</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}

/* ---------- COMPONENTS ---------- */

function PresetButton({ icon, label }: { icon: any; label: string }) {
    return (
        <TouchableOpacity style={styles.presetBtn}>
            <Ionicons name={icon} size={24} color="#333" />
            <Text style={{ marginTop: 4 }}>{label}</Text>
        </TouchableOpacity>
    );
}

function SliderRow({
    label,
    value,
    onChange,
}: {
    label: string;
    value: number;
    onChange: (v: number) => void;
}) {
    return (
        <View style={styles.sliderRow}>
            <Text style={styles.sliderLabel}>{label}</Text>
            <Slider
                style={{ flex: 1 }}
                value={value}
                onValueChange={onChange}
                minimumValue={-10}
                maximumValue={10}
                minimumTrackTintColor="#ff4d4d"
                maximumTrackTintColor="#ddd"
            />
            <Text style={styles.sliderValue}>{value.toFixed(1)}</Text>
        </View>
    );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20 },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 12,
    },

    title: { fontSize: 20, fontWeight: "bold" },

    section: {
        marginBottom: 22,
        padding: 12,
        borderRadius: 14,
        backgroundColor: "#fafafa",
    },

    sectionTitle: { fontSize: 15, fontWeight: "600", marginBottom: 10 },

    graphHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    formulaBox: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 36,
        minWidth: 130,
    },

    formulaText: { fontSize: 14 },

    presetRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    sliderRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },

    sliderValue: { width: 40, textAlign: "right" },

    earLabel: { fontSize: 13, marginTop: 10 },

    presetBtn: {
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#ddd",
        width: 80,
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },

    modalBox: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 14,
        width: "80%",
    },

    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        marginBottom: 12,
    },

    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
    },

    modalBtn: {
        flex: 1,
        margin: 6,
        padding: 12,
        borderRadius: 8,
        alignItems: "center",
    },

    formulaModal: {
        backgroundColor: "#fff",
        borderRadius: 14,
        width: "80%",
    },

    formulaOption: {
        padding: 16,
        borderBottomWidth: 1,
        borderColor: "#eee",
    },

    formulaOptionText: {
        fontSize: 16,
        textAlign: "center",
    },

    dropdown: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        padding: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },

    sliderLabel: {
        fontSize: 13,
        fontWeight: "500",
        marginRight: 10,
        width: 80,
    },
});