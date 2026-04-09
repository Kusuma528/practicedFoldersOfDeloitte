function helloThis(){
    return function(){
    console.log("inside",this);
    return this;
    }
}
console.log("global",this==helloThis());