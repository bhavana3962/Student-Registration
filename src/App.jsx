import React, { useState } from 'react'
import "./App.css";

export default function App() {
  const[formData,setFormData]=useState({
    name:'',
    phone:'',
    email:'',
    course:'',
  });

  const[errors,setError]=useState({});

  const handleChange =(e)=>{
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const validation= () =>{
    let newError={};

    if(!formData.name.trim()) newError.name="Name is required";
    if(!formData.email.includes("@")) newError.email="Valid email required";
    if(formData.phone.length!==10) newError.phone="phone number must be 10 digits";
    if(!formData.course) newError.course="Select course";

    setError(newError);
    return Object.keys(newError).length===0;
  };

  const handelSubmit=(e)=>{
    e.preventDefault();

    if(validation())
    {
      alert("Student Registered Successfully");
      console.log("Submitted Data:",formData);
    }
  }

  return (
    <div className='container'>
      <h2 className='heading'>Student Registration Form</h2>
     <form className="form" onSubmit={handelSubmit}>

        <div className="form-group">
          <label>Student Name:</label>
          <input type="text" name="name" onChange={handleChange} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" onChange={handleChange} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Phone No:</label>
          <input type="number" name="phone" onChange={handleChange} />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label>Course:</label>
          <select name="course" onChange={handleChange}>
            <option value="">Select Course</option>
            <option value="BCA">BCA</option>
            <option value="BSC CS">BSC CS</option>
            <option value="BCOM">BCom</option>
          </select>
          {errors.course && <p className="error">{errors.course}</p>}
        </div>

        <button className="btn" type="submit">Register</button>
      </form>

    </div>
  )
}
