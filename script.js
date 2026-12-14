const btn = document.getElementById("fetch-button");
const clk = document.getElementById("click-count");
const res = document.getElementById("results");

const MAX_CALLS = 5;
const WINDOW_MS = 10000;
const RATE_MS = 1000;

let count = 0;
let windowTimer = null;
let alerted = false;

// Shared limiter state: timestamps of recent calls
const callTimes = [];
const pending = [];
let pumping = false;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function limitedFetch() {
  return new Promise((resolve) => {
    pending.push(resolve);
    pump();
  });
}

async function pump() {
  if (pumping) return;
  pumping = true;
  while (pending.length) {
    const now = Date.now();
    while (callTimes.length && now - callTimes[0] >= RATE_MS) callTimes.shift();
    if (callTimes.length >= MAX_CALLS) {
      await sleep(RATE_MS - (now - callTimes[0]));
      continue;
    }
    callTimes.push(Date.now());
    const resolve = pending.shift();
    fetchData().then(resolve);
  }
  pumping = false;
}

btn.addEventListener("click", () => {
  if (!windowTimer) {
    windowTimer = setTimeout(() => {
      count = 0;
      clk.textContent = count;
      windowTimer = null;
      alerted = false;
    }, WINDOW_MS);
  }

  count++;
  clk.textContent = count;

  if (count <= MAX_CALLS) {
    limitedFetch(); // immediate
  } else {
    if (!alerted) {
      alerted = true;
      setTimeout(() => alert("Too many API calls. Please wait and try again."), 0);
    }
    // Held until the window resets, then released through the same limiter
    setTimeout(limitedFetch, Math.max(0, WINDOW_MS - 0));
  }
});

async function fetchData() {
  try {
    const resp = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await resp.json();
    const p = document.createElement("p");
    p.textContent = JSON.stringify(data);
    res.appendChild(p);
  } catch (e) {
    console.error(e);
  }
}