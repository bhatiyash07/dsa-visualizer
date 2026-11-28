import React, { useCallback, useEffect, useRef, useState } from "react";
import { generateBubbleSortFrames } from "./algorithms/sortingEngine";
import { generateBfsFrames } from "./algorithms/pathfindingEngine";
import { BinarySearchTree } from "./algorithms/bstEngine";
import "./App.css";

const COMPLEXITY_INFO = {
  bubble: {
    name: "Bubble Sort",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  },
  bfs: {
    name: "Breadth-First Search (BFS)",
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
    space: "O(V)",
  },
  bst: {
    name: "Binary Search Tree",
    best: "O(log n)",
    average: "O(log n)",
    worst: "O(n)",
    space: "O(n)",
  },
};

function createRandomArray(size = 16) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10);
}

function createGrid(rows = 10, cols = 16) {
  return Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => ({
      row: r,
      col: c,
      isWall: false,
    }))
  );
}

export default function App() {
  const [moduleTab, setModuleTab] = useState("sorting");
  const [arrayData, setArrayData] = useState(() => createRandomArray(16));
  const [sortFrames, setSortFrames] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(140);

  const [grid, setGrid] = useState(() => createGrid(10, 16));
  const startNode = { row: 0, col: 0 };
  const targetNode = { row: 9, col: 15 };
  const [gridFrames, setGridFrames] = useState([]);

  const bstRef = useRef(new BinarySearchTree());
  const [bstInput, setBstInput] = useState("45");
  const [bstFrames, setBstFrames] = useState([]);

  const timerRef = useRef(null);

  const activeFrames =
    moduleTab === "sorting"
      ? sortFrames
      : moduleTab === "pathfinding"
      ? gridFrames
      : bstFrames;

  const currentFrame = activeFrames[stepIndex] || null;

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleStepForward = useCallback(() => {
    setStepIndex((prev) => {
      if (prev < activeFrames.length - 1) {
        return prev + 1;
      }
      setIsPlaying(false);
      return prev;
    });
  }, [activeFrames.length]);

  useEffect(() => {
    if (!isPlaying || activeFrames.length === 0) {
      clearTimer();
      return undefined;
    }
    if (stepIndex >= activeFrames.length - 1) {
      setIsPlaying(false);
      return undefined;
    }
    timerRef.current = window.setTimeout(handleStepForward, speedMs);
    return clearTimer;
  }, [isPlaying, stepIndex, activeFrames.length, speedMs, handleStepForward]);

  const startSorting = () => {
    clearTimer();
    const frames = generateBubbleSortFrames(arrayData);
    setSortFrames(frames);
    setStepIndex(0);
    setIsPlaying(true);
  };

  const handleRandomizeArray = () => {
    clearTimer();
    setIsPlaying(false);
    const nextArr = createRandomArray(16);
    setArrayData(nextArr);
    setSortFrames([]);
    setStepIndex(0);
  };

  const toggleWall = (r, c) => {
    if (
      (r === startNode.row && c === startNode.col) ||
      (r === targetNode.row && c === targetNode.col)
    ) {
      return;
    }
    setGrid((prev) =>
      prev.map((rowArr, rIdx) =>
        rowArr.map((cell, cIdx) =>
          rIdx === r && cIdx === c ? { ...cell, isWall: !cell.isWall } : cell
        )
      )
    );
  };

  const runBfs = () => {
    clearTimer();
    const frames = generateBfsFrames(grid, startNode, targetNode);
    setGridFrames(frames);
    setStepIndex(0);
    setIsPlaying(true);
  };

  const handleBstInsert = (e) => {
    e.preventDefault();
    clearTimer();
    const { frames } = bstRef.current.insertWithFrames(bstInput);
    setBstFrames(frames);
    setStepIndex(0);
    setIsPlaying(true);
  };

  const handleBstTraverse = (order) => {
    clearTimer();
    const frames = bstRef.current.traverseWithFrames(order);
    setBstFrames(frames);
    setStepIndex(0);
    setIsPlaying(true);
  };

  const displayedArray =
    moduleTab === "sorting" && currentFrame?.array ? currentFrame.array : arrayData;
  const maxBarValue = Math.max(...displayedArray, 100);
  const meta = COMPLEXITY_INFO[moduleTab === "sorting" ? "bubble" : moduleTab === "pathfinding" ? "bfs" : "bst"];

  return (
    <div className="app-shell">
      <header className="top-nav">
        <h1>Interactive DSA Visualizer Using ReactJS</h1>
        <div className="tab-group">
          <button
            type="button"
            className={moduleTab === "sorting" ? "active" : ""}
            onClick={() => {
              clearTimer();
              setIsPlaying(false);
              setStepIndex(0);
              setModuleTab("sorting");
            }}
          >
            Sorting
          </button>
          <button
            type="button"
            className={moduleTab === "pathfinding" ? "active" : ""}
            onClick={() => {
              clearTimer();
              setIsPlaying(false);
              setStepIndex(0);
              setModuleTab("pathfinding");
            }}
          >
            Pathfinding
          </button>
          <button
            type="button"
            className={moduleTab === "bst" ? "active" : ""}
            onClick={() => {
              clearTimer();
              setIsPlaying(false);
              setStepIndex(0);
              setModuleTab("bst");
            }}
          >
            BST Sandbox
          </button>
        </div>
      </header>

      <section className="controls-bar">
        <label>
          Speed ({speedMs} ms):
          <input
            type="range"
            min="40"
            max="600"
            step="20"
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
          />
        </label>

        <button type="button" onClick={() => setIsPlaying((p) => !p)} disabled={activeFrames.length === 0}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={handleStepForward} disabled={activeFrames.length === 0 || stepIndex >= activeFrames.length - 1}>
          Step Forward
        </button>
        <button
          type="button"
          onClick={() => {
            clearTimer();
            setIsPlaying(false);
            setStepIndex(0);
          }}
          disabled={activeFrames.length === 0}
        >
          Reset Step
        </button>
      </section>

      <main className="workspace">
        {moduleTab === "sorting" && (
          <div className="panel">
            <div className="module-actions">
              <button type="button" onClick={handleRandomizeArray}>New Random Array</button>
              <button type="button" onClick={startSorting}>Run Bubble Sort</button>
            </div>
            <div className="bars-stage">
              {displayedArray.map((val, idx) => {
                const isComparing = currentFrame?.activeIndices?.includes(idx);
                const isSwapped = currentFrame?.swappedIndices?.includes(idx);
                const isSorted = currentFrame?.sortedIndices?.includes(idx);
                let barClass = "bar";
                if (isSwapped) barClass += " bar-swap";
                else if (isComparing) barClass += " bar-compare";
                else if (isSorted) barClass += " bar-sorted";

                return (
                  <div key={idx} className="bar-item">
                    <div
                      className={barClass}
                      style={{ height: `${Math.round((val / maxBarValue) * 220)}px` }}
                    />
                    <span>{val}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {moduleTab === "pathfinding" && (
          <div className="panel">
            <div className="module-actions">
              <button type="button" onClick={() => setGrid(createGrid(10, 16))}>Clear Grid</button>
              <button type="button" onClick={runBfs}>Run BFS</button>
            </div>
            <div className="grid-stage">
              {grid.map((rowArr, r) => (
                <div key={r} className="grid-row">
                  {rowArr.map((cell, c) => {
                    const coordKey = `${r},${c}`;
                    const isStart = r === startNode.row && c === startNode.col;
                    const isTarget = r === targetNode.row && c === targetNode.col;
                    const isVisited = currentFrame?.visited?.includes(coordKey);
                    const isPath = currentFrame?.path?.some((p) => p.row === r && p.col === c);

                    let cellClass = "grid-cell";
                    if (isStart) cellClass += " cell-start";
                    else if (isTarget) cellClass += " cell-target";
                    else if (cell.isWall) cellClass += " cell-wall";
                    else if (isPath) cellClass += " cell-path";
                    else if (isVisited) cellClass += " cell-visited";

                    return (
                      <button
                        key={c}
                        type="button"
                        className={cellClass}
                        onClick={() => toggleWall(r, c)}
                        aria-label={`Row ${r}, Col ${c}`}
                      >
                        {isStart ? "S" : isTarget ? "T" : ""}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {moduleTab === "bst" && (
          <div className="panel">
            <form className="module-actions" onSubmit={handleBstInsert}>
              <input
                type="number"
                value={bstInput}
                onChange={(e) => setBstInput(e.target.value)}
                placeholder="Node value"
              />
              <button type="submit">Insert Node</button>
              <button type="button" onClick={() => handleBstTraverse("inorder")}>In-Order</button>
              <button type="button" onClick={() => handleBstTraverse("preorder")}>Pre-Order</button>
              <button type="button" onClick={() => handleBstTraverse("postorder")}>Post-Order</button>
            </form>
            <div className="bst-summary">
              <p>
                <strong>Active Node:</strong> {currentFrame?.activeValue ?? "None"}
              </p>
              <p>
                <strong>Visited / Traversal Sequence:</strong>{" "}
                {currentFrame?.visitedOrder?.length ? currentFrame.visitedOrder.join(" -> ") : "None yet"}
              </p>
            </div>
          </div>
        )}

        <aside className="telemetry-card">
          <h2>Execution & Complexity Telemetry</h2>
          <p><strong>Module:</strong> {meta.name}</p>
          <p><strong>Best / Avg / Worst Time:</strong> {meta.best} / {meta.average} / {meta.worst}</p>
          <p><strong>Auxiliary Space:</strong> {meta.space}</p>
          <p>
            <strong>Step:</strong>{" "}
            {activeFrames.length > 0 ? `${stepIndex + 1} / ${activeFrames.length}` : "0 / 0"}
          </p>
          {typeof currentFrame?.comparisons === "number" && (
            <p><strong>Comparisons / Swaps:</strong> {currentFrame.comparisons} / {currentFrame.swaps}</p>
          )}
          {typeof currentFrame?.visitedCount === "number" && (
            <p><strong>Visited Cells:</strong> {currentFrame.visitedCount}</p>
          )}
          <p className="step-desc">
            <strong>Status:</strong> {currentFrame?.description || "Select an operation and run to begin visualization."}
          </p>
        </aside>
      </main>
    </div>
  );
}