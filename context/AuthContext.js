/**
 * AuthContext — fully offline, sample-data driven.
 * No backend calls. Auth state persisted to localStorage (web) / SecureStore (native).
 */
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { storage } from "../utils/storage";
import { SAMPLE_USERS } from "../constants/sampleData";

const TOKEN_KEY = "my-jwt";
const CURRENT_USER = "user";
const USER_ROLE = "role";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [customer, setCustomer] = useState(null);
  const [myCustomer, setMyCustomer] = useState({ customers: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [id, setId] = useState(null);
  const [role, setRole] = useState("seller");
  const [authState, setAuthState] = useState({
    token: null,
    authenticated: false,
  });
  const socket = useRef(null); // kept as a ref stub — no real socket needed
  const navigation = useNavigation();

  // ── Restore session on mount ────────────────────────────────────────────────
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = await storage.getItem(TOKEN_KEY);
        const _id = await storage.getItem(CURRENT_USER);
        const _role = await storage.getItem(USER_ROLE);
        if (token && _id) {
          const found = SAMPLE_USERS.find((u) => u._id === _id);
          if (found) {
            setId(_id);
            setRole(_role || "seller");
            setUser(found);
            setAuthState({ token, authenticated: true });
          }
        }
      } catch (e) {
        console.log("Session restore error:", e);
      }
    };
    restoreSession();
  }, []);

  // ── Register ────────────────────────────────────────────────────────────────
  const register = async (
    firstName,
    lastName,
    address,
    phoneNumber,
    email,
    password,
  ) => {
    setIsLoading(true);
    await _delay(600);

    const exists = SAMPLE_USERS.find((u) => u.email === email);
    if (exists) {
      setIsLoading(false);
      return { error: true, message: "Email is already registered." };
    }

    const newUser = {
      _id: `u${Date.now()}`,
      firstName,
      lastName,
      email,
      password,
      phoneNumber,
      address,
      role: "seller",
      image: { url: null },
    };

    // Push into the in-memory array so login works right away
    SAMPLE_USERS.push(newUser);
    setIsLoading(false);
    return { data: { message: "Registered successfully" } };
  };

  // ── Login ───────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    setIsLoading(true);
    await _delay(800);

    const found = SAMPLE_USERS.find(
      (u) => u.email === email && u.password === password,
    );

    if (!found) {
      setIsLoading(false);
      return { error: true, message: "Invalid email or password." };
    }

    const token = `mock-token-${found._id}`;
    await storage.setItem(TOKEN_KEY, token);
    await storage.setItem(CURRENT_USER, found._id);
    await storage.setItem(USER_ROLE, found.role);

    setId(found._id);
    setRole(found.role);
    setUser(found);
    setAuthState({ token, authenticated: true });
    setIsLoading(false);
    return { data: found };
  };

  // ── Logout ──────────────────────────────────────────────────────────────────
  const logout = async () => {
    await storage.deleteItem(TOKEN_KEY);
    await storage.deleteItem(CURRENT_USER);
    await storage.deleteItem(USER_ROLE);
    setId(null);
    setRole("seller");
    setUser(null);
    setMyCustomer({ customers: [] });
    setAuthState({ token: null, authenticated: false });
    navigation.navigate("(drawer)");
  };

  // ── User helpers ────────────────────────────────────────────────────────────
  const getUser = async () => {
    if (!id) return;
    const found = SAMPLE_USERS.find((u) => u._id === id);
    if (found) setUser(found);
  };

  const getCustomer = async (customerId) => {
    if (!customerId) return;
    const found = SAMPLE_USERS.find((u) => u._id === customerId);
    if (found) setCustomer(found);
  };

  const getMyCustomer = async () => {
    if (!id) return;
    // Return the other sample users as "customers" (people who messaged this user)
    const others = SAMPLE_USERS.filter((u) => u._id !== id).map((u) => ({
      ...u,
      recentMessage: {
        message: "Interested in your product!",
        senderId: u._id,
      },
      chatStatus: "seen",
      lastStatusChange: new Date(Date.now() - 3600000).toISOString(),
      unSeenMessage: 0,
    }));
    setMyCustomer({ customers: others });
  };

  const fetchUsers = async () => {
    setUser(SAMPLE_USERS);
  };

  // ── Profile updates (local only) ────────────────────────────────────────────
  const updateInformation = async (
    firstName,
    lastName,
    address,
    phoneNumber,
  ) => {
    await _delay(400);
    const idx = SAMPLE_USERS.findIndex((u) => u._id === id);
    if (idx !== -1) {
      SAMPLE_USERS[idx] = {
        ...SAMPLE_USERS[idx],
        firstName,
        lastName,
        address,
        phoneNumber,
      };
      setUser(SAMPLE_USERS[idx]);
    }
    return { data: { message: "Updated" } };
  };

  const updateProfile = async (formData) => {
    await _delay(400);
    return { data: { message: "Updated" } };
  };

  const updateEmail = async (email) => {
    await _delay(400);
    const idx = SAMPLE_USERS.findIndex((u) => u._id === id);
    if (idx !== -1) {
      SAMPLE_USERS[idx] = { ...SAMPLE_USERS[idx], email };
      setUser(SAMPLE_USERS[idx]);
    }
    return { data: { message: "Email updated" } };
  };

  // ── Seller registration ─────────────────────────────────────────────────────
  const sellerRegistration = async () => {
    await _delay(600);
    return { data: { message: "Verified" } };
  };

  // ── Password helpers ────────────────────────────────────────────────────────
  const changePassword = async (currentPassword, newPassword) => {
    await _delay(400);
    const found = SAMPLE_USERS.find((u) => u._id === id);
    if (!found || found.password !== currentPassword) {
      return { error: true, message: "Current password is incorrect." };
    }
    found.password = newPassword;
    return { data: { message: "Password changed" } };
  };

  const confirmEmail = async () => ({ data: { message: "Code sent" } });
  const confirmCode = async () => ({ data: { message: "Verified" } });
  const resetPassword = async (email, newPassword) => {
    const found = SAMPLE_USERS.find((u) => u.email === email);
    if (found) found.password = newPassword;
    return { data: { message: "Password reset" } };
  };

  // ── Value ───────────────────────────────────────────────────────────────────
  const value = {
    myCustomer,
    customer,
    user,
    id,
    role,
    authState,
    isLoading,
    socket,
    onRegister: register,
    onLogin: login,
    onLogout: logout,
    onGetuser: getUser,
    onChange: changePassword,
    onSellerRegistration: sellerRegistration,
    getCustomer,
    getMyCustomer,
    fetchUsers,
    updateProfile,
    updateInformation,
    updateEmail,
    setRole,
    confirmEmail,
    confirmCode,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// tiny async delay to simulate network feel
const _delay = (ms) => new Promise((r) => setTimeout(r, ms));
