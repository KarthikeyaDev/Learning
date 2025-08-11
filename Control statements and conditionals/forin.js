//in java script the for-in loop allows you to loop through the properties of an object
//the statements of code found within the loop body will be executed once for each propertie of object

var colors = {
    primary: 'Blue',
    secondary: 'Red',
    teritary: 'white'
}
//syntax
for(var color in colors){
    console.log(color + '->'+ colors[color])

}
//Arrays
var colorsArray = ['Yellow','Purpile','Green','Pink']
for(color in colorsArray){
    console.log(color+ '->'+ colorsArray[color])
}