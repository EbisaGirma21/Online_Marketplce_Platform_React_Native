import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import React, { useContext } from "react";
import { useNavigation } from "@react-navigation/native";
import { COLOR } from "../../constants/color";
import MessageContext from "../../context/MessageContext";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_CHAT_THREADS } from "../../constants/sampleData";
import { useAuth } from "../../context/AuthContext";

export default function Notify() {
  const { id } = useAuth();
  const { updateStatus } = useContext(MessageContext);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleUserPress = async (recipientId) => {
    await updateStatus(recipientId);
    navigation.navigate("chat/my_chat", { id: recipientId });
  };

  function formatTimestamp(ts) {
    const date = new Date(ts);
    const now = new Date();
    const diffMins = Math.floor((now - date) / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  const renderItem = ({ item }) => {
    const isUnread =
      item.chatStatus === "unseen" && item.recentMessage?.senderId !== id;
    return (
      <TouchableOpacity
        onPress={() => handleUserPress(item._id)}
        style={[styles.item, isUnread && styles.itemUnread]}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.iconBox,
            isUnread ? styles.iconBoxUnread : styles.iconBoxRead,
          ]}
        >
          <Ionicons
            name={isUnread ? "chatbubble" : "chatbubble-outline"}
            size={20}
            color={isUnread ? COLOR.white : COLOR.mist}
          />
        </View>
        <View style={styles.content}>
          <Text style={[styles.title, isUnread && styles.titleUnread]}>
            <Text style={{ fontWeight: "700" }}>
              {item.firstName} {item.lastName}
            </Text>
            {" sent you a message"}
          </Text>
          <Text style={styles.preview} numberOfLines={1}>
            {item.recentMessage?.message || "New message"}
          </Text>
          <Text style={styles.time}>
            {formatTimestamp(item.lastStatusChange)}
          </Text>
        </View>
        {isUnread && <View style={styles.dot} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar style="dark" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color={COLOR.shark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 36 }} />
      </View>
      <FlatList
        data={SAMPLE_CHAT_THREADS}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="notifications-off-outline"
              size={56}
              color={COLOR.mist}
            />
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptySub}>
              You'll see activity from buyers and sellers here
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLOR.offWhite },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLOR.white,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLOR.blackhaze,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLOR.shark },
  list: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 32 },
  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 14,
    paddingHorizontal: 4,
    gap: 12,
    borderRadius: 12,
  },
  itemUnread: {
    backgroundColor: COLOR.mintCream,
    paddingHorizontal: 8,
    marginHorizontal: -8,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBoxUnread: { backgroundColor: COLOR.jade },
  iconBoxRead: { backgroundColor: COLOR.blackhaze },
  content: { flex: 1, gap: 3 },
  title: { fontSize: 14, color: COLOR.iron, lineHeight: 20 },
  titleUnread: { color: COLOR.shark },
  preview: { fontSize: 13, color: COLOR.mist },
  time: { fontSize: 11, color: COLOR.mist, marginTop: 2 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLOR.jade,
    marginTop: 6,
  },
  separator: { height: 1, backgroundColor: COLOR.border },
  empty: { alignItems: "center", paddingVertical: 60, gap: 8 },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLOR.iron,
    marginTop: 8,
  },
  emptySub: {
    fontSize: 14,
    color: COLOR.mist,
    textAlign: "center",
    paddingHorizontal: 32,
  },
});
