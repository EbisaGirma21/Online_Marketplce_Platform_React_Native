import React from "react";
import { Stack } from "expo-router";
import { AuthProvider } from "../context/AuthContext";
import { ProductCatagoryProvider } from "../context/ProductCatagoryContext";
import { ProductProvider } from "../context/ProductContext";
import { MessageProvider } from "../context/MessageContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

const App = () => {
  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        {/* Global default: green background, white icons */}
        <StatusBar
          style="light"
          backgroundColor="#00a76f"
          translucent={false}
        />
        <AuthProvider>
          <ProductCatagoryProvider>
            <ProductProvider>
              <MessageProvider>
                <Layout />
              </MessageProvider>
            </ProductProvider>
          </ProductCatagoryProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

function Layout() {
  return (
    <Stack
      screenOptions={{
        animation: "slide_from_right",
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
      <Stack.Screen name="auth" options={{ headerShown: false }} />
      <Stack.Screen name="setting" options={{ headerShown: false }} />
      <Stack.Screen name="forgot_password" options={{ headerShown: false }} />
      <Stack.Screen name="notification" options={{ headerShown: false }} />
      {/* chat/my_chat is rendered inside its own Stack via app/chat/_layout.js */}
      <Stack.Screen name="chat" options={{ headerShown: false }} />
    </Stack>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });

export default App;
