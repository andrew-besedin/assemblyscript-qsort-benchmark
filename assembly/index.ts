// The entry file of your WebAssembly module.

// class ArrBounds {
//   start: i32 = 0;
//   end: i32 = 0;
// }

export function qsort(array: Int32Array): Int32Array {
  const stack: Array<i32> = new Array<i32>(array.length * 6); // 
  let sp = 0; // stack pointer

  // Push initial bounds
  stack[sp++] = 0;
  stack[sp++] = array.length - 1;


  while (sp > 0) {
    const end = stack[--sp];
    const start = stack[--sp];

    if (start < end) {
      const pivotId = end;
      const pivot = array[pivotId];

      let currSwapId = start;
      for (let i = start; i < end; i++) {
        if (array[i] <= pivot) {
          const temp = array[i];
          array[i] = array[currSwapId];
          array[currSwapId] = temp;
          currSwapId++;
        }
      }

      array[pivotId] = array[currSwapId];
      array[currSwapId] = pivot;

      
      if (currSwapId - 1 > start) {
        // Push left
        stack[sp++] = start;
        stack[sp++] = currSwapId - 1;
      }

      if (currSwapId + 1 < end) {
        // Push right
        stack[sp++] = currSwapId + 1;
        stack[sp++] = end;
      }
    }
  }

  return array;
}

export function garbageCollect(): void {
  // This function is intentionally left empty.
  // It is used to trigger garbage collection in AssemblyScript.
  // The actual garbage collection is handled by the AssemblyScript runtime.
  __collect();
}