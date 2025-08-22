class Person{
    constructor(_name,_age){
        this.name= _name
        this.age=_age
    }

    welcome(){
        console.log(`welcome ${this.name}`)
    }

}

class Teacher extends Person{
    constructor(_name,_age,_ClassStrength){
        super(_name,_age)
        this.ClassStrength= _ClassStrength
    }

    test(){
        super.welcome()
    }

}

class Student extends Person{
    constructor(_name,_age,_cgpa){
        super(_name,_age)
        this.cgpa= _cgpa
    }

}

let Person1 = new Person('Adam',25)
let Teacher1 = new Teacher('Steve',30,76)
let Student1 = new Student('Mark',20,7.0)
console.log(Person1)
console.log(Teacher1)
console.log(Student1)

Teacher1.test()