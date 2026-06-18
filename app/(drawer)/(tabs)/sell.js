import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ToastAndroid,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import React, { useContext, useEffect, useState } from "react";
import TextField from "../../../components/shared/TextField";
import { COLOR } from "../../../constants/color";
import Button from "../../../components/shared/Button";
import { useAuth } from "../../../context/AuthContext";
import ProductCatagorysContext from "../../../context/ProductCatagoryContext";
import { useNavigation } from "@react-navigation/native";
import ProductContext from "../../../context/ProductContext";
import * as ImagePicker from "expo-image-picker";
import { Ionicons, AntDesign } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SAMPLE_CATEGORIES } from "../../../constants/sampleData";

export default function Sell() {
  const { authState, role, onSellerRegistration, id, setRole } = useAuth();
  const { productCatagories, fetchProductCatagories } = useContext(
    ProductCatagorysContext,
  );
  const { createProduct } = useContext(ProductContext);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [kebeleId, setKebeleId] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [specificLocation, setSpecificLocation] = useState("");

  const [image, setImage] = useState(null);
  const [catagory, setCatagory] = useState("");
  const [productName, setProductName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [modelName, setModelName] = useState("");
  const [specification, setSpecification] = useState("");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [location, setLocation] = useState("");

  const displayCategories =
    productCatagories.length > 0 ? productCatagories : SAMPLE_CATEGORIES;

  useEffect(() => {
    if (!authState.authenticated) navigation.navigate("(drawer)");
  }, [authState.authenticated]);

  useEffect(() => {
    fetchProductCatagories();
  }, []);

  const handleSubmitPress = async () => {
    const result = await onSellerRegistration(
      kebeleId,
      nationalId,
      birthDate,
      specificLocation,
    );
    if (result && result.error) {
      alert(result.msg);
    } else {
      setRole("seller");
      showToast("Information submitted successfully!");
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });
      if (!result.canceled) setImage(result.assets[0].uri);
    } catch (error) {
      console.error("Error picking image:", error);
    }
  };

  const handlePostProduct = async () => {
    if (!image) {
      alert("Please add a product image");
      return;
    }
    const formData = new FormData();
    const filename = image.split("/").pop();
    formData.append("image", {
      uri: image,
      name: filename,
      type: "image/jpeg",
    });
    formData.append("catagory", catagory);
    formData.append("productName", productName);
    formData.append("brandName", brandName);
    formData.append("modelName", modelName);
    formData.append("specification", specification);
    formData.append("amount", amount);
    formData.append("price", price);
    formData.append("condition", condition);
    formData.append("shortDescription", shortDescription);
    formData.append("location", location);
    formData.append("owner", id);

    const result = await createProduct(formData);
    if (result && result.error) {
      alert(result.message);
    } else {
      setCatagory("");
      setProductName("");
      setBrandName("");
      setModelName("");
      setAmount("");
      setPrice("");
      setCondition("");
      setLocation("");
      setShortDescription("");
      setImage(null);
      showToast("Product listed successfully!");
    }
  };

  function showToast(message) {
    if (Platform.OS === "android") {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      alert(message);
    }
  }

  // Buyer verification form
  if (role === "buyer") {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 16 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <StatusBar style="dark" />
        <View style={styles.verifyIllustration}>
          <View style={styles.verifyIconCircle}>
            <Ionicons
              name="shield-checkmark-outline"
              size={40}
              color={COLOR.jade}
            />
          </View>
          <Text style={styles.verifyTitle}>Seller Verification</Text>
          <Text style={styles.verifySubtitle}>
            We need to verify your identity before you can list products.
          </Text>
        </View>

        <View style={styles.formCard}>
          <TextField
            label="Kebele ID"
            placeholder="Enter your Kebele ID"
            onChangeText={setKebeleId}
            value={kebeleId}
            leftIcon={
              <Ionicons name="card-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="National ID"
            placeholder="Enter your National ID"
            onChangeText={setNationalId}
            value={nationalId}
            leftIcon={
              <Ionicons name="id-card-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="Date of Birth"
            placeholder="DD/MM/YYYY"
            onChangeText={setBirthDate}
            value={birthDate}
            leftIcon={
              <Ionicons name="calendar-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 12 }} />
          <TextField
            label="Specific Location"
            placeholder="Neighborhood or landmark"
            onChangeText={setSpecificLocation}
            value={specificLocation}
            leftIcon={
              <Ionicons name="location-outline" size={18} color={COLOR.mist} />
            }
          />
          <View style={{ height: 20 }} />
          <Button
            title="Submit for Verification"
            onPress={handleSubmitPress}
            fullWidth
            size="lg"
          />
        </View>
      </ScrollView>
    );
  }

  // Seller listing form
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.scrollContent,
        { paddingTop: insets.top + 8 },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>List a Product</Text>
        <Text style={styles.pageSubtitle}>
          Fill in the details to post your listing
        </Text>
      </View>

      {/* Image Upload */}
      <View style={styles.imageSection}>
        <TouchableOpacity
          style={styles.imagePicker}
          onPress={pickImage}
          activeOpacity={0.8}
        >
          {image ? (
            <>
              <Image style={styles.pickedImage} source={{ uri: image }} />
              <View style={styles.imageOverlay}>
                <Ionicons name="camera" size={24} color={COLOR.white} />
                <Text style={styles.imageOverlayText}>Change Photo</Text>
              </View>
            </>
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons
                name="cloud-upload-outline"
                size={36}
                color={COLOR.jade}
              />
              <Text style={styles.imagePlaceholderTitle}>
                Add Product Photo
              </Text>
              <Text style={styles.imagePlaceholderSub}>
                Tap to choose from gallery
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Form */}
      <View style={styles.formCard}>
        <Text style={styles.formSectionTitle}>Category & Basics</Text>

        <View style={styles.pickerWrapper}>
          <Text style={styles.pickerLabel}>Category</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={catagory}
              onValueChange={(val) => setCatagory(val)}
              style={styles.picker}
              dropdownIconColor={COLOR.jade}
            >
              <Picker.Item
                label="Choose a Category"
                value=""
                color={COLOR.mist}
              />
              {displayCategories.map((cat) => (
                <Picker.Item
                  key={cat._id}
                  label={cat.catagory}
                  value={cat._id}
                  color={COLOR.shark}
                />
              ))}
            </Picker>
          </View>
        </View>

        <View style={{ height: 12 }} />
        <TextField
          label="Product Name"
          placeholder="e.g. iPhone 15 Pro"
          value={productName}
          onChangeText={setProductName}
        />
        <View style={{ height: 12 }} />
        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <TextField
              label="Brand"
              placeholder="Apple"
              value={brandName}
              onChangeText={setBrandName}
            />
          </View>
          <View style={styles.halfField}>
            <TextField
              label="Model"
              placeholder="15 Pro Max"
              value={modelName}
              onChangeText={setModelName}
            />
          </View>
        </View>

        <View style={{ height: 16 }} />
        <Text style={styles.formSectionTitle}>Pricing & Condition</Text>

        <View style={styles.rowFields}>
          <View style={styles.halfField}>
            <TextField
              label="Price (ETB)"
              placeholder="0.00"
              keyboardType="numeric"
              value={price}
              onChangeText={setPrice}
              leftIcon={
                <Text style={{ color: COLOR.jade, fontWeight: "700" }}>
                  ETB
                </Text>
              }
            />
          </View>
          <View style={styles.halfField}>
            <TextField
              label="Amount"
              placeholder="1"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
        </View>

        <View style={{ height: 12 }} />
        <Text style={styles.fieldLabel}>Condition</Text>
        <View style={styles.conditionRow}>
          {["New", "Like New", "Used", "For Parts"].map((c) => (
            <TouchableOpacity
              key={c}
              style={[
                styles.conditionChip,
                condition === c && styles.conditionChipActive,
              ]}
              onPress={() => setCondition(c)}
            >
              <Text
                style={[
                  styles.conditionChipText,
                  condition === c && styles.conditionChipTextActive,
                ]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 16 }} />
        <Text style={styles.formSectionTitle}>Details</Text>

        <TextField
          label="Specification"
          placeholder="Key specs and features..."
          value={specification}
          onChangeText={setSpecification}
          multiline
          numberOfLines={3}
        />
        <View style={{ height: 12 }} />
        <TextField
          label="Short Description"
          placeholder="Describe your product in a few words..."
          value={shortDescription}
          onChangeText={setShortDescription}
          multiline
          numberOfLines={3}
        />
        <View style={{ height: 12 }} />
        <TextField
          label="Product Location"
          placeholder="Where is the product located?"
          value={location}
          onChangeText={setLocation}
          leftIcon={
            <Ionicons name="location-outline" size={18} color={COLOR.mist} />
          }
        />

        <View style={{ height: 24 }} />
        <Button
          title="Post Product"
          onPress={handlePostProduct}
          fullWidth
          size="lg"
          icon={
            <Ionicons
              name="checkmark-circle-outline"
              size={18}
              color={COLOR.white}
            />
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR.offWhite,
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 16,
  },
  pageHeader: {
    marginBottom: 16,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: COLOR.shark,
    letterSpacing: -0.3,
  },
  pageSubtitle: {
    fontSize: 14,
    color: COLOR.mist,
    marginTop: 4,
  },
  imageSection: {
    marginBottom: 16,
  },
  imagePicker: {
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: COLOR.white,
    borderWidth: 2,
    borderColor: COLOR.border,
    borderStyle: "dashed",
    elevation: 1,
  },
  pickedImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    gap: 8,
  },
  imageOverlayText: {
    color: COLOR.white,
    fontWeight: "600",
    fontSize: 14,
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  imagePlaceholderTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLOR.iron,
  },
  imagePlaceholderSub: {
    fontSize: 13,
    color: COLOR.mist,
  },
  formCard: {
    backgroundColor: COLOR.white,
    borderRadius: 20,
    padding: 20,
    elevation: 2,
    shadowColor: COLOR.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  formSectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: COLOR.jade,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  pickerWrapper: {
    marginBottom: 4,
  },
  pickerLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.iron,
    marginBottom: 6,
  },
  pickerContainer: {
    borderWidth: 1.5,
    borderColor: COLOR.border,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: COLOR.white,
  },
  picker: {
    color: COLOR.shark,
  },
  rowFields: {
    flexDirection: "row",
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.iron,
    marginBottom: 8,
  },
  conditionRow: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  conditionChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: COLOR.border,
    backgroundColor: COLOR.white,
  },
  conditionChipActive: {
    backgroundColor: COLOR.jade,
    borderColor: COLOR.jade,
  },
  conditionChipText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLOR.palesky,
  },
  conditionChipTextActive: {
    color: COLOR.white,
  },
  // Buyer verification styles
  verifyIllustration: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 8,
  },
  verifyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLOR.aquasqueeze,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  verifyTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLOR.shark,
  },
  verifySubtitle: {
    fontSize: 14,
    color: COLOR.mist,
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
