import React, {useEffect, useState} from "react";
import NavBar from "../../ReusableComponent/Navbar";
import "./AdminHome.css";

const EmpMasterList = () => {
    
    return(
        <div>
            <NavBar />
            <div className="emp-master-list-container">
                <h2>Welcome To Employee Master List</h2>
            </div>
        </div>
    );
}
export default EmpMasterList;