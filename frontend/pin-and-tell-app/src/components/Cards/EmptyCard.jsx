import React from "react";

const EmptyCard = ({ imgSrc, message }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <div className="bg-cyan-100/50 rounded-full p-6 animate-bounce">
        <img src={imgSrc} alt="No notes" className="w-28 h-28 object-contain" />
      </div>
      <p className="w-2/3 text-sm font-medium text-cyan-800 text-center leading-7 mt-5">
        {message}
      </p>
    </div>
  );
};

export default EmptyCard;
