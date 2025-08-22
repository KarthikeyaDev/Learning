function PlaceOrder(drink) {
    return new Promise((resolve, reject) => {
        if (drink === 'coffee') 
            { 
            resolve('order for coffee received');
        } 
        else
             {
            reject('other orders rejected');
        }
    })
}


function processOrder(order){
    return new Promise((resolve) => {
        console.log('order is being processed')
        resolve(`${order} and is Serverd`)
    })
}

//PlaceOrder('coffee').then((orderPlaced)=>{
   // console.log(orderPlaced)
   // let orderIsProcessed = processOrder(orderPlaced)
   // return orderIsProcessed
//}).then((processOrder)=>{
    //console.log(processOrder)

//}).catch((error) => {
        //console.log('Error:', error)
    //})  //solution with promises

    //Async Await

 async function ServeOrder(){
    try{
        let orderPlaced = await PlaceOrder('tea')
    console.log(orderPlaced)
    let orderIsProcessed = await processOrder(orderPlaced)
    console.log(orderIsProcessed)

    }
    catch(error){
        console.log(error)

    }
  
 }

 ServeOrder()

//Promise race:
//  Promise.race() takes an array of promises and returns a new promise that resolves or rejects as soon as the first promise in the array does.

//Whichever promise settles first (whether resolve or reject), wins the race.

//The result of that first-settled promise becomes the result of the whole race

 const firstPromise = new Promise((res, rej) => {
 setTimeout(res, 500, 'one');
});

const secondPromise = new Promise((res, rej) => {
 setTimeout(res, 100, 'two');
});
Promise.race([firstPromise, secondPromise]).then(res => console.log(res));