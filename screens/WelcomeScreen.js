// screens/WelcomeScreen.js
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Animated,
} from "react-native";
import LottieView from "lottie-react-native";
import { useNavigation } from "@react-navigation/native";
import { COLORS } from "../utilis/constants";

const { height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const buttonFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(400),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(200),
      Animated.timing(buttonFade, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.dark} />

      {/* Lottie background animation */}
      <View style={styles.lottieContainer}>
        <LottieView
          source={require("../assets/animations/team.json")}
          autoPlay
          loop
          style={styles.lottie}
        />
      </View>

      {/* Animated content */}
      <View style={styles.overlay}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={styles.title}>GigKasi</Text>
          <Text style={styles.subtitle}>Verified Informal Labour</Text>
        </Animated.View>

        <Animated.View style={{ opacity: buttonFade }}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </Animated.View>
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
  },
  lottieContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: height,
    opacity: 0.3,
  },
  lottie: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    alignItems: "center",
    justifyContent: "center",
    transform: [{ translateY: -80 }],
    paddingBottom: 30,
  },
  title: {
    color: COLORS.light,
    fontSize: 48,
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: 10,
  },
  subtitle: {
    color: COLORS.light,
    fontSize: 18,
    opacity: 0.8,
    marginBottom: 80,
    textAlign: "center",
  },
  button: {
    backgroundColor: COLORS.highlight,
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 40,
    transform: [{ translateY: 180 }],
  },
  buttonText: {
    color: COLORS.light,
    fontSize: 18,
    fontWeight: "bold",
  },
});
