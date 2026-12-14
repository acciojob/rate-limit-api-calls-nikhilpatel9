const btn = document.getElementById("fetch-button");
const clk = document.getElementById("click-count");
const res = document.getElementById("results");

let cnt = 0;
let time = null;

btn.addEventListener("click", () => {
	if (!time) {
		time = setTimeout(() => {
			cnt = 0;
			clk.textContent = cnt;
			time = null;
		}, 10000);
	}

	cnt++;
	clk.textContent = cnt;

	if (cnt <= 5) {
		fetchData();
	} else {
		alert("Too many API calls. Please wait and try again.");
	}
});

async function fetchData() {
	const resp = await fetch("https://jsonplaceholder.typicode.com/todos/1");
	const data = await resp.json();
	const pt = document.createElement("p");
	pt.textContent = JSON.stringify(data);
	res.appendChild(pt);
}