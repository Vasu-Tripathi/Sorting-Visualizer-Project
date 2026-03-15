import React from 'react';
import { Play, RefreshCw } from 'lucide-react'; // lucide provides us with icons (the reverse icon for generate array and the play icon for start sorting)

const ControlPanel = ({ 
  generateArray, 
  handleSort, 
  sorting, 
  algorithm, 
  setAlgorithm, 
  speed, 
  setSpeed,
  arrayLength 
}) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-slate-700 mb-6">
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-3">
          <button
            onClick={generateArray}
            disabled={sorting}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
          >
            <RefreshCw size={18} />
            Generate Array
          </button>
          
          <button
            onClick={handleSort}
            disabled={sorting || arrayLength === 0}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-emerald-500/50"
          >
            <Play size={18} />
            Start Sorting
          </button>
        </div>
        
        <div className="flex gap-4 items-center flex-wrap">
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Algorithm</label>

            <select // the drop down selection of algorithms
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value)}
              disabled={sorting}
              className="px-4 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              <option value="bubble">Bubble Sort</option>
              <option value="selection">Selection Sort</option>
              <option value="merge">Merge Sort</option>
              <option value="quick">Quick Sort</option>
            </select>
          </div>
          
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Speed</label>
            <input
              type="range"
              min="1"
              max="100"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              disabled={sorting}
              className="w-32 accent-blue-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
