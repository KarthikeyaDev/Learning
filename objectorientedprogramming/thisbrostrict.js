'use strict'

console.log(this)//window

function display(){
    console.log(this) //undefined inside the browser
}
display()

let myobj={
    name: 'Mrinal',
    age: 25,
    myFn1: function(){
        console.log(this)
    }

}
myobj.myFn1() //object itself inside browser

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