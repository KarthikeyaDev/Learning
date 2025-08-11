// Array provides us an orderd collection of data

var arr = [12,'Ferrari',false,12.5]
console.log(arr)

// accessing elements 
var a = arr[2]

console.log(arr[3],a)

//replacing index elements

arr[1]="Rolls Royce"
console.log(arr)
console.log('the length of the array is ',arr.length)


var arr2 = [12,56,58,14]
var a= arr2.pop()
console.log(a)
console.log('popped array', arr2)

 arr2.push(100)
console.log('pushed array', arr2)

var d = arr2.shift()
console.log(d)

console.log('shifted array', arr2)

arr2.unshift(102)
console.log('Unshifted Array', arr2)