const mobile={
    company:"lava",
    model:"lava2",
    price:2000,
    color:Red,
    makeCall:function(){
        return "I am able to make call";
    },
    ring:function(){
        return "i am able to ring";
    }

}
function student(name,age,course){
    return{
        name:name,
        age:age,
        course:course,
        makeCall:function(){
            return "i am able to make calls";
        },
        ring:function(){
            return "i am able to ring"
        }
    }
}
let kusu=new  student("kusuma",20,"java")
console.log(kusu.name);