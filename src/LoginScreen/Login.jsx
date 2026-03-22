import React, {useState,useEffect} from "react";
import axios from "axios";
import "./Login.css";
import { useAuth } from "../Auth";

const Login = () => {
    const {Login} =useAuth();
    const [getFieldValues, setFieldValues] = useState({});
    const [getPassToggle, setPassToggle] = useState(false);

    const getFieldValue =(e)=>{
        const fieldName =e.target.name;
        const fieldValue = e.target.value;
        setFieldValues((prev)=>({
            ...prev,
            [fieldName]:fieldValue
        })); 
    }
    const submitForm =async(e)=>{
        e.preventDefault();

        // console.log(getFieldValues);
        await Login(getFieldValues);
    }
    const passwordToggle=(bool)=>{
        setPassToggle(bool);
    }

    return(
        <div>
            <div className="parent-container">
                <h1>Login</h1>
                <div className="second-hdr-container">
                    <div className="second-hdr-txt">Employee Management System</div>
                </div>
                <form onSubmit={submitForm} className="form-container">
                    <div className="input-container">
                        <label htmlFor="username">Username: </label>
                        <input type="text" id="username" name="LoginId" placeholder="Enter username..." onChange={getFieldValue} required />
                    </div>
                    <div className="input-container">
                        <label htmlFor="password">Password: </label>
                        <input type={(getPassToggle) ? "text" : "password"} id="password" name="LoginPass" placeholder="Enter password..." onChange={getFieldValue} required />
                    </div>
                    <div className="icon-container">
                        {
                            (getPassToggle) ? (
                                <>
                                    <i className="fa fa-eye-slash" onClick={()=>passwordToggle(false)}></i>
                                </>
                            ) :(
                                <>
                                    <i className="fa fa-eye" onClick={()=>passwordToggle(true)}></i>
                                </>
                            )
                        }
                    </div>
                    <div className="input-container">
                        <label htmlFor="type">Type: </label>
                        <select name="Type" id="type" onChange={getFieldValue} required>
                            <option value="">Select Type</option>
                            <option value="0">Admin</option>
                            <option value="1">Employee</option>
                        </select>
                    </div>
                    <button type="submit" className="submit-btn">Login</button>
                </form>
            </div>
        </div>
    );
}
export default Login;