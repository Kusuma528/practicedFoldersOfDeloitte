Promise.resolve()
  .then(() => {
    console.log("First then");
    return "Data from first then"; 
  })
  .then(data => {
    console.log("second then received",data);
    return "data from second then";
  }).then(data =>{
    console.log("third then received",data);
  }).catch(error=>{
    console.error("error in promise chain",error)
  }).finally(()=>{
    console.log("promise chain completed");
  });
console.log("this will log before the promise chain completes")

