Promise.resolve(1).then((res)=>{
    console.log(res);
});
setTimeout(()=>{
    console.log("timeout callback")
},0);
console.log("sync log")