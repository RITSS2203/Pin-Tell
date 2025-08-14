import React from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {
  return (
    <div className="w-80 flex items-center px-4 bg-[var(--color-primary-light)] border border-[var(--color-primary)] rounded-md shadow-sm">
      <input
        type="text"
        placeholder="Serach notes"
        className="w-full text-xs bg-transparent py-[11px] outline-none text-[var(--color-dark)] placeholder:text-[var(--color-dark)]/50"
        value={value}
        onChange={onChange}
      />

      {value && (
        <IoMdClose
          className="text-lg text-[var(--color-dark)]/60 cursor-pointer hover:text-[var(--color-secondary)] mr-3"
          onClick={onClearSearch}
        />
      )}

      <FaMagnifyingGlass
        className="text-[var(--color-primary)] cursor-pointer hover:text-[var(--color-secondary)]"
        onClick={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
