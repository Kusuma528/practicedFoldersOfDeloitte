let personBehaviour={
    speak:function(name){
        console.log("i can speak",name);
    }
}
let employee={
    name:"kusuma",
    age:20,
    work:function(){
        console.log(this.name,"working as leader")
    }

}
employee.__proto__=personBehaviour
let developer={
    role:"software Architect"

}
developer.__proto__=employee

console.log(developer.name)
developer.speak("kusuma")
developer.work();