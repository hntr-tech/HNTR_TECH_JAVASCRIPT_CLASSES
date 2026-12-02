alert("Orewa Kakegushi Janar, watashi na saikyo ni narimasu")

const age = 21; 
console.log(`watashi na ${age}`)

function isEven(n) {
    return n % 2 === 0;
}
console.log(isEven(4)); 
console.log(isEven(7)); 

document.querySelector("#chgColorBtn").addEventListener("click", () =>{
    document.body.style.backgroundColor = "blue"; 
});

const input1 = document.querySelector("#name"); 
const output1 = document.querySelector("#nameOutput"); 
document.querySelector("#greet").addEventListener("click", () =>{
    output1.textContent =  `Your name is ${input1.value}`; 
});

document.getElementById("btn").addEventListener("click", () =>{
    document.body.classList.toggle("dark");
})