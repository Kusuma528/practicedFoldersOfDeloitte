async function test(){
    let h1=document.querySelector('h1');
    console.log('before script')
    console.log(h1);
    await new Promise(resolve=>setTimeout(resolve,3000));
    console.log('after script');
    h1.innerHTML="changed by script after 3 seconds";
    console.log(h1)

}
test();


