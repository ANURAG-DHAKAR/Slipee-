import React from "react";
import {useFormik} from "formik";
import '../examples/SetTimeout.css';
export function SetTimeout(){
 const formik = useFormik({
    initialValues: {
      userName: '',
      email: '',
        password:'',
        salary:'',
    },
    onSubmit: (values) =>{
        console.log(values);
    }
 })
  return(
    <form onSubmit={formik.handleSubmit}>
        <label className="label">Name:</label>
        <input  className="input-field" type="text" name="userName" onChange={formik.handleChange} /> <br />
        <label className="label">Email</label>
        <input className="input-field" type="email" name="email" onChange={formik.handleChange} /> <br />
        <label className="label">PASSWORD</label>
        <input className="input-field" type="password" name="password" onChange={formik.handleChange} /> <br /> 
        <label className="label" >SALARY</label>
        <input  className="input-field"type="number" name="salary" onChange={formik.handleChange} /> <br />
        <button className="submit-btn" type="submit"><i className="bi-airplane-engines" ></i> Submit</button>   

    </form>
  )
}