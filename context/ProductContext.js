/**
 * ProductContext — fully offline, sample-data driven.
 */
import { createContext, useState } from "react";
import { SAMPLE_PRODUCTS, SAMPLE_WISHLIST } from "../constants/sampleData";

const ProductContext = createContext();

const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([...SAMPLE_PRODUCTS]);
  const [wishlist, setWishlist] = useState([...SAMPLE_WISHLIST]);

  // ── Products ──────────────────────────────────────────────────────────────
  const fetchProducts = async () => {
    // Already loaded from sample data — nothing to fetch
    setProducts([...SAMPLE_PRODUCTS]);
  };

  const createProduct = async (formData) => {
    await _delay(600);
    const newProduct = {
      _id: `p${Date.now()}`,
      productName: formData.get?.("productName") ?? "New Product",
      brandName: formData.get?.("brandName") ?? "Unknown",
      modelName: formData.get?.("modelName") ?? "",
      specification: formData.get?.("specification") ?? "",
      price: Number(formData.get?.("price")) ?? 0,
      condition: formData.get?.("condition") ?? "New",
      shortDescription: formData.get?.("shortDescription") ?? "",
      productLocation: formData.get?.("location") ?? "",
      catagory: formData.get?.("catagory") ?? "cat1",
      amount: Number(formData.get?.("amount")) ?? 1,
      image: { url: null },
      productOwner: { _id: formData.get?.("owner") ?? "u1" },
    };
    SAMPLE_PRODUCTS.unshift(newProduct);
    setProducts([...SAMPLE_PRODUCTS]);
    return { data: newProduct };
  };

  // ── Wishlist ──────────────────────────────────────────────────────────────
  const myWishList = async (productId) => {
    await _delay(300);
    const already = wishlist.find((p) => p._id === productId);
    if (already) {
      // Toggle off
      const updated = wishlist.filter((p) => p._id !== productId);
      setWishlist(updated);
    } else {
      const product = SAMPLE_PRODUCTS.find((p) => p._id === productId);
      if (product) setWishlist((prev) => [...prev, product]);
    }
    return { data: { message: "Wishlist updated" } };
  };

  const fetchMyWishList = async () => {
    setWishlist([...SAMPLE_WISHLIST]);
  };

  // ── Payment stub ──────────────────────────────────────────────────────────
  const payment = async () => {
    await _delay(400);
    return { data: { message: "Payment initiated" } };
  };

  const valueToShare = {
    products,
    wishlist,
    createProduct,
    fetchProducts,
    myWishList,
    fetchMyWishList,
    payment,
  };

  return (
    <ProductContext.Provider value={valueToShare}>
      {children}
    </ProductContext.Provider>
  );
};

export { ProductProvider };
export default ProductContext;

const _delay = (ms) => new Promise((r) => setTimeout(r, ms));
