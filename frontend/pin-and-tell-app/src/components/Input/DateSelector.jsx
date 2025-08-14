import moment from "moment";
import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import { MdClose, MdOutlineDateRange } from "react-icons/md";

const DateSelector = ({ date, setDate }) => {
  const [openDatePicker, setOpenDatePicker] = useState(false);

  return (
    <div className="relative">
      <button
        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-800 bg-cyan-100/50 hover:bg-cyan-200 rounded px-3 py-1 transition"
        onClick={() => {
          setOpenDatePicker(true);
        }}
      >
        <MdOutlineDateRange className="text-lg text-cyan-800" />
        {Date
          ? moment(date).format("Do MMM YYYY")
          : moment().format("Do MMM YYYY")}
      </button>

      {openDatePicker && (
        <div className="absolute z-20 mt-2 p-4 bg-cyan-50 rounded-lg shadow-lg border border-cyan-100">
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center bg-cyan-200 hover:bg-cyan-300 absolute top-2 right-2 transition"
            onClick={() => {
              setOpenDatePicker(false);
            }}
          >
            <MdClose className="text-xl text-cyan-800" />
          </button>

          <DayPicker
            className="my-date-picker top-4"
            captionLayout="dropdown-buttons"
            mode="single"
            selected={date}
            onSelect={setDate}
            pagedNavigation
          />
        </div>
      )}
    </div>
  );
};

export default DateSelector;
