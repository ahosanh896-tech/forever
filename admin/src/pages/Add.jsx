import React, { useState } from "react";
import { Upload } from "../Icon";
import api from "../api/api";
import { toast } from "react-toastify";

const Add = () => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);

  const [sizes, setSizes] = useState([]);

  const images = [image1, image2, image3, image4];
  const setters = [setImage1, setImage2, setImage3, setImage4];

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await api.post("/api/product/add", formData);

      if (response.data.success) {
        toast.success(response.data.message);
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div>
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col w-full items-start gap-3"
      >
        <div>
          <p className="mb-2">Upload Image</p>
          {/* Upload section */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2   ">
            {[1, 2, 3, 4].map((num, index) => (
              <label
                key={num}
                htmlFor={`image${num}`}
                className={`w-[80px] h-[80px]    flex items-center justify-center cursor-pointer overflow-hidden hover:text-blue-500 ${images[index] ? "" : "border border-dotted rounded-md"}`}
              >
                {images[index] ? (
                  <img
                    src={URL.createObjectURL(images[index])}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-gray-500 hover:text-blue-500">
                    <Upload className="w-6 h-6" />
                    <p className="text-sm">Upload</p>
                  </div>
                )}

                <input
                  type="file"
                  hidden
                  id={`image${num}`}
                  onChange={(e) => setters[index](e.target.files?.[0])}
                />
              </label>
            ))}
          </div>
        </div>
        {/* Upload section end */}

        <div className="w-full">
          <p className="mb-2">Product name</p>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="w-full max-w-[500px] px-3 py-2 focus:outline-blue-500"
            type="text"
            placeholder="Type here"
            required
          />
        </div>
        <div className="w-full">
          <p className="mb-2">Product description</p>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className="w-full max-w-[500px] px-3 py-2"
            type="text"
            placeholder="Write content here"
            required
          />
        </div>

        {/* Product category , subCategory and price section */}
        <div className="flex flex-col sm:flex-row gap-2  w-full sm:gap-8">
          <div>
            <p className="mb-2">Product category</p>
            <select
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2"
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div>
            <p className="mb-2">Sub category</p>
            <select
              onChange={(e) => setSubCategory(e.target.value)}
              className="w-full px-3 py-2"
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
          <div>
            <p className="mb-2">Product Price</p>
            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2 sm:w-[120px]"
              type="number"
              placeholder="25"
            />
          </div>
        </div>

        {/* Size section */}
        <div>
          <p className="mb-2">Product Sizes</p>

          <div className="flex gap-3">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <p
                key={size}
                onClick={() =>
                  setSizes((prev) =>
                    prev.includes(size)
                      ? prev.filter((item) => item !== size)
                      : [...prev, size],
                  )
                }
                className={`${sizes.includes(size) ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer rounded`}
              >
                {size}
              </p>
            ))}
          </div>
        </div>
        {/* bestSeller section */}
        <div className=" flex gap-2 mt-2">
          <input
            onChange={() => setBestseller((prev) => !prev)}
            checked={bestseller}
            type="checkbox"
            id="bestseller"
          />
          <label className="cursor-pointer" htmlFor="bestseller">
            Add to bestseller
          </label>
        </div>

        <button className="w-28 py-3 mt-4 bg-black text-white" type="submit">
          ADD
        </button>
      </form>
    </div>
  );
};

export default Add;
