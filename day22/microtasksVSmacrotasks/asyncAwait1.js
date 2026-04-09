function test(){
    console.log("start test")
    Promise.resolve().then(()=>{
        console.log("inside first then")
    });
    console.log("end test");
}
console.log("before calling the test");
test();
console.log("after calling the test")