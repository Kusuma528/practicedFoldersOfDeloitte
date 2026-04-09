function outerfunction(){
    let name = "kusuma";

    function innerfunction(){
        console.log(name);
    }

    return innerfunction; 
}

let inner = outerfunction(); 
inner(); 
