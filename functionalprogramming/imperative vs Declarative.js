//imperative way of declaring involes approach,structure and logic used

//program to check whether a square of agiven number is even or not

const a=4

const asquared=a*a
let isEven
if(asquared % 2 ==0){
    isEven = true

}
else{
    isEven = false
}

console.log(isEven)

// Declarative way 

const checkForSquare= (x) => (x*x % 2 ==0 ? true : false) //ternary operator syntax ? and :

console.log(checkForSquare(5))