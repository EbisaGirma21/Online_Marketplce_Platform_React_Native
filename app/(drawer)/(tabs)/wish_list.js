import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  FlatList,
  Image,
} from "react-native";
import React, { useContext, useEffect } from "react";
import { COLOR } from "../../../constants/color";
import ProductContext from "../../../context/ProductContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_WISHLIST } from "../../../constants/sampleData";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";

const WishList = () => {
  const { wishlist, fetchMyWishList } = useContext(ProductContext);
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  useEffect(() => {
    fetchMyWishList();
  }, []);

  const displayWishlist = wishlist.length > 0 ? wishlist : SAMPLE_WISHLIST;

  const totalValue = displayWishlist.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0,
  );

  const handlePayment = () => {
    Linking.openURL("https://chapa.link/donation/view/DN-B0B8xRFp3qUf");
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate("product_detail", { productId: item._id })
      }
    >
      <Image
        style={styles.productImage}
        source={
          item.image?.url
            ? { uri: item.image.url }
            : require("../../../assets/myImage.jpg")
        }
        resizeMode="cover"
      />
      <View style={styles.productInfo}>
        <Text style={styles.productBrand}>{item.brandName}</Text>
        <Text style={styles.productName} numberOfLines={1}>
          {item.productName}
        </Text>
        <Text style={styles.productModel} numberOfLines={1}>
          {item.modelName}
        </Text>
        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>
            ETB {Number(item.price).toLocaleString()}
          </Text>
          {item.condition && (
            <View
              style={[
                styles.conditionBadge,
                item.condition === "New" ? styles.badgeNew : styles.badgeUsed,
              ]}
            >
              <Text style={styles.conditionText}>{item.condition}</Text>
            </View>
          )}
        </View>
      </View>
      <TouchableOpacity style={styles.removeBtn}>
        <Ionicons name="heart" size={20} color={COLOR.coral} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 16 }]}>
      <StatusBar style="dark" backgroundColor="#ffffff" />

      <FlatList
        data={displayWishlist}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>My Wishlist</Text>
            <View style={styles.totalChip}>
              <Text style={styles.totalText}>
                {displayWishlist.length} items
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={56} color={COLOR.mist} />
            <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
            <Text style={styles.emptySubtitle}>
              Save products you love and buy them later
            </Text>
            <TouchableOpacity
              style={styles.browseBtn}
              onPress={() => navigation.navigate("(drawer)")}
            >
              <Text style={styles.browseBtnText}>Browse Products</Text>
            </TouchableOpacity>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      {displayWishlist.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.footerTotal}>
            <Text style={styles.footerTotalLabel}>Total</Text>
            <Text style={styles.footerTotalValue}>
              ETB {totalValue.toLocaleString()}
            </Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn} onPress={handlePayment}>
            <Ionicons name="card-outline" size={18} color={COLOR.white} />
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default WishList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLOR.shark,
  },
  totalChip: {
    backgroundColor: COLOR.aquasqueeze,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  totalText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.jade,
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: COLOR.white,
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  productImage: {
    width: 100,
    height: 110,
    backgroundColor: COLOR.blackhaze,
  },
  productInfo: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
  },
  productBrand: {
    fontSize: 11,
    fontWeight: "600",
    color: COLOR.jade,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  productName: {
    fontSize: 14,
    fontWeight: "700",
    color: COLOR.shark,
    marginBottom: 2,
  },
  productModel: {
    fontSize: 12,
    color: COLOR.mist,
    marginBottom: 8,
  },
  productFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: "700",
    color: COLOR.jade,
  },
  conditionBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeNew: {
    backgroundColor: COLOR.aquasqueeze,
  },
  badgeUsed: {
    backgroundColor: COLOR.amberLight,
  },
  conditionText: {
    fontSize: 10,
    fontWeight: "600",
    color: COLOR.iron,
  },
  removeBtn: {
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
    gap: 8,
  },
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
  browseBtn: {
    marginTop: 16,
    backgroundColor: COLOR.jade,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  browseBtnText: {
    color: COLOR.white,
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLOR.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: COLOR.border,
    elevation: 8,
    shadowColor: COLOR.shadowDark,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  footerTotal: {
    gap: 2,
  },
  footerTotalLabel: {
    fontSize: 12,
    color: COLOR.mist,
    fontWeight: "500",
  },
  footerTotalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: COLOR.shark,
  },
  checkoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLOR.jade,
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 14,
  },
  checkoutText: {
    color: COLOR.white,
    fontSize: 15,
    fontWeight: "600",
  },
});
