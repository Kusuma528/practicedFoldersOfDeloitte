var a=10;
const user={name:"kusuma"}

function test(a,user){
    a=20;
    user.name="navya";
}
test(a,user)
console.log(a)
console.log(user)