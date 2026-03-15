# Sorting Algorithm Visualizer by Vasu Tripathi

A beautiful React application that visualizes different sorting algorithms in real-time, built with Vite for blazing fast development.
Project by Vasu Tripathi
CSS (visuals) via tailwind using Claude

## Features

- **Multiple Sorting Algorithms**: Bubble Sort, Selection Sort, Merge Sort, and Quick Sort
- **Visual Feedback**: Color-coded bars showing sorting progress
- **Adjustable Speed**: Control the animation speed with a slider
- **Responsive Design**: Modern dark-themed UI with smooth animations
- **Fast Development**: Built with Vite for instant HMR (Hot Module Replacement)

## Project Structure

```
sorting-visualizer/
├── src/
│   ├── components/
│   │   ├── ArrayBar.jsx         # Individual bar component
│   │   ├── ArrayContainer.jsx   # Container for all bars
│   │   ├── ControlPanel.jsx     # Controls (buttons, selects)
│   │   └── Legend.jsx           # Color legend
│   ├── utils/
│   │   └── sortingAlgorithms.js # All sorting algorithm implementations
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Tailwind CSS setup
├── index.html                   # HTML entry point
├── package.json
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── README.md
```

This project uses **Vite**

## Installation

1. Install dependencies:

```bash
npm install
```

## Running the Application

Development mode:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

The development server will start at `http://localhost:5173`

## How to Use

1. Click **Generate Array** to create a random array of values
2. Select a sorting algorithm from the dropdown
3. Adjust the speed slider to control animation speed
4. Click **Start Sorting** to watch the algorithm visualize

## Color Legend

- **Blue**: Unsorted elements
- **Red**: Elements being compared
- **Green**: Sorted elements

## Technologies Used

- React 18
- Vite 5
- Tailwind CSS 3
- Lucide React (icons)
- PostCSS & Autoprefixer

## Components Breakdown

### App.jsx

Main component managing state and orchestrating the visualization

### ControlPanel.jsx

Handles user inputs (generate array, start sorting, algorithm selection, speed control)

### ArrayContainer.jsx

Renders the array visualization area

### ArrayBar.jsx

Individual bar representing a single array element

### Legend.jsx

Color legend explaining the visualization states

### sortingAlgorithms.js

Contains implementations of all sorting algorithms:

- Bubble Sort - O(n²) time complexity
- Selection Sort - O(n²) time complexity
- Merge Sort - O(n log n) time complexity
- Quick Sort - O(n log n) average time complexity

## Performance

Vite provides:

- Instant server start (no bundling in development)
- Lightning-fast HMR that stays fast regardless of app size
- Optimized production builds with Rollup
- Native ES modules support

## No Security Vulnerabilities! 🎉
