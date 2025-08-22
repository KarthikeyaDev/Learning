//setTimeout(cb,2000)
// Asynchronous function

console.log('Before')

function greet(){
    console.log('hello from setTimeout')

}
setTimeout(greet, 5000)
console.log('After')