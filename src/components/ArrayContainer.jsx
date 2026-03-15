import React from "react";
import ArrayBar from "./ArrayBar.jsx";

const ArrayContainer = ({ array, comparing, sorted, maxValue }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-slate-700">
      <div className="flex items-end justify-center gap-1 h-96">
        {array.map((value, index) => (
          <ArrayBar
            key={index}
            value={value}
            maxValue={maxValue}
            index={index}
            comparing={comparing}
            sorted={sorted}
          />
        ))}
      </div>
    </div>
  );
};

export default ArrayContainer;
