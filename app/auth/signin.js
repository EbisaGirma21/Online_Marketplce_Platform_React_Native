import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../context/AuthContext";
import { StatusBar } from "expo-status-bar";
import { COLOR } from "../../constants/color";
import { Ionicons } from "@expo/vector-icons";
import TextField from "../../components/shared/TextField";
import Button from "../../components/shared/Button";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const { onLogin, isLoading } = useAuth();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const validate = () => {
    let valid = true;
    if (!email) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Enter a valid email");
      valid = false;
    } else {
      setEmailError("");
    }
    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    } else {
      setPasswordError("");
    }
    return valid;
  };

  const handleSigninPress = async () => {
    if (!validate()) return;
    const result = await onLogin(email, password);
    if (result && result.error) {
      setPasswordError(result.message || "Invalid credentials");
    } else {
      setEmail("");
      setPassword("");
      navigation.navigate("(drawer)");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.flex}
    >
      <StatusBar style="dark" backgroundColor="#ffffff" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={[
            styles.container,
            { paddingTop: insets.top + 20 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo / Illustration */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="storefront" size={40} color={COLOR.white} />
            </View>
            <Text style={styles.appName}>My Market</Text>
            <Text style={styles.tagline}>Buy & Sell with ease</Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome back</Text>
            <Text style={styles.cardSubtitle}>Sign in to your account</Text>

            <View style={styles.fields}>
              <TextField
                label="Email address"
                placeholder="you@example.com"
                keyboardType="email-address"
                autoComplete="email"
                value={email}
                onChangeText={setEmail}
                error={emailError}
                leftIcon={
                  <Ionicons name="mail-outline" size={18} color={COLOR.mist} />
                }
              />
              <TextField
                label="Password"
                placeholder="Your password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                error={passwordError}
                leftIcon={
                  <Ionicons
                    name="lock-closed-outline"
                    size={18}
                    color={COLOR.mist}
                  />
                }
              />
            </View>

            <Link href="forgot_password" asChild>
              <TouchableOpacity style={styles.forgotLink}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </Link>

            <Button
              title="Sign In"
              onPress={handleSigninPress}
              loading={isLoading}
              fullWidth
              size="lg"
              style={styles.signInBtn}
            />
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <Link href="/auth/signup" asChild>
              <TouchableOpacity>
                <Text style={styles.footerLink}>Sign Up</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 32,
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLOR.jade,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    elevation: 8,
    shadowColor: COLOR.jade,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  appName: {
    fontSize: 26,
    fontWeight: "800",
    color: COLOR.shark,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    color: COLOR.mist,
    marginTop: 4,
  },
  card: {
    width: "100%",
    backgroundColor: COLOR.white,
    borderRadius: 20,
    padding: 24,
    elevation: 4,
    shadowColor: COLOR.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLOR.shark,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: COLOR.mist,
    marginBottom: 24,
  },
  fields: {
    gap: 12,
  },
  forgotLink: {
    alignSelf: "flex-end",
    marginTop: 10,
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.jade,
  },
  signInBtn: {
    borderRadius: 14,
  },
  footer: {
    flexDirection: "row",
    marginTop: 28,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: COLOR.palesky,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "700",
    color: COLOR.jade,
  },
});
