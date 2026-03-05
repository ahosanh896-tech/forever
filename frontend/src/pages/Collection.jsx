import React, { useContext, useState, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";
import { ArrowForward } from "../Icon";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  // Controls showing/hiding filter section on small screens
  const [showFilter, setShowFilter] = useState(false);

  // Stores selected category checkboxes (Men, Women, Kids)
  const [category, setCategory] = useState([]);

  // Stores selected subcategory/type checkboxes (Topwear, Bottomwear, etc.)
  const [subCategory, setSubCategory] = useState([]);

  const [sortType, setSortType] = useState("relevant");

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

  /*
   const filteredProducts = useMemo(() => {
    if (!products?.length) return [];

    const filtered = products
      .filter((item) =>
        category.length > 0 ? category.includes(item.category) : true,
      )
      .filter((item) =>
        subCategory.length > 0 ? subCategory.includes(item.subCategory) : true,
      )
      .filter((item) => {
        if (showSearch && search) {
          return item.name.toLowerCase().includes(search.toLowerCase());
        }
        return true;
      });

    // Only sort if selected
    if (sortType === "low-high") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }

    if (sortType === "high-low") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    // Default = relevant (original order)
    return filtered;
  }, [products, category, subCategory, sortType, showSearch, search]);

  */

  const filteredProducts = useMemo(() => {
    if (!products?.length) return [];

    let filtered = products.filter((item) => {
      const matchCategory =
        category.length === 0 || category.includes(item.category);

      const matchSubCategory =
        subCategory.length === 0 || subCategory.includes(item.subCategory);

      const query = search?.toLowerCase().trim();

      const matchSearch =
        !showSearch ||
        !query ||
        item.name.toLowerCase().includes(query.toLowerCase());

      return matchCategory && matchSubCategory && matchSearch;
    });

    if (sortType === "low-high") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    }

    if (sortType === "high-low") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, category, subCategory, sortType, showSearch, search]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t ">
      {/* Filter Options */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex items-center right-0 cursor-pointer gap-2"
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
                checked={category.includes("Men")}
                onChange={toggleCategory}
                value={"Men"}
              />{" "}
              Men
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                checked={category.includes("Women")}
                type="checkbox"
                onChange={toggleCategory}
                value={"Women"}
              />{" "}
              Women
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                checked={category.includes("Kids")}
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
                checked={subCategory.includes("Topwear")}
                type="checkbox"
                onChange={toggleSubCategory}
                value={"Topwear"}
              />{" "}
              Top wear
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                checked={subCategory.includes("Bottomwear")}
                type="checkbox"
                onChange={toggleSubCategory}
                value={"Bottomwear"}
              />{" "}
              Bottom wear
            </p>
            <p className="flex gap-2">
              <input
                className="w-3"
                checked={subCategory.includes("Winterwear")}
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

          <select
            className="border-2 border-gray-300 text-sm px-2"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* Map Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filteredProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              name={item.name}
              item={item}
              price={item.price}
              image={item.image?.[0]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
