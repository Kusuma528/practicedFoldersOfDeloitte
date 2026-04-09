import {isNumberEven} from "./numberHandler"

// findGreaterNumber(110,90,30);
findGreaterNumberWithTernary(110,990,1030)
// function findGreaterNumber(a,b,c){

// }
 function findGreaterNumberWithTernary(a,b,c){
    a>b?a>c ?console.log("a is greater",a):pconsole.log("c is greater",c):b>c ?
    console.log("b is greater ",b):console.log("c is greater",c);
}
function sumOfArgument(...a){
    let sum=0;
    a.forEach((value)=> sum+=value);
   console.log("sum",sum)
}

