// function greet(){
//     alert("Hello World")
//     console.log("Hello World")
// }

// greet()

// //functions with parameters 
// function greeting(name){
//     alert(`Hello ${name}`);
//     console.log(`Hello ${name}`);
// }
// greeting("Juwon"); 

// function addTwoNumbers(x,y){
//     console.log(x + y)
// }
// addTwoNumbers(10, 20); 
// addTwoNumbers(2, 3);  

// function multiplyNumber(x,y){
//     console.log(x * y)
// }
// multiplyNumber(15, 3)
// function moduloNumber(x,y){
//     console.log(x % y)
// }
// moduloNumber(15, 3); 
// function subtractNumber(x,y){
//     console.log(x - y)
// }
// subtractNumber(15, 3); 
// function divideNumber(x,y){
//     console.log(x / y)
// }
// divideNumber(15, 3); 

//arrow function
// const arrFunc = (name, course) => {
//     console.log(`My name is ${name} and i am taking ${course}`);
// };
// arrFunc("Ife", "Javascript")

// const getGrade =(score) =>{
//     if (score >= 60){
//     console.log(`With your score of ${score}, your grade is A`);
//     } else if(score >= 60){
//         console.log(`With your score of ${score}, your grade is B`);
//    } else if(score >=50){
//     console.log(`With your score of ${score}, your grade is C`);
//    } else {
//     console.log("Please retake the exams")
//    }
// };
6
// getGrade(90);


const getGrade1 = (name, score) => {
    if(score >= 70){
        console.log(`Your name is ${name}, and your score is ${score}, your grade is A`);
    } else if(score >= 60){
        console.log(`Your name is ${name}, and your score is ${score}, your grade is B`);
    } else if(score >= 50){
        console.log(`Your name is ${name}, and your score is ${score}, your grade is C`);
    } else {
        console.log(`Please retake the exam ${name}`)
    }
};

getGrade1("Ife", 32); 