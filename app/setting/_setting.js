import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { COLOR } from "../../constants/color";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_USERS } from "../../constants/sampleData";

const Setting = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigation = useNavigation();
  const { onLogout, user } = useAuth();
  const insets = useSafeAreaInsets();

  const displayUser = user && user.firstName ? user : SAMPLE_USERS[0];

  const sections = [
    {
      title: "Account",
      items: [
        {
          id: "personal_info",
          icon: "person-outline",
          label: "Personal Info",
          subtitle: "Name, photo, address",
          color: COLOR.jade,
          bg: COLOR.aquasqueeze,
        },
        {
          id: "change_email",
          icon: "mail-outline",
          label: "Change Email",
          subtitle: displayUser.email,
          color: COLOR.sky,
          bg: COLOR.skyLight,
        },
        {
          id: "change_password",
          icon: "lock-closed-outline",
          label: "Change Password",
          subtitle: "Update your password",
          color: COLOR.purple,
          bg: COLOR.purpleLight,
        },
      ],
    },
    {
      title: "Danger Zone",
      items: [
        {
          id: "delete_account",
          icon: "person-remove-outline",
          label: "Delete Account",
          subtitle: "Permanently delete your account",
          color: COLOR.coral,
          bg: COLOR.coralLight,
          danger: true,
        },
      ],
    },
  ];

  const handleLogout = (confirmed) => {
    setShowLogoutModal(false);
    if (confirmed) onLogout();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" backgroundColor="#00a76f" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color={COLOR.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View style={styles.userCard}>
          <Image
            style={styles.avatar}
            source={
              displayUser.image?.url
                ? { uri: displayUser.image.url }
                : require("../../assets/myphoto.png")
            }
          />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {displayUser.firstName} {displayUser.lastName}
            </Text>
            <Text style={styles.userEmail}>{displayUser.email}</Text>
          </View>
          <TouchableOpacity
            style={styles.editUserBtn}
            onPress={() => navigation.navigate("personal_info")}
          >
            <Ionicons name="pencil" size={16} color={COLOR.jade} />
          </TouchableOpacity>
        </View>

        {/* Menu Sections */}
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionLabel}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, index) => (
                <React.Fragment key={item.id}>
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => navigation.navigate(item.id)}
                    activeOpacity={0.7}
                  >
                    <View
                      style={[styles.menuIcon, { backgroundColor: item.bg }]}
                    >
                      <Ionicons name={item.icon} size={18} color={item.color} />
                    </View>
                    <View style={styles.menuContent}>
                      <Text
                        style={[
                          styles.menuLabel,
                          item.danger && styles.dangerLabel,
                        ]}
                      >
                        {item.label}
                      </Text>
                      <Text style={styles.menuSubtitle} numberOfLines={1}>
                        {item.subtitle}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color={COLOR.mist}
                    />
                  </TouchableOpacity>
                  {index < section.items.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        {/* Logout */}
        <View style={styles.section}>
          <View style={styles.sectionCard}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={() => setShowLogoutModal(true)}
              activeOpacity={0.7}
            >
              <View
                style={[styles.menuIcon, { backgroundColor: COLOR.coralLight }]}
              >
                <Ionicons
                  name="log-out-outline"
                  size={18}
                  color={COLOR.coral}
                />
              </View>
              <View style={styles.menuContent}>
                <Text style={[styles.menuLabel, styles.dangerLabel]}>
                  Sign Out
                </Text>
                <Text style={styles.menuSubtitle}>Log out of your account</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={COLOR.mist} />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.version}>My Market v1.0.0</Text>
      </ScrollView>

      {/* Logout Modal */}
      <Modal visible={showLogoutModal} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIcon}>
              <Ionicons name="log-out-outline" size={28} color={COLOR.coral} />
            </View>
            <Text style={styles.modalTitle}>Sign Out</Text>
            <Text style={styles.modalMessage}>
              Are you sure you want to sign out of your account?
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => handleLogout(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={() => handleLogout(true)}
              >
                <Text style={styles.confirmText}>Sign Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLOR.jade,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLOR.white,
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLOR.white,
    margin: 16,
    borderRadius: 16,
    padding: 16,
    gap: 14,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: COLOR.swansdown,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLOR.shark,
  },
  userEmail: {
    fontSize: 13,
    color: COLOR.mist,
    marginTop: 2,
  },
  editUserBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLOR.aquasqueeze,
    alignItems: "center",
    justifyContent: "center",
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLOR.mist,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    backgroundColor: COLOR.white,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 1,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  menuIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLOR.iron,
  },
  dangerLabel: {
    color: COLOR.coral,
  },
  menuSubtitle: {
    fontSize: 12,
    color: COLOR.mist,
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLOR.border,
    marginLeft: 64,
  },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: COLOR.mist,
    paddingVertical: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  modalCard: {
    backgroundColor: COLOR.white,
    borderRadius: 20,
    padding: 24,
    width: "100%",
    alignItems: "center",
    elevation: 20,
    shadowColor: COLOR.shadowDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
  modalIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLOR.coralLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLOR.shark,
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 14,
    color: COLOR.mist,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLOR.border,
    alignItems: "center",
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLOR.iron,
  },
  confirmBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: COLOR.coral,
    alignItems: "center",
  },
  confirmText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLOR.white,
  },
});

export default Setting;
