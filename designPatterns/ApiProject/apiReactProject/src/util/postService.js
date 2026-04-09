import {getPosts} from '../services/postService'
async function checkApiCall(){
    try{
        const result=await getPosts("https://jsonplaceholder.typicode.com/posts");
        console.log("result",result);
        return result;
    }catch(e){
        let error={
            "message":"api filed with error",
            "status":"failed",
            "code":e
        }
        return error;
    }
} 
const response=await checkApiCall();
console.log("response",response);