Promise.resolve().then(()=>{
    console.log("microtask 1");
});
setTimeout(()=>{
    console.log("macrotask 1");
},0)
Promise.resolve().then(()=>{
    console.log("microtask 2")
});