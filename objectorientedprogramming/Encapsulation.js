//Encapsulation is nothing but encapsulating all the methods and object properties so that no one can access it outside the function or a class and modify its values.

class Person{
    constructor(_name,_age){
    var name = _name
    this.age = _age
     this.getName=()=>{
        return name
    }

    }
}

let Person1 = new Person('Adam',30)
console.log(Person1)

console.log(Person1.getName())