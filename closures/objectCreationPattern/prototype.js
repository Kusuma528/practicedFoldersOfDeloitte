function student (name,age){
   
    this.name=name,
    this.age=age;
   
}
student.prototype.study=function(){
    console.log(this.name,this.age);
}

let kusuma=new student("KUSUMA",22)
let lidiya=new student("LIDIYA",29)
let sneha= new student("SNEHA",22)

kusuma.study()
lidiya.study()
sneha.study()