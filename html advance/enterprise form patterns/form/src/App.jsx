import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { TextField } from './components/TextField'

const FormState={
  data:{
    email:"",
    password:""
  },
  error:{
    email:"",
    password:""
  }
}

function App() {
  
  const [form, setForm] = useState(FormState.data)
  const [error,setErrors]=useState(FormState.error)

  const handleChange=(event)=>{
    const{name,value}=event.target;
    console.log("name" , name);
    console.log("value",value);
    setForm((pre)=>({
      ...pre,
      [name]:value
    }))
  }
  const validateFields=()=>{
    const validationError=error
    // console.log("form",form)

    if (form.email==""){
      validationError.email="sry invalid email";
    }
    else if(form.password==""){
      validationError.password="sry invalid password";
    }
    return validationError;
  }
  const handleSubmit=(event)=>{
    event.preventDefault();
    const errors = validateFields();
   
    if(Object.keys(errors).length>0){
      setErrors(error)
      console.log("errors",errors);
      return;
    }
    else{
      console.log(form)
    }
  
  }

  return (
    <form onSubmit={handleSubmit}>
      
           <TextField lbl="enter email" form={form} handleChange={handleChange}field='email'></TextField>
      <TextField lbl="enter password" form={form} handleChange={handleChange}field="password"></TextField>
      
      <button type='submit'>submit</button> 


    </form>
  )
}
export default App