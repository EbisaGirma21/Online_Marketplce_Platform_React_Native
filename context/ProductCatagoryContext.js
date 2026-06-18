/**
 * ProductCatagoryContext — fully offline, sample-data driven.
 */
import { createContext, useState } from "react";
import { SAMPLE_CATEGORIES } from "../constants/sampleData";

const ProductCatagorysContext = createContext();

const ProductCatagoryProvider = ({ children }) => {
  const [productCatagories, setProductCatagories] = useState([
    ...SAMPLE_CATEGORIES,
  ]);

  const fetchProductCatagories = async () => {
    setProductCatagories([...SAMPLE_CATEGORIES]);
  };

  const createProductCatagory = async (formData) => {
    await _delay(400);
    const newCat = {
      _id: `cat${Date.now()}`,
      catagory: formData.get?.("catagory") ?? "New Category",
      icon: "pricetag-outline",
    };
    SAMPLE_CATEGORIES.push(newCat);
    setProductCatagories([...SAMPLE_CATEGORIES]);
    return { data: newCat };
  };

  const valueToShare = {
    productCatagories,
    createProductCatagory,
    fetchProductCatagories,
  };

  return (
    <ProductCatagorysContext.Provider value={valueToShare}>
      {children}
    </ProductCatagorysContext.Provider>
  );
};

export { ProductCatagoryProvider };
export default ProductCatagorysContext;

const _delay = (ms) => new Promise((r) => setTimeout(r, ms));
