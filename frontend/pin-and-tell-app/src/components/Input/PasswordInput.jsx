import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const PasswordInput = ({ value, onChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  return (
    <div className="flex items-center bg-cyan-600/5 px-5 rounded mb-3">
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder || "Password"}
        type={isShowPassword ? "text" : "password"}
        className="w-full text-sm bg-transparent py-3 mr-3 rounded outline-none"
      />

      <button
        type="button"
        onClick={toggleShowPassword}
        className="p-1 flex items-center justify-center"
      >
        {isShowPassword ? (
          <FaRegEye size={20} className="text-primary" />
        ) : (
          <FaRegEyeSlash size={20} className="text-slate-400" />
        )}
      </button>
    </div>
  );
};

export default PasswordInput;
