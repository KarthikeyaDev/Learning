// converting transaction rupiees into dollar using map functions
// Map will loop through every element of your array and will perform specific operations that you have provided
// Mp methos will always provide new array with your results
const transactions = [1000,3000,5000,-8000,3800,-4500]

const intoDollar =80

let transactionInDollars =transactions.map((amount)=>{
    return (amount/intoDollar).toFixed(0)
})
console.log(transactionInDollars)

// using for each it is inside scoped and returns only values not in array
let transactionInDollars1 =transactions.map((amount)=>{
    console.log((amount/intoDollar).toFixed(0))
})