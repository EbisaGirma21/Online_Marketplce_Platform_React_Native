import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import { Link } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { COLOR } from "../../constants/color";
import { Ionicons } from "@expo/vector-icons";
import TextField from "../../components/shared/TextField";
import Button from "../../components/shared/Button";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const { onRegister, isLoading } = useAuth();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const validate = () => {
    const newErrors = {};
    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!address.trim()) newErrors.address = "Address is required";
    if (!phoneNumber.trim()) newErrors.phoneNumber = "Phone number is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email))
      newErrors.email = "Enter a valid email";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Minimum 6 characters";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords don't match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignupPress = async () => {
    if (!validate()) return;
    const result = await onRegister(
      firstName,
      lastName,
      address,
      phoneNumber,
      email,
      password,
    );
    if (result && result.error) {
      setErrors({ general: result.message || "Registration failed" });
    } else {
      navigation.navigate("signin");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.flex}
    >
      <StatusBar style="dark" backgroundColor="#ffffff" />
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="person-add" size={36} color={COLOR.white} />
          </View>
          <Text style={styles.appName}>Create Account</Text>
          <Text style={styles.tagline}>
            Join thousands of buyers and sellers
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          {errors.general && (
            <View style={styles.errorBanner}>
              <Ionicons
                name="alert-circle-outline"
                size={16}
                color={COLOR.coral}
              />
              <Text style={styles.errorBannerText}>{errors.general}</Text>
            </View>
          )}

          <View style={styles.row}>
            <View style={styles.halfField}>
              <TextField
                label="First Name"
                placeholder="Abebe"
                value={firstName}
                onChangeText={setFirstName}
                error={errors.firstName}
              />
            </View>
            <View style={styles.halfField}>
              <TextField
                label="Last Name"
                placeholder="Kebede"
                value={lastName}
                onChangeText={setLastName}
                error={errors.lastName}
              />
            </View>
          </View>

          <TextField
            label="Address"
            placeholder="Addis Ababa, Bole"
            value={address}
            onChangeText={setAddress}
            error={errors.address}
            leftIcon={
              <Ionicons name="location-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="Phone Number"
            placeholder="+251911234567"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            error={errors.phoneNumber}
            leftIcon={
              <Ionicons name="call-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="Email Address"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoComplete="email"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            leftIcon={
              <Ionicons name="mail-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="Password"
            placeholder="Min. 6 characters"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            leftIcon={
              <Ionicons
                name="lock-closed-outline"
                size={18}
                color={COLOR.mist}
              />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="Confirm Password"
            placeholder="Re-enter password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            error={errors.confirmPassword}
            leftIcon={
              <Ionicons
                name="shield-checkmark-outline"
                size={18}
                color={COLOR.mist}
              />
            }
          />

          <View style={{ height: 24 }} />

          <Button
            title="Create Account"
            onPress={handleSignupPress}
            loading={isLoading}
            fullWidth
            size="lg"
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <Link href="/auth/signin" asChild>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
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
    marginBottom: 24,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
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
    fontSize: 24,
    fontWeight: "800",
    color: COLOR.shark,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 13,
    color: COLOR.mist,
    marginTop: 4,
    textAlign: "center",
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
  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  halfField: {
    flex: 1,
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLOR.coralLight,
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  errorBannerText: {
    fontSize: 13,
    color: COLOR.coral,
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    marginTop: 24,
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
