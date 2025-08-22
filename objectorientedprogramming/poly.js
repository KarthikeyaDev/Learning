class Animal {
  sound() {
    console.log('Animal makes different sounds')
  }
}

class Dog {
  sound() {
    console.log('Dogs Barks')
  }
}

class Cat {
  sound() {
    console.log('Cat Mews')
  }
}
//Polymorphism: We have created three different objects from 3 different classes. And inside all those we same function
let Animal1 = new Animal()
let tommy = new Dog()
Animal1.sound()
tommy.sound()