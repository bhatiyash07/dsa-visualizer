# Interactive DSA Visualizer Using ReactJS

An interactive, client-side Single-Page Application (SPA) built with **ReactJS** to visualize core Data Structures and Algorithms (DSA) through step-by-step state snapshots, playback controls, and real-time complexity telemetry.

Developed as a B.Tech Computer Science and Engineering mini-project / internship report project at **Uttaranchal Institute of Technology, Uttaranchal University, Dehradun**, building on training in **Basics of Data Structures and Algorithms** (Simplilearn SkillUp, Certificate Code: `10453618`) and **ReactJS for Beginners** (Simplilearn SkillUp, Certificate Code: `10453136`).

## Features

- **Sorting Visualizer:** Step-by-step animation of sorting routines with visual state indicators (comparing, swapping, and sorted elements), random array generation, and live comparison/swap counters.
- **Graph & Pathfinding Visualizer:** Interactive 2D grid with obstacle wall toggling, start/target nodes, Breadth-First Search (BFS) traversal, shortest-path reconstruction, and visited-node telemetry.
- **Binary Search Tree (BST) Sandbox:** Interactive node insertion and In-Order, Pre-Order, and Post-Order traversals with active node highlighting and traversal logs.
- **Playback & Telemetry Controls:** Play, Pause, Step Forward, Reset Step, adjustable animation speed (`ms`), step progress counter, and asymptotic time/space complexity reference.

## Getting Started
Prerequisites
Node.js (LTS recommended) and npm

A modern web browser (Chrome, Edge, or Firefox)

Installation and Running Locally
Clone the repository:

Bash
git clone [https://github.com/](https://github.com/)<your-username>/dsa-visualizer.git
Navigate into the project directory:

Bash
cd dsa-visualizer
Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Open the local URL shown in the terminal (typically http://localhost:5173) in your browser.

Author
Bhatiyash07


## Project Structure

```text
dsa-visualizer/
├── src/
│   ├── algorithms/
│   │   ├── bstEngine.js
│   │   ├── pathfindingEngine.js
│   │   └── sortingEngine.js
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md


