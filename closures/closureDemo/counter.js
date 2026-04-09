function counter(){
    let counter=0;
    return{
        increment(){
            counter++
            return counter;
        },
        decrement(){
            counter--;
            return counter
        },
        reset(){
            counter=0;
            return counter;

        }
    }
}
let examCounter=counter();
console.log(examCounter.increment())
console.log(examCounter.increment())
console.log(examCounter.increment())
console.log(examCounter.increment())