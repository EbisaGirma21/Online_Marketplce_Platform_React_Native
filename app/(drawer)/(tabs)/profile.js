import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { COLOR } from "../../../constants/color";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_USERS } from "../../../constants/sampleData";

export default function Profile() {
  const { authState, onGetuser, user, id, onLogout } = useAuth();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!authState.authenticated) {
      navigation.navigate("(drawer)");
    }
  }, [authState.authenticated]);

  useEffect(() => {
    onGetuser();
  }, [id]);

  // Show the logged-in user, or fall back to first sample user
  const displayUser = user && user.firstName ? user : SAMPLE_USERS[0];

  const menuItems = [
    {
      id: "personal",
      icon: "person-outline",
      label: "Personal Information",
      onPress: () => navigation.navigate("setting"),
      color: COLOR.jade,
      bg: COLOR.aquasqueeze,
    },
    {
      id: "orders",
      icon: "bag-outline",
      label: "My Orders",
      onPress: () => {},
      color: COLOR.sky,
      bg: COLOR.skyLight,
    },
    {
      id: "wishlist",
      icon: "heart-outline",
      label: "Wishlist",
      onPress: () => navigation.navigate("wish_list"),
      color: COLOR.coral,
      bg: COLOR.coralLight,
    },
    {
      id: "messages",
      icon: "chatbubble-outline",
      label: "Messages",
      onPress: () => navigation.navigate("message"),
      color: COLOR.purple,
      bg: COLOR.purpleLight,
    },
    {
      id: "password",
      icon: "lock-closed-outline",
      label: "Change Password",
      onPress: () => navigation.navigate("setting"),
      color: COLOR.amber,
      bg: COLOR.amberLight,
    },
    {
      id: "logout",
      icon: "log-out-outline",
      label: "Sign Out",
      onPress: onLogout,
      color: COLOR.coral,
      bg: COLOR.coralLight,
      danger: true,
    },
  ];

  if (!displayUser || typeof displayUser !== "object") {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLOR.jade} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 32 }}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="light" backgroundColor="#00a76f" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 24 }]}>
        <View style={styles.avatarWrapper}>
          <Image
            style={styles.avatar}
            source={
              displayUser.image?.url
                ? { uri: displayUser.image.url }
                : require("../../../assets/myphoto.png")
            }
          />
          <TouchableOpacity
            style={styles.editAvatarBtn}
            onPress={() => navigation.navigate("setting")}
          >
            <Ionicons name="camera" size={14} color={COLOR.white} />
          </TouchableOpacity>
        </View>

        <Text style={styles.userName}>
          {displayUser.firstName} {displayUser.lastName}
        </Text>
        <Text style={styles.userEmail}>{displayUser.email}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Listings</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statLabel}>Sold</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>4.9</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>
      </View>

      {/* Info Card */}
      <View style={styles.infoCard}>
        {[
          {
            icon: "location-outline",
            label: "Address",
            value: displayUser.address,
          },
          {
            icon: "call-outline",
            label: "Phone",
            value: displayUser.phoneNumber,
          },
          { icon: "mail-outline", label: "Email", value: displayUser.email },
        ].map((item) => (
          <View key={item.label} style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name={item.icon} size={18} color={COLOR.jade} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value || "—"}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Menu */}
      <View style={styles.menuCard}>
        {menuItems.map((item, index) => (
          <React.Fragment key={item.id}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>
              <Text
                style={[styles.menuLabel, item.danger && styles.dangerText]}
              >
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={16} color={COLOR.mist} />
            </TouchableOpacity>
            {index < menuItems.length - 1 && (
              <View style={styles.menuDivider} />
            )}
          </React.Fragment>
        ))}
      </View>

      <Text style={styles.version}>My Market v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLOR.offWhite,
  },
  header: {
    backgroundColor: COLOR.jade,
    alignItems: "center",
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 16,
  },
  avatarWrapper: {
    position: "relative",
    marginBottom: 12,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: COLOR.white,
  },
  editAvatarBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLOR.jadeDark,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLOR.white,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: COLOR.white,
    letterSpacing: -0.3,
  },
  userEmail: {
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    marginTop: 2,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 20,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: COLOR.white,
  },
  statLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  infoCard: {
    marginHorizontal: 16,
    backgroundColor: COLOR.white,
    borderRadius: 16,
    padding: 4,
    marginBottom: 12,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLOR.aquasqueeze,
    alignItems: "center",
    justifyContent: "center",
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: COLOR.mist,
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    color: COLOR.iron,
    fontWeight: "500",
    marginTop: 1,
  },
  menuCard: {
    marginHorizontal: 16,
    backgroundColor: COLOR.white,
    borderRadius: 16,
    padding: 4,
    marginBottom: 16,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "500",
    color: COLOR.iron,
  },
  dangerText: {
    color: COLOR.coral,
  },
  menuDivider: {
    height: 1,
    backgroundColor: COLOR.border,
    marginHorizontal: 14,
  },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: COLOR.mist,
    marginTop: 8,
  },
});
