import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { COLOR } from "../../constants/color";
import { Ionicons } from "@expo/vector-icons";

export default function TextField({
  autoComplete,
  placeholder,
  value,
  onChangeText,
  label,
  secureTextEntry,
  keyboardType,
  multiline,
  numberOfLines,
  error,
  leftIcon,
  rightIcon,
  editable = true,
  style,
}) {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={[styles.wrapper, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          focused && styles.focused,
          error && styles.errorBorder,
          !editable && styles.disabled,
        ]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <TextInput
          autoComplete={autoComplete}
          style={[
            styles.input,
            leftIcon && styles.inputWithLeft,
            (rightIcon || isPassword) && styles.inputWithRight,
            multiline && {
              height: numberOfLines ? numberOfLines * 24 : 80,
              textAlignVertical: "top",
            },
          ]}
          placeholder={placeholder}
          placeholderTextColor={COLOR.mist}
          onChangeText={onChangeText}
          value={value}
          secureTextEntry={isPassword && !showPassword}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={editable}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {isPassword && (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={18}
              color={COLOR.mist}
            />
          </TouchableOpacity>
        )}
        {rightIcon && !isPassword && (
          <View style={styles.rightIcon}>{rightIcon}</View>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.iron,
    marginBottom: 6,
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: COLOR.border,
    borderRadius: 12,
    backgroundColor: COLOR.white,
    overflow: "hidden",
  },
  focused: {
    borderColor: COLOR.jade,
    backgroundColor: COLOR.mintCream,
  },
  errorBorder: {
    borderColor: COLOR.coral,
  },
  disabled: {
    backgroundColor: COLOR.blackhaze,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: COLOR.shark,
  },
  inputWithLeft: {
    paddingLeft: 6,
  },
  inputWithRight: {
    paddingRight: 6,
  },
  leftIcon: {
    paddingLeft: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  rightIcon: {
    paddingRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 12,
    color: COLOR.coral,
    marginTop: 4,
    marginLeft: 2,
  },
});
