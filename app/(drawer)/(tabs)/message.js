import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import { useNavigation } from "@react-navigation/native";
import { COLOR } from "../../../constants/color";
import MessageContext from "../../../context/MessageContext";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_CHAT_THREADS } from "../../../constants/sampleData";

export default function Message() {
  const { authState, id } = useAuth();
  const { updateStatus } = useContext(MessageContext);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!authState.authenticated) navigation.navigate("(drawer)");
  }, [authState.authenticated]);

  const handleUserPress = async (recipientId, lastSender, chatStatus) => {
    if (chatStatus !== "seen" && lastSender !== id) {
      await updateStatus(recipientId);
    }
    navigation.navigate("chat/my_chat", { id: recipientId });
  };

  function formatTimestamp(ts) {
    const date = new Date(ts);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const isThisWeek = now - date < 7 * 86400000;
    if (isToday) {
      const h = date.getHours(),
        m = date.getMinutes();
      return `${h}:${m < 10 ? "0" : ""}${m}`;
    }
    if (isThisWeek)
      return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getDay()];
    return `${date.getDate()}/${date.getMonth() + 1}`;
  }

  const threads = SAMPLE_CHAT_THREADS.filter((t) =>
    search
      ? `${t.firstName} ${t.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase())
      : true,
  );

  const renderItem = ({ item }) => {
    const isUnread =
      item.chatStatus === "unseen" && item.recentMessage?.senderId !== id;
    return (
      <TouchableOpacity
        onPress={() =>
          handleUserPress(
            item._id,
            item.recentMessage?.senderId,
            item.chatStatus,
          )
        }
        style={styles.chatRow}
        activeOpacity={0.7}
      >
        <View style={styles.avatarWrapper}>
          <Image
            style={styles.avatar}
            source={
              item.image?.url
                ? { uri: item.image.url }
                : require("../../../assets/myphoto.png")
            }
          />
          <View style={styles.onlineDot} />
        </View>
        <View style={styles.chatContent}>
          <View style={styles.chatTop}>
            <Text style={[styles.chatName, isUnread && styles.chatNameBold]}>
              {item.firstName} {item.lastName}
            </Text>
            <Text style={[styles.chatTime, isUnread && styles.chatTimeUnread]}>
              {formatTimestamp(item.lastStatusChange)}
            </Text>
          </View>
          <View style={styles.chatBottom}>
            <Text
              style={[styles.lastMessage, isUnread && styles.lastMessageUnread]}
              numberOfLines={1}
            >
              {item.recentMessage?.message || "No messages yet"}
            </Text>
            {item.unSeenMessage > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>
                  {item.unSeenMessage > 9 ? "9+" : item.unSeenMessage}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>
            {SAMPLE_CHAT_THREADS.filter((t) => t.unSeenMessage > 0).length}
          </Text>
        </View>
      </View>
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={16} color={COLOR.mist} />
        <TextInput
          placeholder="Search conversations..."
          placeholderTextColor={COLOR.mist}
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <FlatList
        data={threads}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="chatbubbles-outline" size={56} color={COLOR.mist} />
            <Text style={styles.emptyTitle}>No conversations found</Text>
            <Text style={styles.emptySubtitle}>
              Start a conversation by messaging a seller
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLOR.white },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.border,
  },
  headerTitle: { fontSize: 22, fontWeight: "700", color: COLOR.shark },
  headerBadge: {
    backgroundColor: COLOR.jade,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  headerBadgeText: { color: COLOR.white, fontSize: 12, fontWeight: "700" },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLOR.blackhaze,
    margin: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLOR.shark },
  list: { paddingHorizontal: 12, paddingBottom: 20 },
  chatRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 4,
    gap: 12,
  },
  avatarWrapper: { position: "relative" },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLOR.blackhaze,
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLOR.jade,
    borderWidth: 2,
    borderColor: COLOR.white,
  },
  chatContent: { flex: 1 },
  chatTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  chatName: { fontSize: 15, fontWeight: "500", color: COLOR.iron },
  chatNameBold: { fontWeight: "700", color: COLOR.shark },
  chatTime: { fontSize: 12, color: COLOR.mist },
  chatTimeUnread: { color: COLOR.jade, fontWeight: "600" },
  chatBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  lastMessage: { fontSize: 13, color: COLOR.mist, flex: 1 },
  lastMessageUnread: { color: COLOR.iron, fontWeight: "500" },
  unreadBadge: {
    backgroundColor: COLOR.jade,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
    marginLeft: 8,
  },
  unreadText: { color: COLOR.white, fontSize: 11, fontWeight: "700" },
  separator: { height: 1, backgroundColor: COLOR.border, marginLeft: 68 },
  emptyState: { alignItems: "center", paddingVertical: 60, gap: 8 },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLOR.iron,
    marginTop: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLOR.mist,
    textAlign: "center",
    paddingHorizontal: 32,
  },
});
