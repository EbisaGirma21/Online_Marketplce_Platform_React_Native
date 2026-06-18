/**
 * MessageContext — fully offline, sample-data driven.
 */
import { createContext, useState } from "react";
import {
  SAMPLE_CHAT_MESSAGES,
  SAMPLE_CHAT_THREADS,
} from "../constants/sampleData";

const MessageContext = createContext();

// Local mutable store so messages persist across the session
const _store = { ...SAMPLE_CHAT_MESSAGES };

const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchMessages = async (recipientId) => {
    await _delay(300);
    const thread = _store[recipientId] ?? [];
    // Return most recent first (inverted FlatList)
    setMessages([...thread].reverse());
  };

  const sendMessage = async (recipientId, messageType, message) => {
    setIsLoading(true);
    await _delay(300);

    const newMsg = {
      _id: `msg${Date.now()}`,
      senderId: { _id: "u1" }, // always "current user" in offline mode
      message,
      messageType,
      timeStamp: new Date().toISOString(),
    };

    if (!_store[recipientId]) _store[recipientId] = [];
    _store[recipientId].push(newMsg);

    // Refresh the displayed thread
    setMessages([..._store[recipientId]].reverse());
    setIsLoading(false);
    return { data: newMsg };
  };

  const updateStatus = async (recipientId) => {
    await _delay(200);
    // Mark thread as seen locally
    const thread = SAMPLE_CHAT_THREADS.find((t) => t._id === recipientId);
    if (thread) {
      thread.chatStatus = "seen";
      thread.unSeenMessage = 0;
    }
    return { data: { message: "Status updated" } };
  };

  const valueToShare = {
    messages,
    isLoading,
    sendMessage,
    updateStatus,
    fetchMessages,
  };

  return (
    <MessageContext.Provider value={valueToShare}>
      {children}
    </MessageContext.Provider>
  );
};

export { MessageProvider };
export default MessageContext;

const _delay = (ms) => new Promise((r) => setTimeout(r, ms));
