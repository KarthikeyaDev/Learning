console.log(this)//window obj

function display(){
    console.log(this) //window obj inside the browser
}
display()

let myobj={
    name: 'Mrinal',
    age: 25,
    myFn1: function(){
        console.log(this)
    }

}
myobj.myFn1()// results in object itself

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