var scores = [60,90,70,85]
//syntax
for(var score of scores){
    console.log(score)
}

//method - entries()

var colors = ['Yellow','Purpile','Green','Pink']

for(var[index, color] of colors.entries()){
    console.log(index+"->"+color)
}