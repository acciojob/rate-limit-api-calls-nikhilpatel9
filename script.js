
const btn = document.getElementById("fetch-button");
const clk = document.getElementById("click-count");
const res = document.getElementById("results");

let cnt = 0;
let queue = [];
let time = null;

clk.textContent = 0;

btn.addEventListener("click", () => {
    cnt++;
    clk.textContent = cnt;

    if (cnt <= 5) {
        fetchData();
    } else {
        queue.push(fetchData);

        if (cnt === 6) {
            alert("Too many API calls. Please wait and try again.");
        }
    }

    if (!time) {
        time = setTimeout(async () => {
            cnt = 0;
            clk.textContent = 0;
            time = null;

            const pendingCalls = [...queue];
            queue = [];

            for (const call of pendingCalls) {
                await call();
            }
        }, 10000);
    }
});

async function fetchData() {
    try {
        const resp = await fetch(
            "https://jsonplaceholder.typicode.com/todos/1"
        );

        const data = await resp.json();

        const pt = document.createElement("p");
        pt.textContent = JSON.stringify(data);
        res.appendChild(pt);
    } catch (error) {
        console.error("API error:", error);
    }
}
