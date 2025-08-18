function printFirstName(firstname, callback){
    console.log(firstname)
    callback('Rogers')
}

function printLastName(lastname){
console.log(lastname)
}

printFirstName('Steve', printLastName) // callback

// check even number
const isEven = (n) =>{
    return n%2 ==0
} 

let printResult = (evenfun, num)=>{
    const isNumEven = evenfun(num)
    console.log(`The number ${num} is an Even Number ${isNumEven}`)
}

printResult(isEven, 16)