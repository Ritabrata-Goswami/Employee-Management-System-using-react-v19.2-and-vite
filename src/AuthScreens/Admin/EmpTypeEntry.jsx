import React, {useEffect, useState} from "react";
import NavBar from "../../ReusableComponent/Navbar";
import "./AdminHome.css";

const EmpTypeEntry = () => {
    
    return(
        <div>
            <NavBar />
            <div className="emp-type-entry-container">
                <h2>Welcome To Employee Type Entry</h2>
            </div>
        </div>
    );
}
export default EmpTypeEntry;