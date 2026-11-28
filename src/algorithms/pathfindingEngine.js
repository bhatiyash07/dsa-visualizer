export function generateBfsFrames(grid, start, target) {
  const rows = grid.length;
  const cols = grid[0].length;
  const key = (r, c) => `${r},${c}`;
  const visited = new Set([key(start.row, start.col)]);
  const parent = new Map();
  const queue = [start];
  const frames = [];
  const directions = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ];

  while (queue.length > 0) {
    const current = queue.shift();
    const currKey = key(current.row, current.col);

    frames.push({
      current,
      visited: Array.from(visited),
      frontier: queue.map((cell) => ({ ...cell })),
      path: [],
      visitedCount: visited.size,
      description: `Visiting cell (${current.row}, ${current.col}) using FIFO queue.`,
    });

    if (current.row === target.row && current.col === target.col) {
      const path = [];
      let traceKey = currKey;
      while (traceKey) {
        const [r, c] = traceKey.split(",").map(Number);
        path.unshift({ row: r, col: c });
        traceKey = parent.get(traceKey);
      }
      frames.push({
        current,
        visited: Array.from(visited),
        frontier: [],
        path,
        visitedCount: visited.size,
        description: `Target reached! Shortest unweighted path length: ${path.length - 1}.`,
      });
      return frames;
    }

    for (const [dr, dc] of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      const nextKey = key(nr, nc);

      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !grid[nr][nc].isWall &&
        !visited.has(nextKey)
      ) {
        visited.add(nextKey);
        parent.set(nextKey, currKey);
        queue.push({ row: nr, col: nc });
      }
    }
  }

  frames.push({
    current: null,
    visited: Array.from(visited),
    frontier: [],
    path: [],
    visitedCount: visited.size,
    description: "Target unreachable; queue is empty.",
  });

  return frames;
}