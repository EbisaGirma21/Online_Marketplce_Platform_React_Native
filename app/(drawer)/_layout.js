import * as React from "react";
import { Drawer } from "expo-router/drawer";
import { useAuth } from "../../context/AuthContext";
import { COLOR } from "../../constants/color";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_USERS } from "../../constants/sampleData";
import Navbar from "../../components/shared/Navbar";

function DrawerHeader({ title }) {
  return <Navbar title={title} />;
}

export default function Layout() {
  const { authState, role, user } = useAuth();
  const displayUser = user && user.firstName ? user : SAMPLE_USERS[0];

  const isAdmin = authState.authenticated && role === "admin";

  return (
    <Drawer
      screenOptions={{
        swipeEnabled: isAdmin,
        drawerStyle: styles.drawer,
        drawerActiveTintColor: COLOR.jade,
        drawerInactiveTintColor: COLOR.palesky,
        drawerActiveBackgroundColor: COLOR.aquasqueeze,
        drawerLabelStyle: styles.drawerLabel,
        drawerItemStyle: styles.drawerItem,
        headerShown: false,
        drawerType: "front",
      }}
      drawerContent={(props) => (
        <CustomDrawerContent {...props} user={displayUser} />
      )}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          drawerLabel: "Home",
          drawerIcon: ({ color }) => (
            <Ionicons name="home-outline" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="user"
        options={{
          header: () => <DrawerHeader title="Users" />,
          drawerLabel: "Manage Users",
          drawerIcon: ({ color }) => (
            <Ionicons name="people-outline" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="product_catagory"
        options={{
          header: () => <DrawerHeader title="Categories" />,
          drawerLabel: "Product Categories",
          drawerIcon: ({ color }) => (
            <Ionicons name="grid-outline" size={20} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="product"
        options={{
          header: () => <DrawerHeader title="Products" />,
          drawerLabel: "All Products",
          drawerIcon: ({ color }) => (
            <Ionicons name="cube-outline" size={20} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}

function CustomDrawerContent({ state, navigation, descriptors, user }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.drawerContent, { paddingTop: insets.top }]}>
      {/* User info */}
      <View style={styles.userSection}>
        <Image
          style={styles.drawerAvatar}
          source={
            user.image?.url
              ? { uri: user.image.url }
              : require("../../assets/myphoto.png")
          }
        />
        <View>
          <Text style={styles.drawerUserName}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.drawerUserEmail}>{user.email}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Menu items */}
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.drawerLabel || route.name;
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.drawerItem, isFocused && styles.drawerItemActive]}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.7}
          >
            {options.drawerIcon?.({
              color: isFocused ? COLOR.jade : COLOR.palesky,
              size: 20,
            })}
            <Text
              style={[
                styles.drawerLabel,
                isFocused && styles.drawerLabelActive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  drawer: {
    width: 280,
    backgroundColor: COLOR.white,
  },
  drawerContent: {
    flex: 1,
    paddingHorizontal: 12,
  },
  userSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    backgroundColor: COLOR.aquasqueeze,
    borderRadius: 16,
    marginVertical: 12,
  },
  drawerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: COLOR.jade,
  },
  drawerUserName: {
    fontSize: 15,
    fontWeight: "700",
    color: COLOR.shark,
  },
  drawerUserEmail: {
    fontSize: 12,
    color: COLOR.mist,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLOR.border,
    marginHorizontal: 4,
    marginBottom: 8,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 4,
  },
  drawerItemActive: {
    backgroundColor: COLOR.aquasqueeze,
  },
  drawerLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: COLOR.palesky,
  },
  drawerLabelActive: {
    color: COLOR.jade,
    fontWeight: "600",
  },
});
