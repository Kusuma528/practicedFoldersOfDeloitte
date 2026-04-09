fetch("https://jsonplaceholder.typicode.com/posts").then(response=> response.json())
    .then(data=>{
        console.log("data received:",data);
    })
    .catch(error=>{
        console.error("error fetching data:",error);
    }).finally(()=>{
        console.log("fetch operation completed");
    });
    console.log("this will log before the data is received")