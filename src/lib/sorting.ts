export interface SortFrame {
  values: number[];
  active: number[];
  label: string;
}
export const initialValues = [8, 3, 6, 2, 7, 1, 5, 4];
export function mergeSortFrames(input: readonly number[]): SortFrame[] {
  const values = [...input];
  const frames: SortFrame[] = [
    { values: [...values], active: [], label: "Unsorted input" },
  ];
  function sort(start: number, end: number) {
    if (end - start <= 1) return;
    const mid = Math.floor((start + end) / 2);
    frames.push({
      values: [...values],
      active: Array.from({ length: end - start }, (_, i) => start + i),
      label: `Divide positions ${start + 1}–${end} into ${mid - start} + ${end - mid}`,
    });
    sort(start, mid);
    sort(mid, end);
    const left = values.slice(start, mid),
      right = values.slice(mid, end);
    let i = 0,
      j = 0,
      k = start;
    while (i < left.length || j < right.length) {
      values[k++] =
        j >= right.length || (i < left.length && left[i] <= right[j])
          ? left[i++]
          : right[j++];
    }
    frames.push({
      values: [...values],
      active: Array.from({ length: end - start }, (_, n) => start + n),
      label: `Merge sorted groups at positions ${start + 1}–${end}`,
    });
  }
  sort(0, values.length);
  frames.push({
    values: [...values],
    active: [],
    label: "Complete · values in ascending order",
  });
  return frames;
}
