// in js objects are keyvalue pair

var person= {
    firstName: 'Adam',
    secondName: 'Smith',
    age: 28,
    IsownsCar: false

}

console.log(person)

//dot notation
console.log(person.age)

//bracket notation

console.log(person['firstName'])

var cap ={
    firstName: 'Steve',
    lastName: 'Markus',
    age: 105,
    friends: ['Brucely','Roman','Tony stark'],
    isAvenger: true,
    address: {
            state: 'New York',
            city: {
                name: 'Broklyin',
                pincode: 500062
            }
    
    }
}

console.log(cap.friends[2])

console.log(cap.address.city.name)// Broklyin
cap.isAvenger= false
console.log(cap)
cap.movies= ['age of ultron','civil war','first avenger']
console.log(cap)