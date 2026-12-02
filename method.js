//split, join and concat
// const myFullName = "Beckley ,Oluwajuwonlo ,Anjolaoluwa";
// let commaSplit = myFullName.split(",")
// let spaceSplit = myFullName.split(" ");
// let dashSplit = myFullName.split("-");  
// console.log(myFullName.split(","))
// console.log(myFullName.split(" "))
// console.log(myFullName.split("-"))

// let newString = "She is a nice girl but she can be mean sometimes"; 
// let splitString = newString.split(" ")
// let joinedString = splitString.join("-")
// console.log(splitString)
// console.log(joinedString);

let panlidrome = "madam";  
let reverseString = panlidrome.split("").reverse().join("");

if(panlidrome === reverseString){
    console.log("This is a panlidrome word")
}else{
    console.log("This is not a panlidrome word")
}
console.log(reverseString);

function palindrome (word){
    let reverse = word.split("").reverse().join(""); 
    
    if(word === reverse){
        console.log("This is a palindrome word")
    } else {
        console.log("This is not a palindrome")
    }

    console.log(reverse)
}

palindrome("madam");
palindrome("esther"); 

// let name2 = "Esther"; 
// name2.concat("Ogbu")