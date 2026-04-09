// const list=document.createElememnt('ul');
// const firstItem=document.createElement('li')
// firstItem.textContent='first item'
// list.appendChild(firstItem)
// document.body.appendChild(list)

// Function to create a list dynamically
let createList=(type,items,parent=document.body)=>{
    const list=document.createElement(type);
    for(let item of items){
    const listItem=document.createElement('li')
    listItem.textContent=item;
    listItem.style.color='blue';
    listItem.style.fontSize='18px'
    list.appendChild(listItem);
    }
    parent.appendChild(list);
}
createList("ol",["kusu","sneha","lidi"])
createList("ul",["kusu","sneha","lidi"])
let applyStyling=(element,style={
    backgroundColor:'yellow',color:'red',fontSize:'20px'
})
    for (let key in style){
        element.style[key]=style[key]
    }
