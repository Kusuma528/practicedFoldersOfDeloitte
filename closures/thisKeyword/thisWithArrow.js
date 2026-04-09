// "use strict"
// let testWith=()=>{
//     console.log("outer arrow function",this)
//     return()=>console.log("this with arrow",this);
// }
// testWith()();
let user={
    name:"kusuma",
    age:25,
    greet:()=>{
        console.log("arrow",this);
        console.log(`hello ${this.name}`)
    }
}
let user2={
    name:"kusuma",
    age:25,
    greet:function(){
        console.log(this);
        console.log(`hello ${this.name}`)
    }
}
user.greet();
user2.greet();
