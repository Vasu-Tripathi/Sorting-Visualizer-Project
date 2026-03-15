import React from "react";

const ArrayBar = ({ value, maxValue, index, comparing, sorted }) => {
  const getBarColor = () => {
    if (sorted.includes(index)) return "bg-emerald-500"; // if the element is sorted then its color should be green
    if (comparing.includes(index)) return "bg-rose-500"; // if the element is currently being compared it should be red color
    return "bg-blue-500"; // default color
  };

  return (
    <div
      className={`${getBarColor()} transition-all duration-200 rounded-t-sm`}
      style={{
        height: `${(value / maxValue) * 100}%`,
        width: `calc(100% / 50)`, // full container width divided by 50 bars
      }}
    />
  );
};

export default ArrayBar;

// we use js for calculating height as it changes dynamically using
// but we use calc for finding width as its the same for all bars
// note that this program assumes u use 50 as the array size, it obviously also works with other sizes but looks the best with 50
