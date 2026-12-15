// Pauses execution for the given number of milliseconds
let animationSpeed = 50;

function sleep() {
    return new Promise(resolve => setTimeout(resolve, 101 - animationSpeed));
}

// Bubble Sort with animation
async function bubbleSort(arr, onUpdate) {
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            // Highlight the two bars being compared
            onUpdate(j, j + 1, "compare")

            await sleep(150);

            // Swap if the left element is greater
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;

                // Update the visualization after swapping
                onUpdate(j, j + 1, "swap")

                await sleep(150);
            }
        }
    }

    // Remove highlighting after sorting
    onUpdate(-1, -1);
}

async function selectionSort(arr, onUpdate) {
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;

        for (let j = i + 1; j < n; j++) {
            onUpdate(minIndex, j, "compare")
            await sleep(100);

            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }

        // Swap the minimum element with the first unsorted element
        if (i != minIndex){
            let temp = arr[i];
            arr[i] = arr[minIndex];
            arr[minIndex] = temp;
        
            onUpdate(i, minIndex, "swap")
            await sleep(150);
        }
    }

    onUpdate(-1, -1);
}

async function insertionSort(arr, onUpdate) {
    const n = arr.length;

    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > key) {
            onUpdate(j, j + 1, "compare")
            await sleep(100);

            arr[j + 1] = arr[j];

            onUpdate(j, j + 1, "write");
            await sleep(100);

            j--;
        }

        arr[j + 1] = key;

        onUpdate(j + 1, i, "write");
        await sleep(100);
    }

    onUpdate(-1, -1);
}

async function mergeSort(arr, onUpdate) {
    await mergeSortHelper(arr, 0, arr.length - 1, onUpdate);
    onUpdate(-1, -1);
}

async function mergeSortHelper(arr, left, right, onUpdate) {
    if (left >= right) {
        return;
    }

    const mid = Math.floor((left + right) / 2);

    // Sort the left half
    await mergeSortHelper(arr, left, mid, onUpdate);

    // Sort the right half
    await mergeSortHelper(arr, mid + 1, right, onUpdate);

    // Merge both sorted halves
    await merge(arr, left, mid, right, onUpdate);
}

async function merge(arr, left, mid, right, onUpdate) {
    let temp = [];

    let i = left;
    let j = mid + 1;

    while (i <= mid && j <= right) {
        onUpdate(i, j, "compare")
        await sleep(100);

        if (arr[i] <= arr[j]) {
            temp.push(arr[i]);
            i++;
        } else {
            temp.push(arr[j]);
            j++;
        }
    }

    while (i <= mid) {
        temp.push(arr[i]);
        i++;
    }

    while (j <= right) {
        temp.push(arr[j]);
        j++;
    }

    // Copy the merged elements back into the original array
    for (let k = 0; k < temp.length; k++) {
        arr[left + k] = temp[k];

        onUpdate(left + k, -1, "write")
        await sleep(50);
    }
}

async function quickSort(arr, onUpdate) {
    await quickSortHelper(arr, 0, arr.length - 1, onUpdate);
    onUpdate(-1, -1);
}

async function quickSortHelper(arr, low, high, onUpdate) {
    if (low < high) {
        const pivotIndex = await partition(arr, low, high, onUpdate);

        await quickSortHelper(arr, low, pivotIndex - 1, onUpdate);
        await quickSortHelper(arr, pivotIndex + 1, high, onUpdate);
    }
}

async function partition(arr, low, high, onUpdate) {
    const pivot = arr[high];

    let i = low - 1;

    for (let j = low; j < high; j++) {
        onUpdate(j, high, "compare")
        await sleep(100);

        if (arr[j] < pivot) {
            i++;

            // Swap arr[i] and arr[j]
            let temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            
            if (i != j){
                onUpdate(i, j, "swap")
                await sleep(100);
            }
        }
    }

    // Place the pivot in its correct position
    if (i+1 != high){
        let temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;

        onUpdate(i + 1, high, "swap")
        await sleep(150);

        return i + 1;
    }
}