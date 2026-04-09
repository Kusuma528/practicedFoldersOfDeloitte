async function test() {
     console.log("1");
    await Promise.resolve();
    console.log("2");
    await Promise.resolve();
    console.log("3");
    console.log("end");
    
    
}

async function test2() {
    console.log("4");
    await Promise.resolve();
    console.log("5");
    await Promise.resolve();
    console.log("6");
    console.log("end");
    
}

test();
test2();