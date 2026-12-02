const input = document.querySelector("#nameInput");
const input2 = document.querySelector("#ageInput");
const input3 = document.querySelector("#emailInput");
const input4 = document.querySelector("#phoneInput");
const input5 = document.querySelector("#passInput");


const output = document.querySelector("#nameOutput")
const output2 = document.querySelector("#ageOutput")
const output3 = document.querySelector("#emailOutput")
const output4 = document.querySelector("#phoneOutput")
const output5 = document.querySelector("#passOutput")


document.querySelector("#hiBtn").addEventListener("click", ()=>{
    output.textContent = `Your name is: ${input.value}`
    output2.textContent = `Your name is: ${input2.value}`
    output3.textContent = `Your name is: ${input3.value}`
    output4.textContent = `Your name is: ${input4.value}`
    output5.textContent = `Your name is: ${input5.value}`
});

console.log("Third testing");