//console.log(this)//Empty object

//function inside this result in global variable
//function display(){
   // console.log(this) //global object error
//}
//display()

//Accessing This keyword : function inside the object result in object itself
let myobj={
    name: 'Mrinal',
    age: 25,
    myFn1: function(){
        console.log(this.name)
    }

}
myobj.myFn1() // the result is reference to that particular object which it has created 
             // result: myobj

//object->func->func results in global object error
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