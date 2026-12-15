
// Stores the current array
let array = [];

// Generates a random array
function generateArray(size) {

    array = [];

    for (let i = 0; i < size; i++) {

        let value = Math.floor(Math.random() * 280) + 20;

        array.push(value);
    }

    return array;
}

// Displays the array as vertical bars
function displayArray(index1 = -1, index2 = -1) {
    const container = document.getElementById("array-container");

    container.innerHTML = "";

    for (let i = 0; i < array.length; i++) {
        const bar = document.createElement("div");

        bar.classList.add("array-bar");

        // Set bar height according to its value
        bar.style.height = array[i] + "px";

        // Highlight the bars currently being compared
        if (i === index1 || i === index2) {
            bar.classList.add("active");
        }

        container.appendChild(bar);
    }
}