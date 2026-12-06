import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {setQuery} from "../redux/features/searchSlice";
const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(searchTerm));
    setSearchTerm("");
  };
  return (
    <div>
      <form
        className="flex gap-5 bg-gray-900 p-10"
        onSubmit={(e) => handleSubmit(e)}
      >
        <input
          className="w-full border-2 px-4 py-2 text-xl  rounded outline-none"
          type="text"
          required
          placeholder="Search anything..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          className="active:scale-95 border-2 px-4 py-2 text-xl  rounded outline-none cursor-pointer require"
          type="submit"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
