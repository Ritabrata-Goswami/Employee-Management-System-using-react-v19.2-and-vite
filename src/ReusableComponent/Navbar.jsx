import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../Auth";
import LogoutBtn from "./Logout";
import "./Navbar.css";

const NavBar =()=>{
    const {getType,getRowId} = useAuth();

    return(
        <div>
            <div className="navbar-container">

                {
                    (getType === 0) ? (
                        <ul>
                            <li><Link className="link" to={`/Admin?rowId=${getRowId}&loginTypeId=${getType}`}>Home</Link></li>
                            <li><Link className="link" to={`/EmpTypeEntry?rowId=${getRowId}&loginTypeId=${getType}`}>Employee Types</Link></li>
                            <li><Link className="link" to={`/EmpMasterEntry?rowId=${getRowId}&loginTypeId=${getType}`}>Employee Master Entry</Link></li>
                            <li><Link className="link" to={`/EmpMasterList?rowId=${getRowId}&loginTypeId=${getType}`}>Employee Master List</Link></li>
                        </ul>
                    ) :(
                        <ul>
                            <li></li>
                        </ul>
                    )
                }

                <LogoutBtn />
            </div>
        </div>
    );
}
export default NavBar;