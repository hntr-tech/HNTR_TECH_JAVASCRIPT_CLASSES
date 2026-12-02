const title = document.getElementById("title");
title.textContent = "Welcome"; //changes the text from Hello world to Welcome
title.style.color = "royalblue"; //changes the color of the text to royalblue
title.style.backgroundColor = "white"; //gives the text a white background
title.classList.add("big"); //adds a class to the tag already possesing an id
title.classList.remove("big"); //does the opposite of add and removes the class
title.classList.toggle("hidden"); //restricts the tag its there but not active
title.innerHTML = "<b>Bold</b> welcome"; //adding the welcome but its bold



// const note = document.querySelector(".note"); 
// const notes = document.querySelectorAll(".note"); 
// notes.style.color = "red"; 
// notes.style.backgroundColor = "pink"; 


const btn = document.querySelector("#btn"); 
btn.addEventListener("click", function(){
    alert("You clicked me, now i command to not vote for Tinubu, if you do, I WILL LOOK FOR YOU, I WILL FIND YOU AND I WILL KILL YOU");
});
btn.style.backgroundColor = "skyblue"; 
btn.style.color = "white"; 
btn.style.borderRadius = "10px"; 
btn.style.width = "170px"; 
btn.style.height = "70px"; 
btn.style.fontSize = "18px"; 
btn.style.fontWeight = "bold"; 

const note1 = document.querySelector(".note1"); 
note1.style.color = "red"; 
note1.style.backgroundColor = "pink"; 

const note2 = document.querySelector(".note2"); 
note2.style.color = "blue"; 
note2.style.backgroundColor = "black"; 


console.log("Second testing"); 