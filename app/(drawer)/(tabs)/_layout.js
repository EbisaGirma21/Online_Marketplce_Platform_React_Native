import React from "react";
import { Tabs } from "expo-router";
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../context/AuthContext";
import { COLOR } from "../../../constants/color";
import { View, StyleSheet, Platform } from "react-native";

export default function AppTabs() {
  const { authState } = useAuth();
  const navigation = useNavigation();

  const guard = (e, route) => {
    if (!authState.authenticated) {
      e.preventDefault();
      navigation.navigate("auth");
    }
  };

  const tabScreenOptions = {
    tabBarStyle: styles.tabBar,
    tabBarActiveTintColor: COLOR.jade,
    tabBarInactiveTintColor: COLOR.mist,
    tabBarLabelStyle: styles.tabLabel,
    tabBarHideOnKeyboard: true,
    headerShown: false,
  };

  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? "home" : "home-outline"}
              color={color}
              focused={focused}
            />
          ),
          tabBarLabel: "Home",
        }}
      />

      <Tabs.Screen
        name="wish_list"
        listeners={{ tabPress: (e) => guard(e) }}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? "heart" : "heart-outline"}
              color={color}
              focused={focused}
            />
          ),
          tabBarLabel: "Wishlist",
        }}
      />

      <Tabs.Screen
        name="sell"
        listeners={{ tabPress: (e) => guard(e) }}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.sellIconWrapper}>
              <Ionicons name="add" size={26} color={COLOR.white} />
            </View>
          ),
          tabBarLabel: "Sell",
          tabBarLabelStyle: [styles.tabLabel, { color: COLOR.jade }],
        }}
      />

      <Tabs.Screen
        name="message"
        listeners={{ tabPress: (e) => guard(e) }}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? "chatbubble" : "chatbubble-outline"}
              color={color}
              focused={focused}
            />
          ),
          tabBarLabel: "Messages",
        }}
      />

      <Tabs.Screen
        name="profile"
        listeners={{ tabPress: (e) => guard(e) }}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              name={focused ? "person" : "person-outline"}
              color={color}
              focused={focused}
            />
          ),
          tabBarLabel: "Profile",
        }}
      />
    </Tabs>
  );
}

function TabIcon({ name, color, focused }) {
  return (
    <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
      <Ionicons name={name} size={22} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLOR.white,
    borderTopWidth: 1,
    borderTopColor: COLOR.border,
    height: Platform.OS === "ios" ? 85 : 62,
    paddingBottom: Platform.OS === "ios" ? 24 : 8,
    paddingTop: 6,
    elevation: 16,
    shadowColor: COLOR.shadowDark,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  iconWrapper: {
    width: 36,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapperActive: {
    backgroundColor: COLOR.aquasqueeze,
  },
  sellIconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLOR.jade,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -14,
    elevation: 6,
    shadowColor: COLOR.jade,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
});
