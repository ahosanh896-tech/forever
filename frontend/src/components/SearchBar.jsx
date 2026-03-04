import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Close, Search } from "../Icon";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  const location = useLocation();

  const visible = location.pathname === "/collection" && showSearch;

  if (!visible) return null;

  return (
    <div className="border-t border-b bg-gray-50 text-center">
      <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none bg-inherit text-sm placeholder:font-semibold placeholder:text-gray-400"
          type="text"
          placeholder="Search"
        />
        <Search className="w-4" />
      </div>

      <Close
        onClick={() => setShowSearch(false)}
        className="inline w-4 cursor-pointer text-gray-800"
      />
    </div>
  );
};

export default SearchBar;
