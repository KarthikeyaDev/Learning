//Hosting is a phenominon in JS that allows us to move our declarations above 

console.log(a)//this will result in undefined as in memory storage the variable a is not declared

greet()// function can be called before or after code execution phase.

var a = 'hi'

//add(2,4)// this results in error as we can't call function expression before declaring them.

function greet(){
    console.log("hello from VS code")
}

var add = function(a,b){
    console.log(a+b)
}
add(2,4)
