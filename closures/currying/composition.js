function total(a,b){
    return a+b;

}
function applytax(){
    return total+10

}
function payableAmount(total){
    return total-100

}
console.log(payableAmount(applytax(total(100,500))))