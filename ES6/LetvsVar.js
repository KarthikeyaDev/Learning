var a =50
//solution of redeclaration 
let b = 30
console.log(a)
console.log(b)


if(true){
   let c = 100
   console.log(c) 
} //Variables declared with let keyward are  blocked scoped 
//console.log(c)

//const 
// No redeclaration and reassignment is allowed

const d=100

//const d=105 

console.log(d)

let name = "Karthikeya"; // global scope

function greet() {
    console.log(name); // can access global variable
}

greet()