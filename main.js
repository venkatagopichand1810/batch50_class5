// javascript object

let user = {
    name: "venkat",
    city: "bangalore"
}

console.log(user);

// convert js object to json object..stringify
let jsonData = JSON.stringify(user);
console.log(jsonData)

// sending the data to server
// stroing the localstorage
// api requests


let jsonData1 = '{"name": "rama", "age" : 25}';

console.log(jsonData1);

//convert json to js object
let user1 = JSON.parse(jsonData1);
console.log(user1)


let data = {
    company: {
        name: "guvi",
        students: [
            {name: "ram"},
            {name: "Dani"}
        ]
    }
}

console.log(data.company.name);
console.log(data.company.students[0].name)



let product = {
    id: 101, 
    title: "iphone",
    price: 75000,
    inStock: true, 
    color: ["black", "brown"],
    specifications: {
        ram: "8GB",
        storage: "256GB"

    },
    reviews: [
        {
            user: "ram",
            rating: 5
        }
    ]
}

console.log(product.title);
console.log(product.specifications.ram);
console.log(product.reviews[0].rating)