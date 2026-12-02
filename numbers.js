let num = "42px"; 
console.log(Number("42")); 
console.log(Number(num)); 
console.log(parseInt(num))
console.log(parseFloat("3.5kg"));
console.log(String(42)); 
console.log(Number.isNaN(42)); 


let num2 = 32;
console.log(Number.isNaN(num2)); 

let num3 = 3.142159; 
console.log(num3.toFixed(2)); //rounds up the decimal number to the parameter you give it

let num4 = 10000000; 
console.log(num4.toLocaleString()); //adds comma to the numbers
console.log((42).toString()); 

console.log(Math.round(4.5)); 
console.log(Math.floor(4.5)); 
console.log(Math.ceil(4.5)); 
console.log(Math.trunc(4.5)); 
console.log(Math.abs(-3)); 
console.log(Math.min(4, 5, 6));  