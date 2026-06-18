import { Stack } from "expo-router";
import { COLOR } from "../../constants/color";

export default function ChatLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitle: "Back",
        headerTintColor: COLOR.shark,
        headerStyle: { backgroundColor: COLOR.white },
        headerShadowVisible: true,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="my_chat" options={{ headerTitle: "" }} />
    </Stack>
  );
}
