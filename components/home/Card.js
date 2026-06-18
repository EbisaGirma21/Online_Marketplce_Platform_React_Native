import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import React from "react";
import { COLOR } from "../../constants/color";

export default function Card({ productTitle, imageUrl, price, onPress }) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.imageWrapper}>
        <Image
          style={styles.productImage}
          source={
            imageUrl ? { uri: imageUrl } : require("../../assets/myImage.jpg")
          }
          resizeMode="cover"
        />
      </View>
      <View style={styles.info}>
        <Text style={styles.productTitle} numberOfLines={2}>
          {productTitle}
        </Text>
        {price && (
          <Text style={styles.price}>ETB {Number(price).toLocaleString()}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLOR.white,
    width: 140,
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 12,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  imageWrapper: {
    width: "100%",
    height: 120,
    backgroundColor: COLOR.blackhaze,
  },
  productImage: {
    width: "100%",
    height: "100%",
  },
  info: {
    padding: 8,
  },
  productTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: COLOR.iron,
    lineHeight: 16,
    marginBottom: 4,
  },
  price: {
    fontSize: 13,
    fontWeight: "700",
    color: COLOR.jade,
  },
});
