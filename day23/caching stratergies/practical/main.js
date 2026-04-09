const cache={};
const url="https://jsonplaceholder.typicode.com/todos/1"
async function cacheAPI(url) {
    if(cache[url]){
        console.log("data from cache")
        return cache[url];
    }
    else{
        console.log("data from server")
        const apiResponse=fetch(url);
        const data=(await apiResponse).json();
        cache[url]=data;
        return data;
    }
    
}
let test=async(url)=>{
const result = await cacheAPI(url);
console.log("result",result);
}
await test(url);


 function  cacheApiWithExpiry(key,value){
    cacheApiWithExpiry[key]={
        data:value,
        if(Date.now()<cacheWithExpiry[key].expiry){
            console.log("data from cache");
            return cacheWithExpiry[key].data;

        }else{
            console
        }
    }
}