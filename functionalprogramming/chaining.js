let arr= [
    {name: 'A', age:14,gender:'M'},
    {name: 'B', age:14,gender:'M'},
    {name: 'C', age:41,gender:'M'},
    {name: 'D', age:34,gender:'F'},
    {name: 'E', age:20,gender:'M'},
    {name: 'F', age:28,gender:'F'},
    {name: 'G', age:36,gender:'M'},
    {name: 'H', age:47,gender:'F'},
]
//Age of all males
let males = arr.filter(function(obj){
    return obj.gender == 'M'
}).map(function(male){
    return male.age

})

console.log(males)

//from transactions array filter out positive elements and calculate the total amount
//use filter and reduce 
const transactions = [1000,3000,5000,-8000,3800,-4500]

let positiveTran= transactions.filter((num)=>{
    return num>0
}).reduce((acc,value)=>{
    let TotalAmount = acc+value
    return TotalAmount

},0)
console.log(positiveTran)