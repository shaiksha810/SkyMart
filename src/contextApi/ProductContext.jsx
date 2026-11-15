import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ProductStore = createContext();

export const ProductContext = ({ children }) => {
  const [productsData, setProductsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterProducts, setFilterProducts] = useState("All")
  const [featuredProducts, setFeaturedProducts] = useState("All")
  const [searchProducts, setSearchProducts] = useState("")

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProductsData(response.data);
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load products. Please try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);

  return (
    <ProductStore.Provider value={{ 
      productsData, 
      setProductsData, 
      isLoading, 
      error, 
      filterProducts, 
      setFilterProducts,
      featuredProducts,
      setFeaturedProducts,
      searchProducts,
      setSearchProducts
      }}>
      {children}
    </ProductStore.Provider>
  );
};
