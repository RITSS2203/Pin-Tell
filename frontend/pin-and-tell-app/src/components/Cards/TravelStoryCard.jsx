import React from "react";
import { FaHeart } from "react-icons/fa6";
import { GrMapLocation } from "react-icons/gr";
import moment from "moment";

const TravelStoryCard = ({
  imageUrl,
  title,
  story,
  date,
  visitedLocation,
  isFavourite,
  onClick,
  onFavouriteClick,
}) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer relative">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-56 object-cover rounded-t-xl"
        onClick={onClick}
      />

      <button
        className="w-10 h-10 flex items-center justify-center bg-white/70 rounded-full border border-white/50 absolute top-3 right-3 shadow-sm hover:bg-red-500 hover:text-white transition-colors duration-200"
        onClick={onFavouriteClick}
      >
        <FaHeart
          className={`text-lg ${
            isFavourite ? "text-red-500" : "text-gray-400"
          }`}
        />
      </button>

      <div className="p-4" onClick={onClick}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex-1">
            <h6 className="text-sm font-semibold text-cyan-800">{title}</h6>
            <span className="text-xs text-slate-500">
              {date ? moment(date).format("Do MMM YYYY") : "-"}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 line-clamp-3">
          {story?.slice(0, 60)}
        </p>
        <div className="inline-flex items-center gap-2 text-[13px] text-cyan-700 bg-cyan-100 rounded-full mt-3 px-3 py-1 shadow-sm">
          <GrMapLocation className="text-sm" />
          {visitedLocation.map((item, index) =>
            visitedLocation.length == index + 1 ? `${item}` : `${item},`
          )}
        </div>
      </div>
    </div>
  );
};

export default TravelStoryCard;
