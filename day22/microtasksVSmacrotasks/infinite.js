function loop() {
  Promise.resolve().then(()=>{
    console.log("microtask executed");
    loop();
  });
}

loop();