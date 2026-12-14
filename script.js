//your JS code here. If required.
const btn=document.getElementById("fetch-button");
const clk=document.getElementById("click-count");
const res=document.getElementById("results");
let cnt=0;
let time=false;
btn.addEventListener("click",()=>{
	
	if(!time){
		time=true;
	time=setTimeout(()=>{
		if(cnt>5){
			clk.textContent=cnt;
			cnt-=5;
			while(cnt--){
			fetchData();
			}
		}
	},10000);
		cnt=0;
	}
	cnt++;
	if(cnt<=5){
		clk.textContent=cnt;
		fetchData();
	}else{
		alert("Too many API calls. Please wait and try again.")
	}
})

async function fetchData(params) {
	const resp= await fetch("https://jsonplaceholder.typicode.com/todos/1");
	const data= await resp.json();
	const pt=document.createElement("p");
	pt.textContent=JSON.stringify(data);
	res.appendChild(pt);
}