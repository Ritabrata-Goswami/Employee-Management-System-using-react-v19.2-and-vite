import React, {useEffect, useState} from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useAuth } from "../../Auth";
import NavBar from "../../ReusableComponent/Navbar";
import "./EmpTypeEntry.css";


const EmpTypeEntry = () => {
    const {Logout} =useAuth();
    const [getEmpTypeList, setEmpTypeList] = useState([]);
    const [getFormData, setFormData] = useState({});

    const getFieldData =(e)=>{
        const fldName = e.target.name;
        const fldValue = e.target.value;
        setFormData((prev)=>({
            ...prev,
            [fldName]: fldValue
        }));
    }
    async function fetchType() {
        const getUserInfoObj = JSON.parse(localStorage.getItem("UserInfo")) ?? null;
        await axios({
            method:"GET",
            url:"https://localhost:7071/api/v1/Admin/GetEmpTypeMaster",
            headers:{
                "Authorization":`Bearer ${getUserInfoObj.AuthToken}`
            }
        }).then((res)=>{
            // console.log(res.data.empMasterList);
            setEmpTypeList(res.data.empMasterList);
        }).catch((err)=>{
            const statusCode = err.response?.status;
            if(statusCode === 401){
                localStorage.removeItem("UserInfo");
                Logout();
                Swal.fire({
                    icon:"error",
                    title:"Exception",
                    text:"Unauthorized! Your session has expired, please login again.",
                    showCloseButton:false,
                    showCancelButton:true,
                    showConfirmButton:false,
                    cancelButtonText:"Close",
                    cancelButtonColor:"#ed2853",
                });
                return;
            }
            const errMsg = err.response?.data?.statusMsg || err.message || "Exception, something went wrong in backend services!"; 
            Swal.fire({
                icon:"error",
                title:"Exception",
                text:errMsg,
                showCloseButton:false,
                showCancelButton:true,
                showConfirmButton:false,
                cancelButtonText:"Close",
                cancelButtonColor:"#ed2853",
            });
        });
    }
    useEffect(()=>{
        fetchType();
    },[]);

    function handleDelete(id){
        //
    }
    async function SubmitFormData(e){
        e.preventDefault();

        // console.log(getFormData);
        const getUserInfoObj = JSON.parse(localStorage.getItem("UserInfo")) ?? null;
        await axios({
            method:"POST",
            url:"https://localhost:7071/api/v1/Admin/AddEmpTypeMaster",
            headers:{
                "Authorization":`Bearer ${getUserInfoObj.AuthToken}`
            },
            data: getFormData
        }).then((res)=>{
            fetchType();
            Swal.fire({
                icon:"success",
                title:"Success",
                text:res.data.statusMsg,
                showCloseButton:true,
                showCancelButton:false,
                confirmButtonText:"OK",
                confirmButtonColor:"#0d78db",
            });
        }).catch((err)=>{
            const statusCode = err.response?.status;
            if(statusCode === 401){
                localStorage.removeItem("UserInfo");
                Logout();
                Swal.fire({
                    icon:"error",
                    title:"Exception",
                    text:"Unauthorized! Your session has expired, please login again.",
                    showCloseButton:false,
                    showCancelButton:true,
                    showConfirmButton:false,
                    cancelButtonText:"Close",
                    cancelButtonColor:"#ed2853",
                });
                return;
            }
            const errMsg = err.response?.data?.statusMsg || err.message || "Exception, something went wrong in backend services!"; 
            Swal.fire({
                icon:"error",
                title:"Exception",
                text:errMsg,
                showCloseButton:false,
                showCancelButton:true,
                showConfirmButton:false,
                cancelButtonText:"Close",
                cancelButtonColor:"#ed2853",
            });
        });
    }

    return(
        <div>
            <NavBar />
            <div className="emp-type-main-container">
                <h2>Welcome To Employee Type Entry</h2>
                <div className="emp-type-sub-container">
                    <div className="emp-type-form-container">
                        <form className="emp-type-form" onSubmit={SubmitFormData}>
                            <div className="fld-container">
                                <label>Enter Employee Type: </label>
                                <input type="text" name="Name" placeholder="Enter Employee Type" onChange={getFieldData} required />
                            </div>
                            <div className="emp-type-btn-container">
                                <button className="btn btn-form-submit" type="submit">Submit</button>
                            </div>
                        </form>
                    </div>
                    <div className="emp-type-display-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Row Id</th>
                                    <th>Employee Type</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    getEmpTypeList.map((val,index)=>(
                                        <tr key={index}>
                                            <td>{val.id}</td>
                                            <td>{val.name}</td>
                                            <td>
                                                <button className="btn btn-danger" onClick={() => handleDelete(val.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default EmpTypeEntry;