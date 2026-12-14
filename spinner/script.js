
const spinButton = document.getElementById("spin-button");
const optionsForm = document.getElementById("options-form");
const optionInput = document.getElementById("option-input");
const optionList = document.getElementById("option-list");
const clearButton = document.getElementById("clear-button");
const canvas = document.getElementById("spinner-wheel");
const result = document.getElementById("result");

const ctx = canvas.getContext("2d");

let options = [];
let rotation = 0;

// Display the options
function displayOptions() {
    optionList.innerHTML = "";

    options.forEach(function(option, index) {
        const li = document.createElement("li");
        li.textContent = option + " ";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function() {
            options.splice(index, 1);
            displayOptions();
            drawWheel();
        });

        li.appendChild(removeButton);
        optionList.appendChild(li);
    });
}

// Draw the wheel
function drawWheel() {
    const center = 250;
    const radius = 240;

    ctx.clearRect(0, 0, 500, 500);

    if (options.length === 0) {
        return;
    }

    const slice = (2 * Math.PI) / options.length;

    options.forEach(function(option, index) {
        const start = rotation + index * slice;
        const end = start + slice;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, start, end);
        ctx.fillStyle = ["#386DA8", "#FEAD21", "#D8E7F7", "#0B2D57"][index % 4];
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(start + slice / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#000000";
        ctx.font = "16px Arial";
        ctx.fillText(option, radius - 15, 5);
        ctx.restore();
    });
}

// Add an option
optionsForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newOption = optionInput.value.trim();

    if (newOption !== "") {
        options.push(newOption);
        optionInput.value = "";
        result.textContent = "Your result will appear here.";
        displayOptions();
        drawWheel();
    }
});

// Clear all options
clearButton.addEventListener("click", function() {
    options = [];
    displayOptions();
    drawWheel();
    result.textContent = "Your result will appear here.";
});


// Spin the wheel
spinButton.addEventListener("click", function() {
    if (options.length === 0) {
        result.textContent = "Please add some options first!";
        return;
    }

    spinButton.disabled = true;

    const slice = (2 * Math.PI) / options.length;
    const extraSpins = 5 + Math.random() * 5;

    const startRotation = rotation;
    const targetRotation = rotation + extraSpins * 2 * Math.PI + Math.random() * 2 * Math.PI;

    const difference = targetRotation - startRotation;
    const startTime = performance.now();
    const duration = 4000;

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const ease = 1 - Math.pow(1 - progress, 3);

        rotation = startRotation + difference * ease;

        drawWheel();

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            rotation = rotation % (2 * Math.PI);

            const pointerPosition = (3 * Math.PI / 2 - rotation + 2 * Math.PI) % (2 * Math.PI);

            const winnerIndex = Math.floor(pointerPosition / slice);
            const winner = options[winnerIndex];

            drawWheel();

            result.textContent = "The winner is: " + winner + "!";
            spinButton.disabled = false;
        }
    }

    requestAnimationFrame(animate);
});