let cache={};
function getData(key,data=null){
    if(cache[key]){
        console.log("data from cache");
        return cache[key];
    }else{
        console.log("data from server");
        // let data=fetchDataFromServer(key);
        cache[key]=data;
        return data;
    }

}
function fetchDataFromServer(key){
    return "data for"+key;
}
console.log(getData("user1",fetchDataFromServer("user1")))

console.log(getData("user1",fetchDataFromServer("user1")))

console.log(getData("user2",fetchDataFromServer("user2")))