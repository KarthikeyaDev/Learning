class Person{
    constructor(_name,_age){
        this.name = _name
        this.age = _age
    }
    welcome(){
        console.log(`Welcome ${this.name} your age is ${this.age}`)
    }
}

let Person1 = new Person('Steve',25)
let Person2 = new Person('Adam',30)

Person2.welcome()

console.log(Person1)