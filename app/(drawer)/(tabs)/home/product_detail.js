import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView,
  Share,
} from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { COLOR } from "../../../../constants/color";
import TextField from "../../../../components/shared/TextField";
import ProductCard from "../../../../components/home/ProductCard";
import ProductContext from "../../../../context/ProductContext";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigation, useRoute } from "@react-navigation/native";
import MessageContext from "../../../../context/MessageContext";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  SAMPLE_PRODUCTS,
  SAMPLE_USERS,
} from "../../../../constants/sampleData";
import Button from "../../../../components/shared/Button";
import { FlatList } from "react-native-gesture-handler";

const ProductDetail = () => {
  const { products, fetchProducts, myWishList } = useContext(ProductContext);
  const { getCustomer, customer, id, authState } = useAuth();
  const { sendMessage } = useContext(MessageContext);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const { productId } = route.params;

  const [message, setMessage] = useState("");
  const [wishlisted, setWishlisted] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const displayProducts = products.length > 0 ? products : SAMPLE_PRODUCTS;

  useEffect(() => {
    productId && fetchProducts();
  }, [productId]);

  const filteredProduct =
    displayProducts.find((p) => p._id === productId) || displayProducts[0];
  const otherProducts = displayProducts
    .filter((p) => p._id !== filteredProduct?._id)
    .slice(0, 6);

  useEffect(() => {
    if (filteredProduct?.productOwner) {
      const ownerId =
        filteredProduct.productOwner._id || filteredProduct.productOwner;
      getCustomer(ownerId);
    }
  }, [filteredProduct?._id]);

  if (!filteredProduct) {
    return (
      <View style={styles.loadingScreen}>
        <Ionicons name="cube-outline" size={48} color={COLOR.mist} />
        <Text style={styles.loadingText}>Product not found</Text>
      </View>
    );
  }

  const displayCustomer = customer?.firstName
    ? customer
    : (SAMPLE_USERS.find((u) => u._id === filteredProduct?.productOwner?._id) ??
      SAMPLE_USERS[1]);
  const isOwner =
    id &&
    (id === filteredProduct.productOwner?._id ||
      id === filteredProduct.productOwner);

  const handleCallPress = () =>
    Linking.openURL(`tel:${displayCustomer.phoneNumber}`);
  const handleSMSPress = () =>
    Linking.openURL(
      `sms:${displayCustomer.phoneNumber}?body=Hi, I'm interested in your ${filteredProduct.productName}`,
    );

  const handleStartChatPress = async () => {
    if (!authState.authenticated) {
      navigation.navigate("auth");
      return;
    }
    const ownerId =
      filteredProduct.productOwner?._id || filteredProduct.productOwner;
    const result = await sendMessage(
      ownerId,
      "text",
      message || `I'm interested in your ${filteredProduct.productName}`,
    );
    if (!result?.error) {
      setMessage("");
      navigation.navigate("message");
    }
  };

  const handleWishListPress = async () => {
    if (!authState.authenticated) {
      navigation.navigate("auth");
      return;
    }
    const result = await myWishList(productId);
    if (!result?.error) setWishlisted(!wishlisted);
  };

  const handleShare = async () => {
    await Share.share({
      message: `Check out ${filteredProduct.brandName} ${filteredProduct.productName} for ETB ${filteredProduct.price} on My Market!`,
    });
  };

  const detailItems = [
    { label: "Brand", value: filteredProduct.brandName },
    { label: "Model", value: filteredProduct.modelName },
    { label: "Condition", value: filteredProduct.condition },
    { label: "Specification", value: filteredProduct.specification },
    { label: "Location", value: filteredProduct.productLocation },
    { label: "Amount", value: filteredProduct.amount },
  ];

  return (
    <View style={styles.screen}>
      <StatusBar style="light" backgroundColor="#00a76f" />

      {/* Sticky header */}
      <View style={[styles.stickyHeader, { paddingTop: insets.top + 4 }]}>
        <TouchableOpacity
          style={styles.headerBtn}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color={COLOR.shark} />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn} onPress={handleShare}>
            <Ionicons name="share-outline" size={20} color={COLOR.shark} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={handleWishListPress}
          >
            <Ionicons
              name={wishlisted ? "heart" : "heart-outline"}
              size={20}
              color={wishlisted ? COLOR.coral : COLOR.shark}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Product Image */}
        <Image
          source={
            filteredProduct.image?.url
              ? { uri: filteredProduct.image.url }
              : require("../../../../assets/myImage.jpg")
          }
          style={styles.productImage}
          resizeMode="cover"
        />

        {/* Price & Title */}
        <View style={styles.titleSection}>
          <View style={styles.titleRow}>
            <View style={styles.titleInfo}>
              <Text style={styles.brand}>{filteredProduct.brandName}</Text>
              <Text style={styles.productName}>
                {filteredProduct.productName}
              </Text>
            </View>
            <Text style={styles.price}>
              ETB {Number(filteredProduct.price).toLocaleString()}
            </Text>
          </View>
          <View style={styles.metaRow}>
            {filteredProduct.condition && (
              <View
                style={[
                  styles.conditionBadge,
                  filteredProduct.condition === "New"
                    ? styles.badgeNew
                    : styles.badgeUsed,
                ]}
              >
                <Text style={styles.conditionText}>
                  {filteredProduct.condition}
                </Text>
              </View>
            )}
            <View style={styles.locationChip}>
              <Ionicons name="location-outline" size={13} color={COLOR.mist} />
              <Text style={styles.locationText}>
                {filteredProduct.productLocation || "—"}
              </Text>
            </View>
          </View>
        </View>

        {/* Seller Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Seller</Text>
          <View style={styles.sellerRow}>
            <View style={styles.sellerAvatar}>
              <Text style={styles.sellerInitials}>
                {displayCustomer.firstName?.[0]}
                {displayCustomer.lastName?.[0]}
              </Text>
            </View>
            <View style={styles.sellerInfo}>
              <Text style={styles.sellerName}>
                {displayCustomer.firstName} {displayCustomer.lastName}
              </Text>
              <View style={styles.sellerMeta}>
                <Ionicons name="star" size={12} color={COLOR.amber} />
                <Text style={styles.sellerRating}>4.9 • 48 sales</Text>
              </View>
            </View>
            {!isOwner && (
              <View style={styles.sellerActions}>
                <TouchableOpacity
                  style={styles.callBtn}
                  onPress={handleCallPress}
                >
                  <Ionicons name="call" size={16} color={COLOR.white} />
                  <Text style={styles.callBtnText}>Call</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.smsBtn}
                  onPress={handleSMSPress}
                >
                  <Ionicons
                    name="chatbubble-outline"
                    size={16}
                    color={COLOR.jade}
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Details Grid */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>
          <View style={styles.detailsGrid}>
            {detailItems
              .filter((d) => d.value)
              .map((item) => (
                <View key={item.label} style={styles.detailItem}>
                  <Text style={styles.detailLabel}>{item.label}</Text>
                  <Text style={styles.detailValue}>{item.value}</Text>
                </View>
              ))}
          </View>
        </View>

        {/* Description */}
        {filteredProduct.shortDescription && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Description</Text>
            <Text style={styles.description}>
              {filteredProduct.shortDescription}
            </Text>
          </View>
        )}

        {/* Chat Box */}
        {!isOwner && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Start a conversation</Text>
            <View style={styles.quickReplies}>
              {[
                "Is this available?",
                "What's the final price?",
                "Can we meet today?",
              ].map((msg) => (
                <TouchableOpacity
                  key={msg}
                  style={styles.quickReply}
                  onPress={() => setMessage(msg)}
                >
                  <Text style={styles.quickReplyText}>{msg}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextField
              placeholder="Write a message..."
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={2}
            />
            <View style={{ height: 12 }} />
            <Button
              title="Send Message"
              onPress={handleStartChatPress}
              fullWidth
              icon={<Ionicons name="send" size={16} color={COLOR.white} />}
            />
          </View>
        )}

        {/* Owner Actions */}
        {isOwner && (
          <View style={styles.card}>
            <View style={styles.ownerActions}>
              <Button
                title="Edit Product"
                variant="outline"
                onPress={() =>
                  navigation.navigate("edit_product", {
                    product: filteredProduct,
                  })
                }
                icon={
                  <Ionicons
                    name="create-outline"
                    size={16}
                    color={COLOR.jade}
                  />
                }
              />
              <Button
                title="Remove"
                variant="danger"
                onPress={() => {}}
                icon={
                  <Ionicons
                    name="trash-outline"
                    size={16}
                    color={COLOR.white}
                  />
                }
              />
            </View>
          </View>
        )}

        {/* Similar Products */}
        {otherProducts.length > 0 && (
          <View style={styles.similarSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Similar Products</Text>
            </View>
            <FlatList
              data={otherProducts}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item._id}
              contentContainerStyle={styles.similarList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.similarItem}
                  onPress={() =>
                    navigation.push("product_detail", { productId: item._id })
                  }
                >
                  <ProductCard
                    catagory={`${item.brandName} ${item.productName}`}
                    imageUrl={item.image?.url}
                    price={item.price}
                    condition={item.condition}
                  />
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      {!isOwner && (
        <View style={[styles.bottomBar, { paddingBottom: insets.bottom + 8 }]}>
          <TouchableOpacity
            style={styles.wishlistBarBtn}
            onPress={handleWishListPress}
          >
            <Ionicons
              name={wishlisted ? "heart" : "heart-outline"}
              size={22}
              color={wishlisted ? COLOR.coral : COLOR.iron}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.chatBarBtn}
            onPress={handleStartChatPress}
          >
            <Ionicons name="chatbubble" size={18} color={COLOR.white} />
            <Text style={styles.chatBarText}>Chat with Seller</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default ProductDetail;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  loadingScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: COLOR.offWhite,
  },
  loadingText: {
    fontSize: 16,
    color: COLOR.mist,
  },
  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  headerBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLOR.white,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: COLOR.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  productImage: {
    width: "100%",
    height: 280,
    backgroundColor: COLOR.blackhaze,
  },
  titleSection: {
    backgroundColor: COLOR.white,
    padding: 16,
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  titleInfo: {
    flex: 1,
    marginRight: 12,
  },
  brand: {
    fontSize: 12,
    fontWeight: "700",
    color: COLOR.jade,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  productName: {
    fontSize: 20,
    fontWeight: "700",
    color: COLOR.shark,
    lineHeight: 26,
  },
  price: {
    fontSize: 20,
    fontWeight: "800",
    color: COLOR.jade,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  conditionBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeNew: {
    backgroundColor: COLOR.aquasqueeze,
  },
  badgeUsed: {
    backgroundColor: COLOR.amberLight,
  },
  conditionText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLOR.iron,
  },
  locationChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  locationText: {
    fontSize: 12,
    color: COLOR.mist,
  },
  card: {
    backgroundColor: COLOR.white,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    elevation: 1,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLOR.shark,
    marginBottom: 12,
  },
  sellerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  sellerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLOR.aquasqueeze,
    alignItems: "center",
    justifyContent: "center",
  },
  sellerInitials: {
    fontSize: 15,
    fontWeight: "700",
    color: COLOR.jade,
  },
  sellerInfo: {
    flex: 1,
  },
  sellerName: {
    fontSize: 14,
    fontWeight: "600",
    color: COLOR.shark,
  },
  sellerMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginTop: 2,
  },
  sellerRating: {
    fontSize: 12,
    color: COLOR.mist,
  },
  sellerActions: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  callBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLOR.jade,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  callBtnText: {
    color: COLOR.white,
    fontSize: 13,
    fontWeight: "600",
  },
  smsBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLOR.aquasqueeze,
    alignItems: "center",
    justifyContent: "center",
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  detailItem: {
    width: "45%",
    backgroundColor: COLOR.offWhite,
    borderRadius: 10,
    padding: 10,
  },
  detailLabel: {
    fontSize: 11,
    color: COLOR.mist,
    fontWeight: "500",
    marginBottom: 3,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.iron,
  },
  description: {
    fontSize: 14,
    color: COLOR.palesky,
    lineHeight: 22,
  },
  quickReplies: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  quickReply: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLOR.aquasqueeze,
    borderWidth: 1,
    borderColor: COLOR.swansdown,
  },
  quickReplyText: {
    fontSize: 12,
    color: COLOR.jade,
    fontWeight: "500",
  },
  ownerActions: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
  },
  similarSection: {
    marginVertical: 8,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLOR.shark,
  },
  similarList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  similarItem: {
    width: 150,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: COLOR.white,
    paddingTop: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: COLOR.border,
    elevation: 12,
    shadowColor: COLOR.shadowDark,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  wishlistBarBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLOR.border,
    alignItems: "center",
    justifyContent: "center",
  },
  chatBarBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLOR.jade,
    borderRadius: 14,
    paddingVertical: 13,
  },
  chatBarText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLOR.white,
  },
});
