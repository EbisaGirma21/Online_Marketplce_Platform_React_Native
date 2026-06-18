/**
 * Chat screen — fully offline, no socket.io connection.
 */
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  Text,
  Pressable,
  Image,
  FlatList,
  TouchableOpacity,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import MessageContext from "../../context/MessageContext";
import { useAuth } from "../../context/AuthContext";
import { COLOR } from "../../constants/color";
import { useRoute, useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SAMPLE_USERS } from "../../constants/sampleData";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ChatMessages = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { id: recipientId } = route.params;

  const { id } = useAuth();
  const { messages, fetchMessages, sendMessage, isLoading } =
    useContext(MessageContext);
  const [message, setMessage] = useState("");

  // Find recipient info from sample users
  const recipient = SAMPLE_USERS.find((u) => u._id === recipientId) ?? {
    firstName: "User",
    lastName: "",
    image: { url: null },
  };

  useEffect(() => {
    fetchMessages(recipientId);
  }, [recipientId]);

  const handleSend = async () => {
    const text = message.trim();
    if (!text) return;
    setMessage("");
    await sendMessage(recipientId, "text", text);
  };

  function formatTime(timestamp) {
    const date = new Date(timestamp);
    const h = date.getHours();
    const m = date.getMinutes();
    const hh = h % 12 === 0 ? 12 : h % 12;
    const mm = m < 10 ? `0${m}` : m;
    return `${hh}:${mm} ${h < 12 ? "AM" : "PM"}`;
  }

  const renderItem = ({ item }) => {
    const isMine = item.senderId?._id === id || item.senderId === id;
    return (
      <View
        style={[
          styles.bubble,
          isMine ? styles.bubbleMine : styles.bubbleTheirs,
        ]}
      >
        <Text style={[styles.bubbleText, isMine && styles.bubbleTextMine]}>
          {item.message}
        </Text>
        <Text style={[styles.bubbleTime, isMine && styles.bubbleTimeMine]}>
          {formatTime(item.timeStamp)}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <StatusBar style="dark" />

      {/* Header via Stack.Screen */}
      <Stack.Screen
        options={{
          headerTitle: () => (
            <View style={styles.headerTitle}>
              <Image
                style={styles.headerAvatar}
                source={
                  recipient.image?.url
                    ? { uri: recipient.image.url }
                    : require("../../assets/myphoto.png")
                }
              />
              <View>
                <Text style={styles.headerName}>
                  {recipient.firstName} {recipient.lastName}
                </Text>
                <Text style={styles.headerStatus}>Online</Text>
              </View>
            </View>
          ),
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ paddingLeft: 8 }}
            >
              <Ionicons name="arrow-back" size={22} color={COLOR.shark} />
            </TouchableOpacity>
          ),
          headerStyle: { backgroundColor: COLOR.white },
          headerShadowVisible: true,
        }}
      />

      {/* Message list (inverted = newest at bottom) */}
      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        inverted
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messageList}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="chatbubbles-outline" size={44} color={COLOR.mist} />
            <Text style={styles.emptyText}>No messages yet. Say hi!</Text>
          </View>
        }
      />

      {/* Input bar */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + 8 }]}>
        <TextInput
          placeholder="Type a message..."
          placeholderTextColor={COLOR.mist}
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          multiline
          returnKeyType="send"
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !message.trim() && styles.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!message.trim() || isLoading}
        >
          <Ionicons name="send" size={18} color={COLOR.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatMessages;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  headerTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLOR.blackhaze,
  },
  headerName: {
    fontSize: 15,
    fontWeight: "700",
    color: COLOR.shark,
  },
  headerStatus: {
    fontSize: 11,
    color: COLOR.jade,
    fontWeight: "500",
  },
  messageList: {
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  bubble: {
    maxWidth: "78%",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 6,
  },
  bubbleMine: {
    alignSelf: "flex-end",
    backgroundColor: COLOR.jade,
    borderBottomRightRadius: 4,
  },
  bubbleTheirs: {
    alignSelf: "flex-start",
    backgroundColor: COLOR.white,
    borderBottomLeftRadius: 4,
    elevation: 1,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 3,
  },
  bubbleText: {
    fontSize: 15,
    color: COLOR.shark,
    lineHeight: 20,
  },
  bubbleTextMine: {
    color: COLOR.white,
  },
  bubbleTime: {
    fontSize: 10,
    color: COLOR.mist,
    alignSelf: "flex-end",
    marginTop: 4,
  },
  bubbleTimeMine: {
    color: "rgba(255,255,255,0.65)",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
    gap: 10,
    transform: [{ scaleY: -1 }], // compensate for inverted FlatList
  },
  emptyText: {
    fontSize: 14,
    color: COLOR.mist,
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingTop: 10,
    backgroundColor: COLOR.white,
    borderTopWidth: 1,
    borderTopColor: COLOR.border,
    gap: 10,
  },
  input: {
    flex: 1,
    minHeight: 42,
    maxHeight: 120,
    backgroundColor: COLOR.blackhaze,
    borderRadius: 21,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: COLOR.shark,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLOR.jade,
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnDisabled: {
    backgroundColor: COLOR.mist,
  },
});
