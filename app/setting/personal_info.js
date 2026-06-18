import {
  View,
  Text,
  KeyboardAvoidingView,
  StyleSheet,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  ScrollView,
  TouchableOpacity,
  Platform,
  ToastAndroid,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { COLOR } from "../../constants/color";
import { StatusBar } from "expo-status-bar";
import TextField from "../../components/shared/TextField";
import Button from "../../components/shared/Button";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PersonalInfo = () => {
  const [image, setImage] = useState(null);
  const { onGetuser, user, updateProfile, updateInformation } = useAuth();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    onGetuser();
  }, []);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setAddress(user.address || "");
      setPhoneNumber(user.phoneNumber || "");
    }
  }, [user]);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!result.canceled) setImage(result.assets[0].uri);
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  const handleSave = async () => {
    let result;
    if (image) {
      const formData = new FormData();
      const filename = image.split("/").pop();
      formData.append("image", {
        uri: image,
        name: filename,
        type: "image/jpeg",
      });
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("address", address);
      formData.append("phoneNumber", phoneNumber);
      result = await updateProfile(formData);
    } else {
      result = await updateInformation(
        firstName,
        lastName,
        address,
        phoneNumber,
      );
    }

    if (result && result.error) {
      alert(result.message);
    } else {
      if (Platform.OS === "android") {
        ToastAndroid.show("Profile updated!", ToastAndroid.SHORT);
      }
      navigation.goBack();
    }
  };

  const avatarSource = image
    ? { uri: image }
    : user?.image?.url
      ? { uri: user.image.url }
      : require("../../assets/myphoto.png");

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
            { paddingTop: insets.top + 16 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.pageHeader}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={20} color={COLOR.shark} />
            </TouchableOpacity>
            <Text style={styles.pageTitle}>Personal Information</Text>
            <View style={{ width: 36 }} />
          </View>

          {/* Avatar */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrapper}>
              <Image style={styles.avatar} source={avatarSource} />
              <TouchableOpacity
                style={styles.editAvatarBtn}
                onPress={pickImage}
              >
                <Ionicons name="camera" size={16} color={COLOR.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.avatarName}>
              {user?.firstName} {user?.lastName}
            </Text>
            <TouchableOpacity onPress={pickImage}>
              <Text style={styles.changePhotoLink}>Change photo</Text>
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>Basic Information</Text>

            <View style={styles.rowFields}>
              <View style={styles.halfField}>
                <TextField
                  label="First Name"
                  placeholder="First name"
                  value={firstName}
                  onChangeText={setFirstName}
                />
              </View>
              <View style={styles.halfField}>
                <TextField
                  label="Last Name"
                  placeholder="Last name"
                  value={lastName}
                  onChangeText={setLastName}
                />
              </View>
            </View>

            <View style={{ height: 12 }} />
            <TextField
              label="Address"
              placeholder="Your address"
              value={address}
              onChangeText={setAddress}
              leftIcon={
                <Ionicons
                  name="location-outline"
                  size={18}
                  color={COLOR.mist}
                />
              }
            />
            <View style={{ height: 12 }} />
            <TextField
              label="Phone Number"
              placeholder="+251..."
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              leftIcon={
                <Ionicons name="call-outline" size={18} color={COLOR.mist} />
              }
            />

            <View style={{ height: 24 }} />
            <Button
              title="Save Changes"
              onPress={handleSave}
              fullWidth
              size="lg"
            />
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default PersonalInfo;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  container: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  pageHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLOR.white,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLOR.shark,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 10,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: COLOR.swansdown,
  },
  editAvatarBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLOR.jade,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLOR.white,
  },
  avatarName: {
    fontSize: 18,
    fontWeight: "700",
    color: COLOR.shark,
  },
  changePhotoLink: {
    fontSize: 14,
    color: COLOR.jade,
    fontWeight: "600",
    marginTop: 4,
  },
  formCard: {
    backgroundColor: COLOR.white,
    borderRadius: 20,
    padding: 20,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLOR.jade,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 16,
  },
  rowFields: {
    flexDirection: "row",
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
});
