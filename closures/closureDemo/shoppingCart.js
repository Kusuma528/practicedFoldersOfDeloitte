function shoppinCart(){
    let items=[];
    return{
        addItem(item){
            items.push(item);
        },
        removeItem(item){
          items=  items.filter((value)=>value.name!=item.name);
        },
        getItems(){
            return [...items];
        },
        getTotal(){
            return items.reduce((sum,item)=> sum+item.price,0)
        }
    }
}
const shoop=shoppinCart();
shoop.addItem({name:"addidas shoe",price:100})
shoop.addItem({name:"T-Shirt",price:200})
shoop.addItem({name:"Dress",price:1000})
shoop.addItem({name:"pants",price:500})
console.log(shoop.getItems())
console.log(shoop.getTotal())