let timeoutfunction=(delay)=>{
    return new Promise((resolve)=>{
        setTimeout(fn,delay);
        resolve(`resolved after ${delay}ms`);
    })
}
let fn1=()=>console.log("function executed after timeout");
timeoutfunction(fn1,2000).then((res)=>{
    console.log(res);
});