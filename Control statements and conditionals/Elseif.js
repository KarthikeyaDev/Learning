// 90  to 100 -A
//70 TO 9 -B
//50 to 69 -C
//LOWER than 50 -F

var studentScore = 49

if(studentScore>90){
    console.log("Student has Scored an A")
}

else if(studentScore>=70 && studentScore<=89)
{
    console.log("Student has scored a B")
}

else if(studentScore>=50 && studentScore<=69)
{
    console.log("Student has scored a C")
}

else{
     console.log("Student has got an F")
}
