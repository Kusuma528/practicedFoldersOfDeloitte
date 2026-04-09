//factory based
function user(name,email,phone,password){
    return{
        name,
        email,
        phone,
        password
    }
}
const user1=user("kusuma","kusu@gmail.com",321,1234)
console.log(user1)


//constructor based
function CreateUser(name,age){
    this.name=name
    this.age=age
}

const  kusuma=new CreateUser("sneha",21)
console.log(kusuma)


function userByType(name,email,phone,password,type){
    switch(type){
        case"emp":return {name:name,email:email};
        case"trainer":return {name:name,email:email,phone:phone};
        case "student":return {name:name,email:email,phone:phone,password:password};
    }
}
const emp=new userByType("kusuma","kusu@gmail.com",234,123,"emp")
console.log(emp)

const appConfig=(function(){
    let instance;
    function createInstance(){
        return{
            name:"sneha",
            role:"trainer"
        }
    }
    return function getInstance(){
        if(!instance){
            console.log("new creation need")
            instance=createInstance();
        }else{
            console.log("no need to new instance")

            return instance;
        }
    }
})()
appConfig();
appConfig();

/*******module */
const counter=(function(){
    let counter=0;
    function increment(){
        counter++;
    }
    function decrement(){
        counter--;
    }
    function getCount(){
        return counter;
    }
    return {increment,
        decrement,
        getCount
    }
})()
counter.increment();
counter.increment();
counter.decrement();
console.log(counter.getCount());

/***observer**/


class Subject {
    constructor() {
        this.observers = [];
    }

    subscribe(observer) {
        this.observers.push(observer);
    }

    unsubscribe(removeObserver) {
        this.observers = this.observers.filter(
            (observer) => observer !== removeObserver
        );
    }

    notify(data) {
        this.observers.forEach((observer) => {
            observer(data);
        });
    }
}

let newSubject = new Subject();

function subscriber(news) {
    console.log("subscriber:", news);
}

function subscriber2(news) {
    console.log("subscriber2:", news);
}

newSubject.subscribe(subscriber);
newSubject.subscribe(subscriber2);

newSubject.notify("hello guys");


/****strategy */

const payment={
    upi(amount){
        console.log("payment done by upi",amount);

    },
    netBanking(amount){
        console.log("payment done by netBanking",amount);
    },
    card(amount){
        console.log("payment done by card",amount);
    }
}
payment.upi(200);
payment.netBanking(1000)
payment.card(50000);

//decorator
function car(model,price,company,name){
    return{
        model:model,
        price:price,
        company:company,
        features:["Airbags","Power Starting"],
        name:name
    }
}
const nexon=car("plus plus",50000,"tata","nexon")
function addSunroof(car){
    car.price+=2000;
    car.features.push("Sunroof");
    return car;
}
function addMusicPlay(car){
    car.price+=1000;
    car.features.push("harman music system");
    return car;
}
addSunroof(nexon);
addMusicPlay(nexon);
console.log(nexon);

//facade

const orderplacement={
    orderReceived(){
        console.log("order received");
    },
    orderpaymentDone(){
        console.log("payment done");
    },
    orderPacked(){
        console.log("order packed");
    },
    orderDispatched(){
        console.log("order dispatched for delivery")

    },
    orderDelivered(){
        console.log("order delivered")
    }

}
function processOrder(){
    orderplacement.orderReceived();
    orderplacement.orderpaymentDone();
    orderplacement.orderPacked();
    orderplacement.orderDispatched();
    orderplacement.orderDelivered();
}
processOrder();

//adapter

function oldUser(name){
    return{
        name:name,
        getUserName:function(){
            return this.name;
        }
    }
}
function newUser(oldUser){
    return{
        getName:function(){
            return oldUser.getUserName();
        }
    }
}
const oldUser1=oldUser("avichal")
const newUser1=newUser(oldUser1);
console.log(newUser1.getName());

