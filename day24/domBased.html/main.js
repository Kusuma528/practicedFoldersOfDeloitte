const myButton=document.getElementById("btn");
myButton.addEventListener('click',()=>{
    
    // letPlayWithInnerHtml(document.body,'innerHTML',"inner HTML effect")
    letPlayWithAny(document.body,'outerHTML',"OUTER HTML effect")
    console.log(eval())
})

const writeSomething=(content)=>{
    document.write(content);
}
const letPlayWithInnerHtml=(el,content)=>{
el.innerHTML=content;
}
const letPlayWithAny=(el,property,content)=>{
el[property]=content;
}

