let promise = new Promise((resolve, reject) => {
    let success=false;
    if(success){
        resolve("promise resolved successfully")
    }else{
        reject("promise rejected")
    }
 
});
promise.then((message)=>{
    console,log(message);
}).catch((error)=>{
    console.log(error);
})