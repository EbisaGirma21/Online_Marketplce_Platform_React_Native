import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { COLOR } from "../../constants/color";

export default function ProductCard({
  catagory,
  imageUrl,
  price,
  condition,
  onWishlist,
  isWishlisted,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image
          style={styles.productImage}
          source={
            imageUrl ? { uri: imageUrl } : require("../../assets/myImage.jpg")
          }
          resizeMode="cover"
        />
        {condition && (
          <View
            style={[
              styles.conditionBadge,
              condition === "New" ? styles.badgeNew : styles.badgeUsed,
            ]}
          >
            <Text style={styles.conditionText}>{condition}</Text>
          </View>
        )}
        {onWishlist && (
          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={onWishlist}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={16}
              color={isWishlisted ? COLOR.coral : COLOR.white}
            />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.productTitle} numberOfLines={1}>
          {catagory}
        </Text>
        {price && (
          <Text style={styles.price}>ETB {Number(price).toLocaleString()}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.white,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    margin: 4,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    aspectRatio: 1,
    backgroundColor: COLOR.blackhaze,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  conditionBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeNew: {
    backgroundColor: COLOR.jade,
  },
  badgeUsed: {
    backgroundColor: COLOR.amber,
  },
  conditionText: {
    color: COLOR.white,
    fontSize: 10,
    fontWeight: "700",
  },
  wishlistButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 14,
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    padding: 8,
  },
  productTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.iron,
    marginBottom: 2,
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
    color: COLOR.jade,
  },
});
