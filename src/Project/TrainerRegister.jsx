import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const TrainerRegister = () => {
    const naviget=useNavigate()
  const[value,setValue]=useState({
    name:"",
    email:"",
    password:"",
    contact:"",
    subject:"",

  })

  function handleSubmit(e){
    e.preventDefault();
    axios.post("http://localhost:5000/trainer", value).then((v)=>{
      console.log(v)
      naviget("/trainerLogin")
    })
  }
 
  function back(){
    naviget("/dataHome")
  }


  return (
   <div   className="container mt-5  ">
       <h1 className="mb-4 text-center fw-bold  text-dark">Trainer Register</h1>
  
    <div  className="mx-auto" style={{ maxWidth: "600px" }}>
    <form  onSubmit={handleSubmit}   className="p-4 border rounded shadow-sm     p-3 mb-2 bg-secondary text-light" >
       
      <div  className="mb-3">
      <label className="form-label fw-bold  " >Name:</label>
      <input type="text" className="form-control" 
         name="name" onChange={(e)=>setValue({...value,name:e.target.value})}
      /></div>

       <div className="mb-3">
      <label className="form-label fw-bold ">Email:</label>
      <input type="email"className="form-control"  
         name="email" onChange={(e)=>setValue({...value,email:e.target.value})}
      /></div>


        <div className="mb-3 ">
      <label className="form-label  fw-bold">Password:</label>
      <input type="text" className="form-control" 
       name="password" onChange={(e)=>setValue({...value,password:e.target.value})}
      /></div>

      
       <div className="mb-3">
      <label className="form-label fw-bold ">Contact:</label>
      <input type="text" className="form-control" 
       name="contact" onChange={(e)=>setValue({...value,contact:e.target.value})}
      /></div>


       <div className="mb-3">
       <label className="form-label fw-bold ">Subject:</label>
      <input type="text" className="form-control" 
       name="subject" onChange={(e)=>setValue({...value,subject:e.target.value})}
      /></div>

          <div className="d-flex justify-content-between mt-3">
        <button type="submit" className="btn btn-success me-2  fw-bold">Submit</button>
           <button type="button" className="btn btn-danger me-3 d-flex justify-content-end  fw-bold" onClick={back}>Back</button>
 </div>

    </form>
    </div>
    </div>
  )
}

export default TrainerRegister