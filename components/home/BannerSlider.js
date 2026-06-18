import React, { useRef, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { COLOR } from "../../constants/color";
import { SAMPLE_BANNERS } from "../../constants/sampleData";
import { Ionicons } from "@expo/vector-icons";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const ITEM_WIDTH = SCREEN_WIDTH - 32;

export default function BannerSlider({ data = SAMPLE_BANNERS }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % data.length;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 4000);
    return () => clearInterval(timer);
  }, [activeIndex, data.length]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.92}
      style={[
        styles.banner,
        { backgroundColor: item.backgroundColor, width: ITEM_WIDTH },
      ]}
    >
      <View style={styles.bannerContent}>
        <View>
          <Text style={[styles.bannerTitle, { color: item.textColor }]}>
            {item.title}
          </Text>
          <Text style={[styles.bannerSubtitle, { color: item.textColor }]}>
            {item.subtitle}
          </Text>
        </View>
        <View style={styles.shopNowBtn}>
          <Text style={styles.shopNowText}>Shop Now</Text>
          <Ionicons name="arrow-forward" size={14} color={COLOR.white} />
        </View>
      </View>
      <View style={styles.circleDecoration1} />
      <View style={styles.circleDecoration2} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={ITEM_WIDTH + 12}
        decelerationRate="fast"
        contentContainerStyle={styles.listContent}
        onMomentumScrollEnd={(e) => {
          const newIndex = Math.round(
            e.nativeEvent.contentOffset.x / (ITEM_WIDTH + 12),
          );
          setActiveIndex(newIndex);
        }}
        getItemLayout={(_, index) => ({
          length: ITEM_WIDTH + 12,
          offset: (ITEM_WIDTH + 12) * index,
          index,
        })}
      />
      <View style={styles.dots}>
        {data.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === activeIndex && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  banner: {
    height: 160,
    borderRadius: 16,
    padding: 20,
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  bannerContent: {
    zIndex: 2,
    gap: 12,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  bannerSubtitle: {
    fontSize: 14,
    fontWeight: "400",
    opacity: 0.85,
    marginTop: 2,
  },
  shopNowBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  shopNowText: {
    color: COLOR.white,
    fontSize: 13,
    fontWeight: "600",
  },
  circleDecoration1: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.08)",
    top: -40,
    right: -40,
  },
  circleDecoration2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.06)",
    top: 30,
    right: 60,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLOR.border,
  },
  activeDot: {
    width: 20,
    backgroundColor: COLOR.jade,
  },
});
