import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../utilis/constants";

export default function RoleSelectionScreen() {
  const navigation = useNavigation();

  const handleSelect = (role) => {
    // TODO: route to the correct navigator once available
    // For now we simply acknowledge the selection to avoid navigation errors.
    console.log(`Selected role: ${role}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Your Role</Text>
      <Text style={styles.subtitle}>
        Choose how you want to use GigKasi to continue.
      </Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, styles.primary]}
          onPress={() => handleSelect("client")}
        >
          <Text style={styles.buttonText}>I&apos;m a Client</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.secondary]}
          onPress={() => handleSelect("worker")}
        >
          <Text style={styles.buttonText}>I&apos;m a Worker</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: COLORS.light,
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    color: COLORS.light,
    opacity: 0.8,
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
  },
  buttonGroup: {
    width: "100%",
    gap: 16,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  primary: {
    backgroundColor: COLORS.highlight,
  },
  secondary: {
    backgroundColor: COLORS.accentDark,
  },
  buttonText: {
    color: COLORS.light,
    fontSize: 16,
    fontWeight: "600",
  },
});
