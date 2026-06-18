import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from "react-native";
import React, { useEffect } from "react";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../context/AuthContext";
import { COLOR } from "../../constants/color";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Navbar({ title = "My Market" }) {
  const navigation = useNavigation();
  const { authState, onLogout, getMyCustomer, myCustomer, id, role } =
    useAuth();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    getMyCustomer();
  }, [id]);

  const notificationCount = myCustomer?.customers?.length ?? 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <View style={styles.left}>
        {authState.authenticated && role === "admin" && (
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.toggleDrawer()}
          >
            <Ionicons name="menu-outline" size={24} color={COLOR.shark} />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.right}>
        {!authState.authenticated ? (
          <Link href="/auth" asChild>
            <TouchableOpacity style={styles.signInButton}>
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>
          </Link>
        ) : (
          <>
            <Link href="/notification" asChild>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color={COLOR.shark}
                />
                {notificationCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      {notificationCount > 9 ? "9+" : notificationCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </Link>
            <TouchableOpacity style={styles.iconButton} onPress={onLogout}>
              <Ionicons name="log-out-outline" size={22} color={COLOR.coral} />
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.white,
    paddingBottom: 10,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLOR.border,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: COLOR.jade,
    letterSpacing: -0.3,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLOR.blackhaze,
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 2,
    backgroundColor: COLOR.coral,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: COLOR.white,
    fontSize: 9,
    fontWeight: "700",
  },
  signInButton: {
    backgroundColor: COLOR.jade,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
  },
  signInText: {
    color: COLOR.white,
    fontSize: 13,
    fontWeight: "600",
  },
});
