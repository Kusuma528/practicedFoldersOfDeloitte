const swap = (a, b) => {
    let temp = a;
    a = b;
    b = temp;
    return [a, b];
};

let result = swap(5, 15);

console.log(result); 


const add = (a, b) => {
    return a + b;
};
console.log("sum",add(5,6))

const sqrtRoot=a=>a*a;
console.log(sqrtRoot(3))