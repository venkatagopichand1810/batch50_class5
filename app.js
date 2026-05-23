// in javascript, JSON data is usaully converted 
// into objects or array of objects, and then we iterate using the loops


// student object 
let student = {
    name: "ram",
    age: 20,
    course: "MERN STACK"
};

//iterate JSON object using for...in... 
// is used to iterate the object keys

//loop thourgh object
for(let key in student) {
    // print the key and value
    console.log(key, ":", student[key])
}

//ex:2
let product = {
    name: "iphone",
    price: 50000,
    inStock: true, 
    delivery: "COD",
}

for(let key in product) {
    console.log(key + " => " + product[key])
}


// iterate array of JSON object using.. for...of
let users = [
    {name: "ram", age: 24, city: "bangalore"},
    {name: "venkat", age: 20, city: "chennai"},
    {name: "sree", age: 50, city: "hyderabad"}
];

// loop through array
for(let user of users) {
    console.log(user.city, user.age, user.name)
}