
const button = document.getElementById("fetch-button");
const count = document.getElementById("click-count");
const results = document.getElementById("results");

let clickCount = 0;
let requestQueue = [];
let requestTimes = [];
let resetTimer;

button.addEventListener("click", () => {
    clickCount++;
    count.textContent = clickCount;

    // Reset count after 10 seconds
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
        clickCount = 0;
        count.textContent = 0;
    }, 10000);

    // Alert if more than 5 clicks
    if (clickCount > 5) {
        alert("Too many API calls. Please wait and try again.");
    }

    // Add request to queue
    requestQueue.push(fetchData);

    processQueue();
});

function fetchData() {
    return fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(response => response.json())
        .then(data => {
            results.innerHTML += `
                <p>
                    <strong>ID:</strong> ${data.id}<br>
                    <strong>Title:</strong> ${data.title}<br>
                    <strong>Completed:</strong> ${data.completed}
                </p>
            `;
        })
        .catch(error => {
            console.error("API Error:", error);
        });
}

function processQueue() {
    if (requestQueue.length === 0) return;

    const now = Date.now();

    // Remove requests older than 10 seconds
    requestTimes = requestTimes.filter(
        time => now - time < 10000
    );

    if (requestTimes.length < 5) {
        const request = requestQueue.shift();

        requestTimes.push(Date.now());

        // Execute API request using Promise
        Promise.resolve()
            .then(() => request())
            .finally(() => {
                processQueue();
            });
    } else {
        const waitTime = 10000 - (now - requestTimes[0]);

        setTimeout(processQueue, waitTime);
    }
}
