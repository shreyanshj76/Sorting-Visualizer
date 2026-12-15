
// Access HTML elements
const generateBtn = document.getElementById("generate-btn");
const arraySizeSlider = document.getElementById("array-size");
const sortBtn = document.getElementById("sort-btn");
const algorithmSelect = document.getElementById("algorithm");
const speedSlider = document.getElementById("speed");

const comparisonsDisplay = document.getElementById("comparisons");
const swapsDisplay = document.getElementById("swaps");
const timeDisplay = document.getElementById("time-taken");
const statusDisplay = document.getElementById("sorting-status");

const algorithmName = document.getElementById("algorithm-name");
const algorithmDescription = document.getElementById("algorithm-description");

const bestCase = document.getElementById("best-case");
const averageCase = document.getElementById("average-case");
const worstCase = document.getElementById("worst-case");
const spaceComplexity = document.getElementById("space-complexity");
const stability = document.getElementById("stability");

// Statistics variables
let comparisons = 0;
let swaps = 0;
let startTime = 0;

// Algorithm information
const algorithmInfo = {
    bubble: {
        name: "Bubble Sort",
        description: "Repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        stable: "Yes"
    },

    selection: {
        name: "Selection Sort",
        description: "Repeatedly selects the smallest element from the unsorted portion and places it in its correct position.",
        best: "O(n²)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        stable: "No"
    },

    insertion: {
        name: "Insertion Sort",
        description: "Builds a sorted portion of the array by inserting each new element into its correct position.",
        best: "O(n)",
        average: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        stable: "Yes"
    },

    merge: {
        name: "Merge Sort",
        description: "Divides the array into smaller parts, sorts them recursively, and merges the sorted parts.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n log n)",
        space: "O(n)",
        stable: "Yes"
    },

    quick: {
        name: "Quick Sort",
        description: "Chooses a pivot element and partitions the array around it, then recursively sorts the partitions.",
        best: "O(n log n)",
        average: "O(n log n)",
        worst: "O(n²)",
        space: "O(log n)",
        stable: "No"
    }
};

// Update algorithm information
function updateAlgorithmInfo() {
    const selectedAlgorithm = algorithmSelect.value;
    const info = algorithmInfo[selectedAlgorithm];

    algorithmName.textContent = info.name;
    algorithmDescription.textContent = info.description;

    bestCase.textContent = info.best;
    averageCase.textContent = info.average;
    worstCase.textContent = info.worst;
    spaceComplexity.textContent = info.space;
    stability.textContent = info.stable;
}

// Generate and display a new array
function createNewArray() {
    comparisons = 0;
    swaps = 0;

    comparisonsDisplay.textContent = 0;
    swapsDisplay.textContent = 0;
    timeDisplay.textContent = "0 ms";
    statusDisplay.textContent = "Ready to sort";

    const size = Number(arraySizeSlider.value);

    generateArray(size);
    displayArray();
}

// Handle algorithm updates
function handleUpdate(i, j, type) {
    if (type === "compare") {
        comparisons++;
    }

    if (type === "swap") {
        swaps++;
    }

    comparisonsDisplay.textContent = comparisons;
    swapsDisplay.textContent = swaps;

    displayArray(i, j);
}

// Start sorting
async function startSorting() {
    speedSlider.disabled = true;
    sortBtn.disabled = true;
    generateBtn.disabled = true;
    arraySizeSlider.disabled = true;
    algorithmSelect.disabled = true;

    const selectedAlgorithm = algorithmSelect.value;

    comparisons = 0;
    swaps = 0;

    comparisonsDisplay.textContent = 0;
    swapsDisplay.textContent = 0;
    timeDisplay.textContent = "0 ms";

    startTime = performance.now();
    statusDisplay.textContent = "Sorting in progress...";

    switch (selectedAlgorithm) {
        case "bubble":
            await bubbleSort(array, handleUpdate);
            break;

        case "selection":
            await selectionSort(array, handleUpdate);
            break;

        case "insertion":
            await insertionSort(array, handleUpdate);
            break;

        case "merge":
            await mergeSort(array, handleUpdate);
            break;

        case "quick":
            await quickSort(array, handleUpdate);
            break;
    }

    const endTime = performance.now();
    const elapsedTime = endTime - startTime;

    timeDisplay.textContent = elapsedTime.toFixed(2) + " ms";
    statusDisplay.textContent = "Sorting completed!";

    displayArray();

    sortBtn.disabled = false;
    generateBtn.disabled = false;
    arraySizeSlider.disabled = false;
    algorithmSelect.disabled = false;
    speedSlider.disabled = false;
}

// Event listeners
generateBtn.addEventListener("click", createNewArray);
arraySizeSlider.addEventListener("input", createNewArray);
sortBtn.addEventListener("click", startSorting);

speedSlider.addEventListener("input", () => {
    animationSpeed = Number(speedSlider.value);
});

algorithmSelect.addEventListener("change", updateAlgorithmInfo);

// Initial setup
updateAlgorithmInfo();
createNewArray();
