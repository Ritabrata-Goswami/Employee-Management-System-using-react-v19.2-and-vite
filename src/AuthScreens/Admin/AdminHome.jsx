import React, {useEffect, useState} from "react";
import NavBar from "../../ReusableComponent/Navbar";
import "./AdminHome.css";

const AdminHome = () => {
    const [getUserName, setUserName] = useState("");
    const [getDept, setDept] = useState("");
    const [getJoiningDt, setJoiningDt] = useState("");
    useEffect(()=>{
        const getUserInfoObj = JSON.parse(localStorage.getItem("UserInfo")) ?? null;
        if(getUserInfoObj){
            setUserName(getUserInfoObj.Name);
            setDept(getUserInfoObj.Dept);
            setJoiningDt(getUserInfoObj.JoiningDt);
        }
    },[]);

    return(
        <div>
            <NavBar />
            <div className="admin-container">
                <h2>Welcome To Admin Panel</h2>
                <div className="personal-info-container">
                    <div className="personal-info-fld-container">
                        <div className="info-label">Name: </div>
                        <div className="info-value">{getUserName}</div>
                    </div>
                    <div className="personal-info-fld-container">
                        <div className="info-label">Department: </div>
                        <div className="info-value">{getDept}</div>
                    </div>
                    <div className="personal-info-fld-container">
                        <div className="info-label">Joining Date: </div>
                        <div className="info-value">{getJoiningDt}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default AdminHome;