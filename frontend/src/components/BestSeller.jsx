import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const BestSeller = () => {
  const { products } = useContext(ShopContext);

  const bestSeller = products?.filter((item) => item.bestseller).slice(0, 5);
  console.log({ bestSeller });
  console.log({ products });

  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text1={"BEST"} text2={"SELLERS"} />
        <p className="w-3/4 m-auto text-xs  sm:text-sm md:text-base text-gray-600">
          Explore our most loved products, chosen and trusted by our customers.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {bestSeller.map((item, index) => (
          <ProductItem
            key={index}
            item={item}
            image={item.image[0]}
            price={item.price}
            name={item.name}
          />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
