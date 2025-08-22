//how to produce promise

let myPromise = new Promise((resolve,reject)=>{
    const a =4
    const b=5

    setTimeout(()=>{
        if(a==b){
            resolve('The values are equal')
        }
        else{
            reject('the values were not equal')
        }
    }, 2000)


})


//pending state
console.log(myPromise)

//fulfilled state - then method

myPromise.then((result)=>{
    console.log(result)
}).catch((FailedResult)=>{
    console.log(FailedResult)
})
