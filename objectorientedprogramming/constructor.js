function createCar(_name,_company,_color){
    this.name = _name
    this.company = _company
    this.color = _color

    this.drive = function(){
        console.log(`I am driving ${this.name} and it is of ${this.color} color`)// method 
    }
    

}
//whenever we use a new keyword with the function then if we use this keyword then it will become a constructor
//the constructor points this keyword to the empty object.
let car1 = new createCar('X4','BMW','Red')

console.log(car1)

car1.drive()