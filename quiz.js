//Q1
const name = " Beckley Oluwajuwonlo "; 
console.log(name.trim()); 

//Q2
const word = "Javascript";
console.log(word.toUpperCase())
console.log(word.length); 

//Q3
const name2 = "Lagos"; 
console.log(name2.charAt(0))
console.log(name2.at(4))

//Q4
const name4 = "Welcome to TechCrush"; 
console.log(name4.includes("Tech"));

//Q5
const file = "resume.pdf"; 
console.log(file.endsWith(".pdf"))
console.log(file.startsWith("cv"))

//Q6
const phrase = "I love coding"; 
console.log(phrase.indexOf("love")); 

//Q7
const String = "Ha"; 
console.log(String.repeat(3));

//Q8
const text = "JavaScript"; 
console.log(text.slice(4))
console.log(text.substring(0, 4)); 

//Q9
const email = "jacesonJones2@Gmail.COM "; 
console.log(email.trimEnd().toLowerCase()); 

//Q10
const Username = "Ngozi_Adeaeze_Bello";
let newUsername = Username.split("_")
console.log(newUsername.at(-2).toLowerCase()); 

//Q11
const name5 = "Tunde Bakare"; 
console.log(name5.charAt(0) + name5.charAt(6))

//Q12
const msg = "I am a fronted developer"; 
let newMsg = msg.replace("fronted", "frontend");
console.log(newMsg); 

//Q13
const phone = "0803-123-4567"; 
let newPhone = phone.replaceAll("-", ""); 
console.log(newPhone); 

//Q14

//Q15
const sentence = "Backend development is fun"; 
let newSentence = sentence.split(" ");
let sentenceLength = newSentence.length;  
console.log(sentenceLength);

//Q16
const word2 = "hello"; 
console.log(word2.split("").reverse().join(""));

//Q17
const country = "nigeria"; 
let newCountry = country.charAt(0).toUpperCase() + country.slice(1);  
console.log(newCountry); 

//Q18
const bio = "I am a Software Engineer who loves building products"; 
console.log(bio.slice(0, 20) + ".....")

//Q19
function isPalindrome (str){
    let reverse = str.split("").reverse().join("").toLowerCase(); 
    
    if(str.toLowerCase() === reverse){
        console.log("True")
    } else {
        console.log("False")
    }
}

isPalindrome("Level");
isPalindrome("Nurses Run");
isPalindrome("Lagos") 

//Q20

// Math.random(); 
// const roll = Math.floor(Math.random() * 6) + 1;
// console.log("This is the dice num " + roll);


// const tips = ["Drink water", "Take a break", "Zep is gay", "Stretch", "Push ups", "Leg day", "Calisthecnics", "Abs workout"]; 
// const pick = tips[Math.floor(Math.random() * tips.length)]; 
// console.log(pick); 
