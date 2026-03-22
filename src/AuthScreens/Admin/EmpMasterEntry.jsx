import React, {useEffect, useState} from "react";
import NavBar from "../../ReusableComponent/Navbar";
import "./AdminHome.css";

const EmpMasterEntry = () => {
    
    return(
        <div>
            <NavBar />
            <div className="emp-master-entry-container">
                <h2>Welcome To Employee Master Entry</h2>
            </div>
        </div>
    );
}
export default EmpMasterEntry;