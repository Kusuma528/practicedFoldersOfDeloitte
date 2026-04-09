function processUserInfo(callBack){
    return callBack("deepa");
}
function greet(name){
    return `hello ${name}`
}
console.log(processUserInfo(greet))
