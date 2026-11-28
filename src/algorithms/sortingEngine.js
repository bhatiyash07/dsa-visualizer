export function generateBubbleSortFrames(initialArray) {
  const arr = [...initialArray];
  const frames = [];
  const sortedSet = new Set();
  let comparisons = 0;
  let swaps = 0;

  frames.push({
    array: [...arr],
    activeIndices: [],
    swappedIndices: [],
    sortedIndices: [],
    comparisons,
    swaps,
    description: "Initial array state before starting Bubble Sort.",
  });

  for (let i = 0; i < arr.length - 1; i++) {
    let swappedInPass = false;

    for (let j = 0; j < arr.length - i - 1; j++) {
      comparisons += 1;
      frames.push({
        array: [...arr],
        activeIndices: [j, j + 1],
        swappedIndices: [],
        sortedIndices: Array.from(sortedSet),
        comparisons,
        swaps,
        description: `Comparing index ${j} (${arr[j]}) and index ${j + 1} (${arr[j + 1]}).`,
      });

      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
        swaps += 1;
        swappedInPass = true;

        frames.push({
          array: [...arr],
          activeIndices: [],
          swappedIndices: [j, j + 1],
          sortedIndices: Array.from(sortedSet),
          comparisons,
          swaps,
          description: `Swapped ${arr[j + 1]} and ${arr[j]} because ${arr[j + 1]} > ${arr[j]}.`,
        });
      }
    }

    sortedSet.add(arr.length - 1 - i);
    if (!swappedInPass) {
      for (let k = 0; k <= arr.length - 1 - i; k++) {
        sortedSet.add(k);
      }
      frames.push({
        array: [...arr],
        activeIndices: [],
        swappedIndices: [],
        sortedIndices: Array.from(sortedSet),
        comparisons,
        swaps,
        description: "No swaps in this pass; remaining prefix is already sorted.",
      });
      break;
    }
  }

  frames.push({
    array: [...arr],
    activeIndices: [],
    swappedIndices: [],
    sortedIndices: arr.map((_, idx) => idx),
    comparisons,
    swaps,
    description: "Sorting complete.",
  });

  return frames;
}