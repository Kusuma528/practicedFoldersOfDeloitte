(function(){
    console.log("runs immediately")
})();

(async function(...name){
    promiseHooks.resolve(...name);

})("kusuma","anu")