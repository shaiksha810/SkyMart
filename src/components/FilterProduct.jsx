import React, { useContext } from "react";
import { Search, ChevronDown } from "lucide-react";
import { ProductStore } from "../contextApi/ProductContext";

function FilterProduct({ resultCount, isLoading }) {
  const { setFilterProducts, setFeaturedProducts } = useContext(ProductStore);

  const {setSearchProducts} = useContext(ProductStore)

  return (
    <section className="w-full min-w-0 bg-[#0b0b0b] px-4 py-8 sm:px-7 sm:py-10">
      {/* Heading */}
      <div className="mb-8 sm:mb-12">
        <h1 className="text-4xl font-bold text-[#f5f5f5] sm:text-5xl">
          All Products
        </h1>

        <p className="mt-3 text-lg text-[#666666]">
          {isLoading ? "Loading products..." : `${resultCount} products found`}
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex min-w-0 flex-col items-center gap-4 rounded-3xl border border-[#d4d4d4] p-4 sm:p-5 lg:flex-row">
        {/* Search Input */}
        <div className="flex w-full min-w-0 flex-1 items-center gap-4 rounded-[22px] border border-[#353535] bg-[#1c1c1c] px-4 py-4 sm:px-5">
          <Search size={22} className="shrink-0 text-[#666666]" />

          <input
            type="text"
            placeholder="Search products..."
            className="w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-[#666666]"
            onChange={(e) => setSearchProducts(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="relative w-full lg:w-60">
          <select
            onChange={(e) => setFilterProducts(e.target.value)}
            defaultValue="All"
            className="w-full appearance-none rounded-[22px] border border-[#353535] bg-[#1c1c1c] px-6 py-4 pr-12 text-base text-white outline-none cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="men's clothing">Mens Clothing</option>
            <option value="jewelery">Jewellery</option>
            <option value="electronics">Electronics</option>
            <option value="women's clothing">Womens Clothing</option>
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#666666]"
          />
        </div>

        {/* Sort Filter */}
        <div className="relative w-full lg:w-67.5">
          <select
            defaultValue="featured"
            className="w-full appearance-none rounded-[22px] border border-[#353535] bg-[#1c1c1c] px-6 py-4 pr-12 text-base text-white outline-none cursor-pointer"
            onChange={(e) => setFeaturedProducts(e.target.value)
            }
          >
            <option value="featured">Featured</option>
            <option value="lowtohigh">Price: Low - High</option>
            <option value="hightolow">Price: High - Low</option>
            <option value="toprated">Top Rated</option>
            <option value="lowrated">Lowest Rated</option>
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#666666]"
          />
        </div>
      </div>
    </section>
  );
}

export default FilterProduct;
