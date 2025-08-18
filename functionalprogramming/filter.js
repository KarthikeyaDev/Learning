//check for even numbers in an array and put them in a seperate array using imperative way

//let n = [1,2,20,50,80,46]

//let evenArray=[]

//for (let i=0;i<n.length;i++){
    //if(n[i]%2 == 0){
        //evenArray.push(n[i])
    //}
    //}

    //console.log(evenArray)

    //filter 
    //filter returns the new array it will return all those elements that satisfies the specific condition
    //if the condition is true it will return the element for that condition and if it is false it will discard the element

    let num = [1,2,20,50,80,46]

    let evenNum = num.filter((n)=>{
        return n%2 == 0
    })

    console.log(evenNum)

    const transactions = [1000,3000,4000,2000,-898,3800,-4500]

    const depositedAmount = transactions.filter((amount)=>{
        return amount>0
    })

    console.log(depositedAmount)