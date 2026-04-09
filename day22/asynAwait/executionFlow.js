async function test(){
    console.log("test started");
    let result=await Promise.resolve();
    console.log(result);
    console.log("test ended");

}
test();