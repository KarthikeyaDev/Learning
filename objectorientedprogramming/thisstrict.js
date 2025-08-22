'use strict'

console.log(this)//Empty object

//function inside this result in undefined
function display(){
    console.log(this) //global object error
}
display()
// Ascessing function inside object results in object itself
let myobj={
    name: 'Mrinal',
    age: 25,
    myFn1: function(){
        console.log(this)
    }

}
myobj.myFn1()

//object->func->func results in undefined
let myobj2={
    name: 'Mrinal',
    age: 25,
    myFn2: function(){
        function myFn3(){
            console.log(this)
        }
        myFn3()
        
    }

}
myobj2.myFn2()