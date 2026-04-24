import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import LoginScreen, { User } from "./src/components/Loginscreen";
import QuizApp from "./src/components/QuizApp";
export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  // ── Not logged in → show Login
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // ── Logged in → show Quiz with logout banner
  return (
    <View style={styles.container}>
      {/* User Banner with Logout */}
      <View style={styles.userBanner}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{user.avatar}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userRole}>{user.role}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>

      {/* Quiz App */}
      <View style={styles.quizWrapper}>
        <QuizApp />
      </View>
    </View>
  );
}

const PURPLE = "#4F46E5";
const PURPLE_LIGHT = "#EEF2FF";
const GRAY_200 = "#E5E7EB";
const GRAY_500 = "#6B7280";
const GRAY_800 = "#1F2937";
const WHITE = "#FFFFFF";
const RED = "#DC2626";
const RED_LIGHT = "#FEE2E2";

const styles = StyleSheet.create({
  container: { flex: 1 },

  userBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: WHITE,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: GRAY_200,
    gap: 12,
    zIndex: 10,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: PURPLE_LIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: PURPLE, fontWeight: "700", fontSize: 13 },
  userInfo: { flex: 1 },
  userName: { fontSize: 14, fontWeight: "600", color: GRAY_800 },
  userRole: { fontSize: 12, color: GRAY_500 },

  logoutButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: RED_LIGHT,
    borderWidth: 1,
    borderColor: RED,
  },
  logoutText: { color: RED, fontSize: 13, fontWeight: "600" },

  quizWrapper: { flex: 1 },
});