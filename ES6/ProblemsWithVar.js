//var a =21
var a=35//Redeclaration of variable

console.log(a)

if(a==35){
   var b = 40
   console.log(b) 
} //Variables declared with var keyward are not blocked scoped they are function scoped
console.log(b)

function test(){
    var c =100
    console.log(c)

}
test()

console.log(c)