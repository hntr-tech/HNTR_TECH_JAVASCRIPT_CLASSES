//Number 1 question
// const calculateDiscount = (productPrice, discount)=>{
//     const dis = (productPrice * discount) / 100
//         const finalPrice = productPrice - discount;
//         console.log(`The final price is ${finalPrice}`)
// }

// calculateDiscount(4000, 10);




//Number 2 question
// const checkVal = (value) =>{
//     if(value > 0){
//         console.log(`The value ${value} is positive`)
//     } else if(value < 0){
//         console.log(`The value ${value} is negative`)
//     } else{
//         console.log(`The value ${value} is zero`)
//     }
// }

// checkVal(6)


//Number 3 question
// const simpleCalculator = (a, b, operation) =>{
//     if(operation === "add"){
//         console.log(a + b)
//     } else if(operation === "subtract"){
//         console.log(a - b)
//     } else if(operation === "multiply"){
//         console.log(a * b)
//     } else if(operation === "divide"){
//         if(b !== 0){
//             console.log(a/b)
//         }else{
//             console.log("Can't divide the following number with 0 dumbass")
//         }
//     } else{
//         console.log("Invalid Operation, get a brain")
//     }
// }

// simpleCalculator(10, 5, "add")
// simpleCalculator(10, 5, "subtract")
// simpleCalculator(10, 5, "multiply")
// simpleCalculator(10, 5, "divide")
// simpleCalculator(10, 0, "divide")

//Number 4 question
// const num = (number) =>{
//     if(number%2 === 0){
//         console.log(`The number ${number} is even`)
//     } else{
//         console.logd(`The number ${number} is odd`)
//     }
// };
// num(10)
// num(9)


// Number 5 question
// const calculateBonus = (salary, years)=>{
//     if((years >= 5 && salary > 100000) || (years >= 3 && salary > 50000)){
//         const bonus = (salary * 10) / 100; 
//         console.log(`Your bonus is ${bonus}`)
//     } else{
//         console.log(`No bonus for you, get a life or live your current`)
//     }
// }
// calculateBonus(200000, 9); 
// calculateBonus(60000, 5);
// calculateBonus(150000, 3);
// calculateBonus(12000, 1);

//Number 6 question
// const withdrawal = (accBalance, withdrawalAmount) =>{
//     if(withdrawalAmount > accBalance){
//         console.log("Insufficient Funds, bro add some mula to your bula")
//     } else if(withdrawalAmount <= 0){
//         console.log("Invalid withdrawal amount")
//     } else if(withdrawalAmount > 100000){
//         console.log("Withdrawal limit exceeded")
//     } else{
//         const balance = accBalance - withdrawalAmount;
//         console.log("Withdrawal successful")
//         console.log(`Your new balance is ${balance}`)
//     }
// }
// withdrawal(120000, 300000);
// withdrawal(120000, 0);
// withdrawal(120000, 300000);
// withdrawal(120000, 30000);

//Number 7 question
const ageEgibility = (age)=>{
    if(age >= 18){
        console.log("You are elegible to vote, but if you vote Tinubu, I WILL LOOK FOR YOU, I WILL FIND YOU, AND I WILL KILL YOU")
    } else{
        console.log("You are not elegible to vote, but if you wish you were 18 and you could vote and you chose Tinubu, I WILL LOOK FOR YOU, I WILL FIND YOU, AND I WILL INJURE YOU BADLY")
    }
};
ageEgibility(20)
ageEgibility(16)
