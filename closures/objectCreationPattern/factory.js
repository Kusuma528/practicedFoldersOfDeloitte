function student (name,age){
   
    this.name=name,
    this.age=age,
    this.study=function(){
        console.log(this.name)
    }
}

let kusuma=new student("KUSUMA",22)
let lidiya=new student("LIDIYA",29)
let sneha= new student("SNEHA",22)

kusuma.study()
lidiya.study()
sneha.study()

