let students=["kusuma","sneha","lidiya"]
let studentsObject=[{name:"kusuma",age:30},{name:"sneha",age:25},{name:"lidiya",age:20}]
function arrayOperation(array,fn){
    return array.filter((value)=>fn(value))


}
function filtersting(value){
    return value!=="kusuma"
}
function filterobject(value){
    return value!=="sneha";
}
console.log(arrayOperation(students,filtersting))