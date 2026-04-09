Promise.resolve(1).then((res)=>{
    throw new Error ("something went wrong");
})
.catch((err)=>{
    console.error(err);
});