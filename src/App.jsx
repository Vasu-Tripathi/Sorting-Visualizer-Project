import React, { useState, useEffect, useRef } from "react";
import ControlPanel from "./components/ControlPanel.jsx";
import ArrayContainer from "./components/ArrayContainer.jsx";
import Legend from "./components/Legend.jsx";
import {
  bubbleSort,
  selectionSort,
  mergeSort,
  quickSort,
} from "./utils/sortingAlgorithms.js";

const ARRAY_SIZE = 100;
const MIN_VALUE = 5;
const MAX_VALUE = 100;

function App() {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false); // Is sorting happening right now? (true/false)
  const [algorithm, setAlgorithm] = useState("bubble");
  const [speed, setSpeed] = useState(50);
  const [comparing, setComparing] = useState([]); // Which bars are being compared right now?
  const [sorted, setSorted] = useState([]);
  const sortingRef = useRef(false);

  useEffect(() => {
    generateArray();
  }, []); // generate random array when the app first loads (on mount)

  const generateArray = () => {
    const newArray = [];
    for (let i = 0; i < ARRAY_SIZE; i++) {
      newArray.push(
        Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE, // just putting some random values
      );
    }
    setArray(newArray);
    setComparing([]);
    setSorted([]);
    setSorting(false);
    sortingRef.current = false;
  };

  const handleSort = async () => {
    setSorting(true); // sorting has started -> disable the buttons
    sortingRef.current = true; // allow sorting to proceed

    //reset comparisions and sorted bars
    setComparing([]);
    setSorted([]);

    switch (algorithm) {
      case "bubble":
        await bubbleSort(
          array,
          setArray,
          setComparing,
          setSorted,
          sortingRef,
          speed,
        ); // passing all these into the function
        break;
      case "selection":
        await selectionSort(
          array,
          setArray,
          setComparing,
          setSorted,
          sortingRef,
          speed,
        );
        break;
      case "merge":
        await mergeSort(
          array,
          setArray,
          setComparing,
          setSorted,
          sortingRef,
          speed,
        );
        break;
      case "quick":
        await quickSort(
          array,
          setArray,
          setComparing,
          setSorted,
          sortingRef,
          speed,
        );
        break;
      default:
        break;
    }

    setSorting(false);
    sortingRef.current = false;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Sorting Algorithm Visualizer
        </h1>

        <ControlPanel
          generateArray={generateArray}
          handleSort={handleSort}
          sorting={sorting}
          algorithm={algorithm}
          setAlgorithm={setAlgorithm}
          speed={speed}
          setSpeed={setSpeed}
          arrayLength={array.length}
        />

        <ArrayContainer
          array={array}
          comparing={comparing}
          sorted={sorted}
          maxValue={MAX_VALUE}
        />

        <Legend />
      </div>
    </div>
  );
}

export default App;
