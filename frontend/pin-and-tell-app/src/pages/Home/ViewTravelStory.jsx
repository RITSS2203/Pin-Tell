import moment from "moment";
import React from "react";
import { GrMapLocation } from "react-icons/gr";
import { MdClose, MdDeleteOutline, MdUpdate } from "react-icons/md";

const ViewTravelStory = ({
  storyInfo,
  onClose,
  onEditClick,
  onDeleteClick,
}) => {
  return (
    <div className="relative p-4 bg-white rounded-lg shadow-md">
      <div className=" flex items-center justify-end mb-4">
        <div className="flex items-center gap-2 bg-cyan-50 p-2 rounded-lg shadow-sm">
          <button
            className="flex items-center gap-2 px-3 py-1 text-sm text-cyan-700 border border-cyan-300 rounded-lg hover:bg-cyan-500 hover:text-white transition"
            onClick={onEditClick}
          >
            <MdUpdate className="text-lg" />
            UPDATED STORY
          </button>

          <button
            className="flex items-center gap-2 px-3 py-1 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-500 hover:text-white transition"
            onClick={onDeleteClick}
          >
            <MdDeleteOutline className="text-lg" />
            DELETE
          </button>

          <button
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition"
            onClick={onClose}
          >
            <MdClose className="text-xl text-slate-400" />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-slate-900">
          {storyInfo && storyInfo.title}
        </h1>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-slate-500">
            {storyInfo && moment(storyInfo.visitedDate).format("Do MMM YYYY")}
          </span>

          <div className="inline-flex items-center gap-2 text-[13px] text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full border border-cyan-200">
            <GrMapLocation className="text-sm" />
            {storyInfo &&
              storyInfo.visitedLocation.map((item, index) =>
                storyInfo.visitedLocation.length == index + 1
                  ? `${item}`
                  : `${item},`
              )}
          </div>
        </div>

        <img
          src={storyInfo && storyInfo.imageUrl}
          alt="Selected"
          className="w-full h-[300px] object-cover rounded-lg shadow-sm"
        />

        <div className="mt-4">
          <p className="text-sm text-slate-800 leading-6 text-justify whitespace-pre-line">
            {storyInfo.story}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ViewTravelStory;
