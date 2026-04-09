function trimData(str) {
    return str.trim();
}

function toLower(str) {
    return str.toLowerCase();
}

function addMessage(str) {
    return "Result: " + str;
}


function pipe(...fns) {
    return function(data) {
        return fns.reduce((acc, fn) => fn(acc), data);
    };
}

// create pipeline
const processData = pipe(
    trimData,
    toLower,
    addMessage
);
let data="   hello WORld"

console.log(processData(data));