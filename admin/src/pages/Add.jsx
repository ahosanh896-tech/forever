import React from "react";
import { Upload } from "../Icon";

const Add = () => {
  return (
    <div>
      <form className="flex flex-col w-full items-start gap-3">
        <div>
          <p className="mb-2">Upload Image</p>
          {/* Upload section */}
          <div className="flex gap-2">
            <label
              htmlFor="image1"
              className="w-[80px] h-[80px] border border-dotted rounded-md flex flex-col items-center justify-center text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-500 transition-all duration-500 cursor-pointer"
            >
              <Upload className="w-6 h-6" />
              <p className="text-md">Upload</p>
              <input type="file" id="image1" hidden />
            </label>
            <label
              htmlFor="image1"
              className="w-[80px] h-[80px] border border-dotted rounded-md flex flex-col items-center justify-center text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-500 transition-all duration-500 cursor-pointer"
            >
              <Upload className="w-6 h-6" />
              <p className="text-md">Upload</p>
              <input type="file" id="image1" hidden />
            </label>
            <label
              htmlFor="image1"
              className="w-[80px] h-[80px] border border-dotted rounded-md flex flex-col items-center justify-center text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-500 transition-all duration-500 cursor-pointer"
            >
              <Upload className="w-6 h-6" />
              <p className="text-md">Upload</p>
              <input type="file" id="image1" hidden />
            </label>
            <label
              htmlFor="image1"
              className="w-[80px] h-[80px] border border-dotted rounded-md flex flex-col items-center justify-center text-gray-500 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-500 transition-all duration-500 cursor-pointer"
            >
              <Upload className="w-6 h-6" />
              <p className="text-md">Upload</p>
              <input type="file" id="image1" hidden />
            </label>
          </div>
        </div>
        {/* Upload section end */}

        <div className="w-full">
          <p className="mb-2">Product name</p>
          <input
            className="w-full max-w-[500px] px-3 py-2"
            type="text"
            placeholder="Type here"
            required
          />
        </div>
        <div className="w-full">
          <p className="mb-2">Product description</p>
          <textarea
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
            <select className="w-full px-3 py-2">
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div>
            <p className="mb-2">Sub category</p>
            <select className="w-full px-3 py-2">
              <option value="Top wear">Top wear</option>
              <option value="Women">Botton wear</option>
              <option value="Kids">Winter wear</option>
            </select>
          </div>
          <div>
            <p className="mb-2">Product Price</p>
            <input
              className="w-full px-3 py-2 sm:w-[120px]"
              type="Number"
              placeholder="25"
            />
          </div>
        </div>

        {/* Size section */}
        <div>
          <p className="mb-2">Product Sizes</p>
          <div className="flex gap-3">
            <div>
              <p className="bg-slate-200 px-3 py-1 cursor-pointer">S</p>
            </div>

            <div>
              <p className="bg-slate-200 px-3 py-1 cursor-pointer">M</p>
            </div>
            <div>
              <p className="bg-slate-200 px-3 py-1 cursor-pointer">L</p>
            </div>
            <div>
              <p className="bg-slate-200 px-3 py-1 cursor-pointer">XL</p>
            </div>
            <div>
              <p className="bg-slate-200 px-3 py-1 cursor-pointer">XXL</p>
            </div>
          </div>
        </div>

        {/* bestSeller section */}
        <div className=" flex gap-2 mt-2">
          <input type="checkbox" id="bestseller" />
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
