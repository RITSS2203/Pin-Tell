import moment from "moment";
import React from "react";
import { MdOutlineClose } from "react-icons/md";

const FilterInfoTitle = ({ filterType, filterDates, onClear }) => {
  const DateRangeChip = ({ date }) => {
    const startDate = date?.from
      ? moment(date?.from).format("Do MMM YYYY")
      : "N/A";
    const endDate = date?.to ? moment(date?.to).format("Do MMM YYYY") : "N/A";

    return (
      <div className="flex items-center gap-2 bg-cyan-50 text-cyan-800 px-4 py-2 rounded-full shadow-sm">
        <p className="text-xs font-medium">
          {startDate} - {endDate}
        </p>

        <button
          onClick={onClear}
          className="text-cyan-600 hover:text-white hover:bg-cyan-600 rounded-full p-1 transition duration-200"
        >
          <MdOutlineClose size={18} />
        </button>
      </div>
    );
  };

  return (
    filterType && (
      <div className="mb-6 flex items-center gap-3">
        {filterType === "search" ? (
          <h3 className="text-lg font-semibold text-cyan-800">
            Serach Results
          </h3>
        ) : (
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-cyan-800">
              Travel Stories from
            </h3>
            <DateRangeChip date={filterDates} />
          </div>
        )}
      </div>
    )
  );
};

export default FilterInfoTitle;
