import { useContext } from "react";
import { ProductStore } from "../contextApi/ProductContext";
import ProductCard from "../components/ProductCard";
import FilterProduct from "../components/FilterProduct";
import ShopFooter from "../components/ShopFooter";

const Shop = () => {
  const {
    productsData,
    filterProducts,
    featuredProducts,
    searchProducts,
    isLoading,
    error,
  } = useContext(ProductStore);

  const items = [...productsData]
    .filter(
      (item) => filterProducts === "All" || item.category === filterProducts,
    )
    .filter((item) =>
      item.title.toLowerCase().includes(searchProducts.trim().toLowerCase()),
    )
    .sort((first, second) => {
      switch (featuredProducts) {
        case "lowtohigh":
          return first.price - second.price;
        case "hightolow":
          return second.price - first.price;
        case "toprated":
          return (second.rating?.rate ?? 0) - (first.rating?.rate ?? 0);
        case "lowrated":
          return (first.rating?.rate ?? 0) - (second.rating?.rate ?? 0);
        default:
          return 0;
      }
    });

  return (
    <main className="w-full min-w-0">
      <FilterProduct resultCount={items.length} isLoading={isLoading} />
      <section className="min-w-0 px-4 pb-8 sm:px-7">
        {isLoading ? (
          <p className="py-12 text-center text-[#999]">Loading products...</p>
        ) : error ? (
          <p role="alert" className="py-12 text-center text-red-400">
            Unable to load products: {error}
          </p>
        ) : items.length > 0 ? (
          <div className="grid min-w-0 grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-[#999]">
            No products match your search.
          </p>
        )}
      </section>
      <ShopFooter />
    </main>
  );
};

export default Shop;
