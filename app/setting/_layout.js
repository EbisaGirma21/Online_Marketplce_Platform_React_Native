import React from "react";
import { Stack } from "expo-router";
import { COLOR } from "../../constants/color";

function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: { backgroundColor: COLOR.offWhite },
      }}
    >
      <Stack.Screen name="_setting" />
      <Stack.Screen name="personal_info" />
      <Stack.Screen name="change_email" />
      <Stack.Screen name="change_password" />
      <Stack.Screen name="delete_account" />
    </Stack>
  );
}

export default Layout;
