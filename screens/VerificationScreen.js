import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../utilis/constants";

export default function VerificationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Verification Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: COLORS.light,
    fontSize: 20,
  },
});
