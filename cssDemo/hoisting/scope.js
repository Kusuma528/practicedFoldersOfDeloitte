let a=10;

function outer(){
    let b=20;
    function inner(){
        let c=20;
        console.log(a,b,c)
    }
    inner(0);
}
outer();
console.log(b);