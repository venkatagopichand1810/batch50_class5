//ussing object.keys()....return all the object keys
let product = {
    name: "iphone",
    color: "white",
    price: 50000,
    inStock: true
}

// get all the keys
let keys = Object.keys(product);
console.log(keys);

//loop keeys
keys.forEach(function(key){
    console.log(key, ":", product[key])
})

// return all the object values 
let person = {
    name: "ram",
    age: 50,
    city: "bangalore",
    state: "KA"
}

// get the values
let values = Object.values(person);
console.log(values);

// loop values
values.forEach(function(value) {
    console.log(value)
})


// return both key and values 

let laptop = {
    brand: "dell",
    RAM: "16GB",
    price: 70000
}

let entries = Object.entries(laptop);
console.log(entries);

// loop
for(let[key, value] of entries) {
    console.log(key, ":", value)
}

// foreach used for the arrays
let students = [
    {name: "venkat", marks: 99},
    {name: "hari", marks: 90},
    {name: "ram", marks: 100}
]

students.forEach(function(student){
    console.log(student.name, student.marks)
})