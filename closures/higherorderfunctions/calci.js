function calculator(n1,n2,fn){
    return fn(n1,n2)
}
function add(n1,n2){
    return n1+n2
}
function sub(n1,n2){
    return n1-n2
}
function multiply(n1,n2){
    return n1*n2
}
function divide(n1,n2){
    return n1/n2
}
console.log("sum",calculator(10,20,add))
console.log("sub",calculator(10,20,sub))
console.log("multiply",calculator(10,20,multiply))
console.log("division",calculator(10,20,divide))

