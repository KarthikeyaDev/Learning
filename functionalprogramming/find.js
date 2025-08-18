const transactions = [1000,3000,5000,-8000,3800,-4500]

let firstWithdrawl = transactions.find(function(n){
    return n<0
}
)

console.log(firstWithdrawl)

let firstWithdrawlIndex= transactions.findIndex((n)=>{
    return n<0
})

console.log(firstWithdrawlIndex)