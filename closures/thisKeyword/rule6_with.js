function greet(){
    console.log("hello",this.name)
}
// function greet(city,country){
//     console.log("hello",this.name,city,country);
// }
let user={name:"kusumi"}
// greet.apply(user,["delhi","india"])
const bindgreet=greet.bind(user);
bindgreet();