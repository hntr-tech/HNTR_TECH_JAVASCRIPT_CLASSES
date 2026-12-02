// let signUpPassword = "Esther1234 "; 
// let savedPassword = signUpPassword.trim();
// let signInPassword = "Esther1234 ";
// if(savedPassword === signInPassword){
//     console.log("Success")
// } else{
//     console.log("failed")
// };


const s = "I love Javascript"; 
console.log(s.includes("love")); 
console.log(s.startsWith("I")); 
console.log(s.endsWith("Script")); 
console.log(s.indexOf("love")); 
console.log(s.lastIndexOf("a")); 

//Slice
let fullName = "Beckley Oluwajuwonlo Anjolaoluwa";
let firstName = fullName.slice(0, 7); 
let lastName = fullName.slice(-11);
let middleAndLastName = fullName.slice(8);
let middleName = fullName.substring(8, 20);
console.log(firstName); 
console.log(lastName); 
console.log(middleAndLastName); 

//Replacing, padding and yea forgot
let article = "Esther is a woman , Esther loves reading , Esther can teach"; 
let replacing = article.replace("Esther" , "She");
let replacingAll = article.replaceAll("Esther" , "She");
let cutString = article.slice(20)
let replaceSome = cutString.replaceAll("Esther" , "She"); 
console.log(replacing);
console.log(replacingAll); 
console.log(replaceSome); 

let christmasCheer = "Ho"; 
let repeatCheer = christmasCheer.repeat(3)
console.log(repeatCheer); 