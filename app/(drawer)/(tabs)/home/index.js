import {
  View,
  StyleSheet,
  Text,
  Pressable,
  FlatList,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useEffect, useState } from "react";
import Card from "../../../../components/home/Card";
import ProductCard from "../../../../components/home/ProductCard";
import BannerSlider from "../../../../components/home/BannerSlider";
import ProductCatagorysContext from "../../../../context/ProductCatagoryContext";
import ProductContext from "../../../../context/ProductContext";
import { Ionicons } from "@expo/vector-icons";
import { COLOR } from "../../../../constants/color";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  SAMPLE_CATEGORIES,
  SAMPLE_PRODUCTS,
} from "../../../../constants/sampleData";
import { useAuth } from "../../../../context/AuthContext";

export default function Home() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { authState } = useAuth();

  const { productCatagories, fetchProductCatagories } = useContext(
    ProductCatagorysContext,
  );
  const { products, fetchProducts } = useContext(ProductContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredData, setFilteredData] = useState([]);

  // Use sample data as fallback
  const displayCategories =
    productCatagories.length > 0 ? productCatagories : SAMPLE_CATEGORIES;
  const displayProducts = products.length > 0 ? products : SAMPLE_PRODUCTS;

  useEffect(() => {
    fetchProductCatagories();
    fetchProducts();
  }, []);

  useEffect(() => {
    let data = displayProducts;
    if (searchTerm) {
      data = data.filter((item) => {
        const values = Object.values(item);
        return values.some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchTerm.toLowerCase()),
        );
      });
    }
    if (selectedCategory !== "all") {
      data = data.filter((item) => item.catagory === selectedCategory);
    }
    setFilteredData(data);
  }, [searchTerm, selectedCategory, displayProducts]);

  const handleProductPress = (productId) => {
    navigation.navigate("product_detail", { productId });
  };

  const renderCategoryItem = ({ item }) => {
    const isActive = selectedCategory === item._id;
    return (
      <TouchableOpacity
        style={[styles.categoryChip, isActive && styles.categoryChipActive]}
        onPress={() => setSelectedCategory(isActive ? "all" : item._id)}
        activeOpacity={0.8}
      >
        <Text
          style={[styles.categoryText, isActive && styles.categoryTextActive]}
        >
          {item.catagory}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderFeaturedItem = ({ item }) => (
    <Card
      productTitle={`${item.brandName} ${item.modelName}`}
      imageUrl={item.image?.url}
      price={item.price}
      onPress={() => handleProductPress(item._id)}
    />
  );

  const renderGridItem = ({ item }) => (
    <Pressable
      style={styles.gridItem}
      onPress={() => handleProductPress(item._id)}
    >
      <ProductCard
        catagory={`${item.brandName} ${item.productName}`}
        imageUrl={item.image?.url}
        price={item.price}
        condition={item.condition}
      />
    </Pressable>
  );

  const headerComponent = (
    <>
      {/* Hero Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>
              {authState.authenticated
                ? "Welcome back 👋"
                : "Discover deals 🛍️"}
            </Text>
            <Text style={styles.headerTitle}>My Market</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => navigation.navigate("notification")}
            >
              <Ionicons
                name="notifications-outline"
                size={22}
                color={COLOR.white}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={18}
            color={COLOR.mist}
            style={styles.searchIcon}
          />
          <TextInput
            placeholder="Search products, brands..."
            style={styles.searchInput}
            placeholderTextColor={COLOR.mist}
            onChangeText={(text) => setSearchTerm(text)}
            value={searchTerm}
          />
          {searchTerm !== "" && (
            <TouchableOpacity onPress={() => setSearchTerm("")}>
              <Ionicons name="close-circle" size={18} color={COLOR.mist} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Banner Slider */}
      <BannerSlider />

      {/* Categories */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={[{ _id: "all", catagory: "All" }, ...displayCategories]}
          renderItem={({ item }) => {
            const isActive = selectedCategory === item._id;
            return (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  isActive && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(item._id)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.categoryText,
                    isActive && styles.categoryTextActive,
                  ]}
                >
                  {item.catagory}
                </Text>
              </TouchableOpacity>
            );
          }}
          keyExtractor={(item) => item._id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Featured / New Arrivals */}
      {!searchTerm && selectedCategory === "all" && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Items</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={displayProducts.slice(0, 6)}
            renderItem={renderFeaturedItem}
            keyExtractor={(item) => item._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
          />
        </View>
      )}

      {/* Grid header */}
      <View style={[styles.sectionHeader, styles.gridHeader]}>
        <Text style={styles.sectionTitle}>
          {searchTerm ? `Results for "${searchTerm}"` : "All Products"}
        </Text>
        <Text style={styles.productCount}>{filteredData.length} items</Text>
      </View>
    </>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={
          filteredData.length > 0 || searchTerm || selectedCategory !== "all"
            ? filteredData
            : displayProducts
        }
        renderItem={renderGridItem}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.gridContent}
        ListHeaderComponent={headerComponent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={COLOR.mist} />
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or filters
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  header: {
    backgroundColor: COLOR.jade,
    paddingHorizontal: 16,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 4,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  greeting: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    fontWeight: "500",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLOR.white,
    letterSpacing: -0.5,
  },
  headerIcons: {
    flexDirection: "row",
    gap: 8,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLOR.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 2,
    gap: 8,
  },
  searchIcon: {
    marginRight: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLOR.shark,
    paddingVertical: 11,
  },
  section: {
    marginTop: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 10,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLOR.shark,
  },
  seeAll: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.jade,
  },
  categoriesList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLOR.white,
    borderWidth: 1.5,
    borderColor: COLOR.border,
  },
  categoryChipActive: {
    backgroundColor: COLOR.jade,
    borderColor: COLOR.jade,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.palesky,
  },
  categoryTextActive: {
    color: COLOR.white,
  },
  featuredList: {
    paddingHorizontal: 16,
  },
  gridHeader: {
    marginTop: 12,
  },
  productCount: {
    fontSize: 13,
    color: COLOR.mist,
    fontWeight: "500",
  },
  columnWrapper: {
    paddingHorizontal: 12,
  },
  gridItem: {
    flex: 1,
    margin: 4,
  },
  gridContent: {
    paddingBottom: 24,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 48,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: COLOR.iron,
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLOR.mist,
  },
});
