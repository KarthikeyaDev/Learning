var a =2
//Impure functions
function addImpure(x){
    console.log(x+a)
    a++
}

addImpure(2)

addImpure(2)

addImpure(2)

//Pure Function : No external factor, use return and console.log outside the function scope

function addPure(x,a){
    return x+a
}

console.log(addPure(5,10))