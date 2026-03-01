import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { ArrowForward } from "../Icon";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products } = useContext(ShopContext);

  // Controls showing/hiding filter section on small screens
  const [showFilter, setShowFilter] = useState(false);

  // Stores the products that will be displayed after filtering
  const [filterProducts, setFilterProducts] = useState([]);

  // Stores selected category checkboxes (Men, Women, Kids)
  const [category, setCategory] = useState([]);

  // Stores selected subcategory/type checkboxes (Topwear, Bottomwear, etc.)
  const [subCategory, setSubCategory] = useState([]);

  // If already selected → remove it
  // If not selected → add it
  const toggleCategory = (e) => {
    const value = e.target.value;

    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  // Works same as category toggle
  const toggleSubCategory = (e) => {
    const value = e.target.value;

    setSubCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value],
    );
  };

  // When products are loaded from context,
  // store them in filterProducts initially
  useEffect(() => {
    setFilterProducts(products);
  }, [products]);

  // Runs whenever category, subCategory, or products change
  // Applies filtering logic and updates displayed products
  useEffect(() => {
    // Create a copy of products to avoid mutating original array
    let productsCopy = products.slice();

    // Filter by selected categories
    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category),
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory),
      );
    }

    // Update state with filtered results
    setFilterProducts(productsCopy);
  }, [category, subCategory, products]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t ">
      {/* Filter Options */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center ritht-0 cursor-pointer gap-2"
        >
          FILTERS
          {/* Icon showing when small display */}
          <ArrowForward
            className={`h-3 text-gray-400  sm:hidden ${showFilter ? "rotate-90" : ""}`}
          />
        </p>

        {/* Category Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
        >
          {/* ... */}
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleCategory}
                value={"Men"}
              />{" "}
              Men
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleCategory}
                value={"Women"}
              />{" "}
              Women
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleCategory}
                value={"Kids"}
              />{" "}
              Kids
            </p>
          </div>
        </div>

        {/* SubCategory Filter */}
        <div
          className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? "" : "hidden"} sm:block`}
        >
          {/* ... */}
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleSubCategory}
                value={"Topwear"}
              />{" "}
              Top wear
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleSubCategory}
                value={"Bottomwear"}
              />{" "}
              Bottom wear
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                onChange={toggleSubCategory}
                value={"Winterwear"}
              />
              Winter wear
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"ALL"} text2={"COLLECTION"} />
          {/* Product sort */}

          <select className="border-2 border-gray-300 text-sm px-2">
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High</option>
          </select>
        </div>
        {/* Map Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProducts.map((item, index) => (
            <ProductItem
              key={index}
              name={item.name}
              item={item}
              price={item.price}
              image={item.image[0]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
