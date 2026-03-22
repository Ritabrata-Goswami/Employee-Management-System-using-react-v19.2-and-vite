import React, {useState} from "react";
import { useAuth } from "../Auth";


const LogoutBtn = () => {
    const { Logout } = useAuth();

    return(
        <div>
            <button onClick={()=>Logout()} style={{
                padding:"7px 15px",
                backgroundColor:"#d9534f",
                color:"white",
                border:"none",
                borderRadius:"15px",
                cursor:"pointer",
                fontSize:"10px",
            }}><i className="fa fa-power-off"></i> Logout</button>
        </div>
    );
}
export default LogoutBtn;