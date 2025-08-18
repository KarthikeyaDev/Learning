//some method

// some: condition check: to get true or false based on a condition
//it will return true if even 1 element satisfies the condition
const transactions = [-1000,-3000,5000,-8000,-3800,-4500]
let resultSome = transactions.some((n)=>{
    return n>0
})

console.log(resultSome)

//every method
//every condition must be satisfied to be true

let resultEvery= transactions.every((n)=>{
    return n>0
})

console.log(resultEvery)