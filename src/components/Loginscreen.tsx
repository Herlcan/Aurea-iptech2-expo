import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from "react-native";

// ─── Types ────────────────────────────────────────────────────────────────────

export type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    avatar: string;
};

type Props = {
    onLogin: (user: User) => void;
};

// ─── Mock Users ───────────────────────────────────────────────────────────────

const MOCK_USERS: (User & { password: string })[] = [
    {
        id: 1,
        name: "Rhancel Aurea",
        email: "rhanz@gmail.com",
        password: "rhanz1234",
        role: "Student",
        avatar: "AR",
    },
    {
        id: 2,
        name: "Ben Santos",
        email: "ben@school.edu",
        password: "ben123",
        role: "Student",
        avatar: "BS",
    },
    {
        id: 3,
        name: "Ms. Cruz",
        email: "teacher@school.edu",
        password: "teacher123",
        role: "Teacher",
        avatar: "MC",
    },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function LoginScreen({ onLogin }: Props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showHint, setShowHint] = useState(false);

    const handleLogin = () => {
        setError("");
        console.log("Login attempt:", { email, password }); // logs what was typed

        const match = MOCK_USERS.find(
            (u) =>
                u.email.toLowerCase() === email.trim().toLowerCase() &&
                u.password === password
        );

        if (match) {
            console.log("Login success:", match); // logs the matched user
            const { password: _, ...user } = match;
            onLogin(user);
        } else {
            console.log("Login failed — no matching user found");
            setError("Invalid email or password. Try a demo account below.");
        }
    };

    const fillDemo = (user: (typeof MOCK_USERS)[0]) => {
        setEmail(user.email);
        setPassword(user.password);
        setError("");
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

            {/* ── HEADER ── */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>📝 Tech Quiz</Text>
                <Text style={styles.headerSubtitle}>Sign in to continue</Text>
            </View>

            {/* ── BODY ── */}
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">

                    {/* Login Card */}
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Welcome back</Text>
                        <Text style={styles.cardSubtitle}>Enter your credentials to access the quiz</Text>

                        {/* Email */}
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="you@school.edu"
                            placeholderTextColor="#9CA3AF"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />

                        {/* Password */}
                        <Text style={styles.label}>Password</Text>
                        <View style={styles.passwordRow}>
                            <TextInput
                                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                                placeholder="Enter password"
                                placeholderTextColor="#9CA3AF"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity
                                style={styles.eyeButton}
                                onPress={() => setShowPassword((v) => !v)}
                            >
                                <Text style={styles.eyeIcon}>{showPassword ? "🙈" : "👁️"}</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Error */}
                        {error !== "" && (
                            <View style={styles.errorBox}>
                                <Text style={styles.errorText}>⚠️ {error}</Text>
                            </View>
                        )}

                        {/* Login Button */}
                        <TouchableOpacity
                            style={styles.loginButton}
                            onPress={handleLogin}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.loginButtonText}>Sign In</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Demo Accounts */}
                    <View style={styles.demoSection}>
                        <TouchableOpacity
                            style={styles.hintToggle}
                            onPress={() => setShowHint((v) => !v)}
                        >
                            <Text style={styles.hintToggleText}>
                                {showHint ? "▲ Hide demo accounts" : "▼ Use a demo account"}
                            </Text>
                        </TouchableOpacity>

                        {showHint &&
                            MOCK_USERS.map((user) => (
                                <TouchableOpacity
                                    key={user.id}
                                    style={styles.demoCard}
                                    onPress={() => fillDemo(user)}
                                    activeOpacity={0.75}
                                >
                                    <View style={styles.demoAvatar}>
                                        <Text style={styles.demoAvatarText}>{user.avatar}</Text>
                                    </View>
                                    <View style={styles.demoInfo}>
                                        <Text style={styles.demoName}>{user.name}</Text>
                                        <Text style={styles.demoEmail}>{user.email}</Text>
                                    </View>
                                    <View style={[styles.roleBadge, user.role === "Teacher" ? styles.roleBadgeTeacher : styles.roleBadgeStudent]}>
                                        <Text style={[styles.roleText, user.role === "Teacher" ? styles.roleTextTeacher : styles.roleTextStudent]}>
                                            {user.role}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* ── FOOTER ── */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>
                    🔒 Demo app — no real data is stored
                </Text>
            </View>
        </SafeAreaView>
    );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const PURPLE = "#4F46E5";
const PURPLE_LIGHT = "#EEF2FF";
const PURPLE_DARK = "#3730A3";
const GREEN = "#16A34A";
const GREEN_LIGHT = "#DCFCE7";
const GRAY_100 = "#F3F4F6";
const GRAY_200 = "#E5E7EB";
const GRAY_500 = "#6B7280";
const GRAY_800 = "#1F2937";
const WHITE = "#FFFFFF";
const RED = "#DC2626";
const RED_LIGHT = "#FEE2E2";

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: GRAY_100 },

    header: {
        backgroundColor: PURPLE,
        paddingVertical: 24,
        paddingHorizontal: 20,
        elevation: 8,
        shadowColor: PURPLE_DARK,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    headerTitle: { color: WHITE, fontSize: 24, fontWeight: "700" },
    headerSubtitle: { color: "rgba(255,255,255,0.75)", fontSize: 14, marginTop: 4 },

    body: { padding: 20, paddingBottom: 32 },

    card: {
        backgroundColor: WHITE,
        borderRadius: 16,
        padding: 24,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 6,
        elevation: 3,
    },
    cardTitle: { fontSize: 20, fontWeight: "700", color: GRAY_800, marginBottom: 4 },
    cardSubtitle: { fontSize: 14, color: GRAY_500, marginBottom: 24 },

    label: { fontSize: 13, fontWeight: "600", color: GRAY_800, marginBottom: 6 },
    input: {
        borderWidth: 1.5,
        borderColor: GRAY_200,
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 15,
        color: GRAY_800,
        backgroundColor: GRAY_100,
        marginBottom: 16,
    },
    passwordRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 16,
    },
    eyeButton: {
        paddingHorizontal: 10,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: GRAY_200,
        backgroundColor: GRAY_100,
    },
    eyeIcon: { fontSize: 16 },

    errorBox: {
        backgroundColor: RED_LIGHT,
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
    },
    errorText: { color: RED, fontSize: 13, fontWeight: "500" },

    loginButton: {
        backgroundColor: PURPLE,
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: "center",
        shadowColor: PURPLE_DARK,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    loginButtonText: { color: WHITE, fontSize: 16, fontWeight: "700" },

    demoSection: { gap: 10 },
    hintToggle: { alignItems: "center", paddingVertical: 8 },
    hintToggleText: { color: PURPLE, fontSize: 14, fontWeight: "600" },

    demoCard: {
        backgroundColor: WHITE,
        borderRadius: 12,
        padding: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        borderWidth: 1.5,
        borderColor: GRAY_200,
    },
    demoAvatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: PURPLE_LIGHT,
        alignItems: "center",
        justifyContent: "center",
    },
    demoAvatarText: { color: PURPLE, fontWeight: "700", fontSize: 13 },
    demoInfo: { flex: 1 },
    demoName: { fontSize: 14, fontWeight: "600", color: GRAY_800 },
    demoEmail: { fontSize: 12, color: GRAY_500, marginTop: 2 },

    roleBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    roleBadgeStudent: { backgroundColor: PURPLE_LIGHT },
    roleBadgeTeacher: { backgroundColor: GREEN_LIGHT },
    roleText: { fontSize: 11, fontWeight: "700" },
    roleTextStudent: { color: PURPLE },
    roleTextTeacher: { color: GREEN },

    footer: {
        backgroundColor: WHITE,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: GRAY_200,
        alignItems: "center",
    },
    footerText: { fontSize: 13, color: GRAY_500 },
});