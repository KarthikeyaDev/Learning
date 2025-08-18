//the destructuring assignment syntax is a java script expression that makes it possible to unpack values 
// from arrays or properties from objects, into distinct variables.

let arr = ['Hi', 'I', '', 'am', 'Sai']

// using destructiring array

let [a,b,c,d,e]= arr

console.log(a , b, c, d, e)

let colors = ['red','blue','green']

let [first, second, third]= colors

console.log(third)

//Destructuring an Object

let myObj ={
    name: 'Adam',
    age: 25,
    gender: 'M',
    address:{
        country: 'England',
        city: 'London'
    }
}

let {name: n, age:s ,gender:g,address:{city}}=myObj

console.log(n)
console.log(s)
console.log(g)
console.log(city)