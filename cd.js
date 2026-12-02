// let names = ["Ayomi", "Ayo", "Victor", "Juwon", "Praise"]


// console.log(names[3])

// console.log(names.length)


//array methods

// /*pop, push, shift, unshift */

// console.log(names.pop())

// console.log(names.push("Juwon"))

// console.log(names.unshift("jeff"))

// console.log(names.shift())

// console.log("this is the new name list:" + names)


//Higher order array methods

const products = [

 {name: "Rice", price: 45000, instock: true},

 {name: "Beans", price: 12000, instock: false},

 {name: "Garri", price: 8000, instock: true},

 {name: "Yam", price: 6500, instock: true}

];


// products.forEach(p => {

//     console.log(p.name);

// });

//  products.forEach(p => {

//     console.log(p.instock === true)

//  });

// //Rice, Beans, Garri, Yam


// //You also get the position (index);

// products.forEach((p, i) => {

//     console.log(${i + 1}. ${p.name});

// });

// // 1. Rice 2. Beans 3. Garri 4. Yam


// let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

//     arrOfNums.forEach(num => {

//         console.log(num * 2);

//     });


// MAP METHOD

// const getAllNamesOfProducts = products.map(p => p.name);

// const getAllPricesOfProducts = products.map(p => {return p.price});

// console.log(getAllNamesOfProducts);

// console.log(getAllPricesOfProducts);


// const multiply = arrOfNums.map(num => num * 2);

// console.log(multiply);


// const names = ["Esther", "Blessing", "Steph", "Aanu"]

// const newNames = names.map(name => `NIIT_IKD ${names}`);

// console.log(newNames);


// const cities = [{City: "Lagos", Population: 230000},
//                 {City: "Abuja", Population: 100000}, 
//                 {City: "Abeokuta", Population: 50000},
//                 {City: "Ibadan", Population: 12000}
// ]
// const allCities = cities.map(p => p.City);
// const allPopulation = cities.map(p => p.Population);
// const newCity = cities.map(cities => `${cities.City} Nigeria`);
// console.log(allCities);
// console.log(allPopulation);
// console.log(newCity); 


// const inStockProducts = products.filter(p => p.instock === true); 
// const inStockProducts2 = products.filter(p => p.instock === false); 
// console.log(inStockProducts)
// console.log(inStockProducts2)


// const populatedCities = cities.filter((el)=>{
//     return el.Population >= 100000
// })
// console.log(populatedCities); 


const cheap = products.filter(p => p.price <10000); 
const available = products.filter(p => p.instock); 
const results = products.filter(p => p.name.toLowerCase().includes(p.name.toLowerCase())); 
console.log(cheap); 
console.log(available); 
console.log(results);  


console.log("This is me testing to git");
