async function test(){
    console.log("inside test")
    await Promise.resolve("resolved").then((res)=>{
        console.log("after test completion")

    });
    console.log("after test completion")

}
console.log("Start")
test()
console.log("End")