function bankAccount(initialBalance){
    let balance = initialBalance; 

    return {
        deposit(amount){
            balance += amount;
            return balance;
        },
        withdrawal(amount){
            if(amount > balance){
                console.log("Insufficient balance");
                return balance; 
            }
            balance -= amount;
            return balance;
        },
        getBalance(){
            return balance;
        }
    };
}

const myBankAccount = bankAccount(10000);

myBankAccount.deposit(1000);
myBankAccount.withdrawal(200);

console.log(myBankAccount.getBalance());