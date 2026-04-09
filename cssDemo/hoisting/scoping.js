let x=10;

function shadowing(){
    let x=20;
    console.log(x);
}
shadowing();
console.log(x);
