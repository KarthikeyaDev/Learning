//sum of every element in an array
let num = [1,2,4,5,10]

//let sum = 0// accumulator
//for(let i=0;i<num.length;i++){
    //sum = sum+num[i]
//}

//console.log(sum)

//Reduce
// it will always return a single element as result
//it has 2 arguments accumulator and value

let result = num.reduce((acc,value)=>{
let updatedSum = acc+value
return updatedSum
},0 )

console.log(result)

//multiplication

let Mulresult = num.reduce((acc,value)=>{
let updatedMul = acc*value
return updatedMul
}, 1)

console.log(Mulresult)
