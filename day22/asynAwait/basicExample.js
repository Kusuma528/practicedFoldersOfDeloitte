async function  test() {
    return "hello"
    
}
test().then(console.log)
let result=await test();
console.log("promise result",result);

