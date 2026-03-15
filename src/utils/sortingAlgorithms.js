const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const bubbleSort = async (
  array,
  setArray,
  setComparing,
  setSorted,
  sorting,
  speed,
) => {
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (!sorting.current) return;

      setComparing([j, j + 1]);
      await sleep(101 - speed); // Pause for animation

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; // swapping
        setArray([...arr]);
      }
    }
    setSorted((prev) => [...prev, n - 1 - i]); // mark as sorted
  }
  setSorted(Array.from({ length: n }, (_, i) => i)); // fully sorted now
  setComparing([]);
};

export const selectionSort = async (
  array,
  setArray,
  setComparing,
  setSorted,
  sorting,
  speed,
) => {
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    if (!sorting.current) return;

    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (!sorting.current) return;

      setComparing([minIdx, j]);
      await sleep(101 - speed);

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      setArray([...arr]);
    }
    setSorted((prev) => [...prev, i]);
  }
  setSorted(Array.from({ length: n }, (_, i) => i));
  setComparing([]);
};

export const mergeSort = async (
  array,
  setArray,
  setComparing,
  setSorted,
  sorting,
  speed,
) => {
  const arr = [...array];
  await mergeSortHelper(
    arr,
    0,
    arr.length - 1,
    setArray,
    setComparing,
    sorting,
    speed,
  );
  setSorted(Array.from({ length: arr.length }, (_, i) => i));
  setComparing([]);
};

const mergeSortHelper = async (
  arr,
  left,
  right,
  setArray,
  setComparing,
  sorting,
  speed,
) => {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);
  await mergeSortHelper(arr, left, mid, setArray, setComparing, sorting, speed);
  await mergeSortHelper(
    arr,
    mid + 1,
    right,
    setArray,
    setComparing,
    sorting,
    speed,
  );
  await merge(arr, left, mid, right, setArray, setComparing, sorting, speed);
};

const merge = async (
  arr,
  left,
  mid,
  right,
  setArray,
  setComparing,
  sorting,
  speed,
) => {
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);

  let i = 0,
    j = 0,
    k = left;

  while (i < leftArr.length && j < rightArr.length) {
    if (!sorting.current) return;

    setComparing([left + i, mid + 1 + j]);
    await sleep(101 - speed);

    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i];
      i++;
    } else {
      arr[k] = rightArr[j];
      j++;
    }
    setArray([...arr]);
    k++;
  }

  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    setArray([...arr]);
    i++;
    k++;
  }

  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    setArray([...arr]);
    j++;
    k++;
  }
};

export const quickSort = async (
  array,
  setArray,
  setComparing,
  setSorted,
  sorting,
  speed,
) => {
  const arr = [...array];
  await quickSortHelper(
    arr,
    0,
    arr.length - 1,
    setArray,
    setComparing,
    sorting,
    speed,
  );
  setSorted(Array.from({ length: arr.length }, (_, i) => i));
  setComparing([]);
};

const quickSortHelper = async (
  arr,
  low,
  high,
  setArray,
  setComparing,
  sorting,
  speed,
) => {
  if (low < high) {
    const pi = await partition(
      arr,
      low,
      high,
      setArray,
      setComparing,
      sorting,
      speed,
    );
    await quickSortHelper(
      arr,
      low,
      pi - 1,
      setArray,
      setComparing,
      sorting,
      speed,
    );
    await quickSortHelper(
      arr,
      pi + 1,
      high,
      setArray,
      setComparing,
      sorting,
      speed,
    );
  }
};

const partition = async (
  arr,
  low,
  high,
  setArray,
  setComparing,
  sorting,
  speed,
) => {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (!sorting.current) return i + 1;

    setComparing([j, high]);
    await sleep(101 - speed);

    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      setArray([...arr]);
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  setArray([...arr]);
  return i + 1;
};
