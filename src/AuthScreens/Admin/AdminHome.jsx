import React, {useEffect, useState} from "react";
import NavBar from "../../ReusableComponent/Navbar";
import "./AdminHome.css";

const AdminHome = () => {
    
    return(
        <div>
            <NavBar />
            <div className="admin-container">
                <h2>Welcome To Admin Panel</h2>
                <div className="personal-info-container">
                    
                </div>
            </div>
        </div>
    );
}
export default AdminHome;