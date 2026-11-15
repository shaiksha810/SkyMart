import React, { useContext } from "react";
import { ProductStore } from "../contextApi/ProductContext";
import ProductCard from "../components/ProductCard";
import FilterProduct from "../components/FilterProduct";
import ShopFooter from "../components/ShopFooter";

const Shop = () => {
  const { productsData, filterProducts, featuredProducts } = useContext(ProductStore)
  // console.log(productsData);
  

  const {searchProducts} = useContext(ProductStore)

  const items = productsData.filter((item) => {
    return (filterProducts === "All" ? productsData : item.category === filterProducts)
  })

  .sort((a,b) => {
    if(featuredProducts === "lowtohigh"){
      return a.price-b.price
    } 
  })
  .sort((a,b) => {
    if(featuredProducts === "hightolow"){
      return b.price-a.price
    }
  })
  .sort((a,b) => {
    if(featuredProducts === "toprated"){
      return b.rating.rate-a.rating.rate 
    }
  })
  .sort((a,b) => {
    if(featuredProducts === "lowrated"){
      return a.rating.rate - b.rating.rate 
    }
  })
  .filter((f) => {return f.title.toLowerCase().includes(searchProducts.trim().toLowerCase())})



  return (
    <div>
      <FilterProduct />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 items-start">
        {items.map((elem) => (
          // elem.category ? <ProductCard /> : <ProductCard key={elem.id} product={elem} />
          <ProductCard key={elem.id} product={elem} />
        ))}

        <ShopFooter />
      </div>
    </div>
  );
};

export default Shop;
