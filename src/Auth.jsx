import React, { useState, useEffect, useContext, createContext } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate, useSearchParams } from 'react-router-dom';


const authContext = createContext(); 
const Auth =({children})=>{
    const navigation = useNavigate();
    const [getUrlParams, setUrlParams] =useSearchParams();
    const [getFlag, setFlag] =useState(false);
    const [getRowId, setRowId] = useState();
    const [getType, setType] = useState();
    const [getLoading, setLoading] =useState(false);

    useEffect(()=>{
        const getUserInfoObj = JSON.parse(localStorage.getItem("UserInfo")) ?? null;
        function getUserInfo(){
            if(getUserInfoObj){
                setFlag(getUserInfoObj.LoginFlag);
                setRowId(getUserInfoObj.RowId);
                setType(getUserInfoObj.Type);
            }else{
                localStorage.removeItem("UserInfo");
                navigation("/");
            }
        }
        function maintainUrlParams(){
            if(getUserInfoObj){
                // const urlParams = new URLSearchParams(window.location.search);
                if(getUrlParams.size < 2){
                    setUrlParams({
                        rowId: getUserInfoObj.RowId,
                        loginTypeId: getUserInfoObj.Type
                    });
                }
            }
        }
        getUserInfo();
        maintainUrlParams();
    },[]);
    const Login =async(PostPayload)=>{
        setLoading(true);
        await axios({
            method:"POST",
            url:"https://localhost:7071/api/v1/Login/Login",
            data:PostPayload
        }).then((res)=>{
            // console.log(res.data);
            const storeObj = {
                AuthToken:res.data.authToken,
                RowId: res.data.id,
                Type:res.data.loginType,
                Dept:res.data.dept,
                Name:res.data.name,
                JoiningDt: res.data.joiningDate,
                LoginFlag:true,
            };
            localStorage.setItem("UserInfo",JSON.stringify(storeObj));
            switch(res.data.loginType){
                case 0:
                    Swal.fire({
                        icon:"success",
                        title:"Success",
                        text:res.data.commonRes.statusMsg,
                        showCloseButton:true,
                        showCancelButton:false,
                        confirmButtonText:"OK",
                        confirmButtonColor:"#0d78db",
                    });
                    setType(res.data.loginType);
                    setRowId(res.data.id);
                    navigation(`/Admin?rowId=${res.data.id}&loginTypeId=${res.data.loginType}`);
                    // navigation("/Admin");
                    break;
                case 1:
                    Swal.fire({
                        icon:"success",
                        title:"Success",
                        text:res.data.commonRes.statusMsg,
                        showCloseButton:true,
                        showCancelButton:false,
                        showConfirmButton:false,
                        confirmButtonText:"OK",
                        confirmButtonColor:"#0d78db",
                    });
                    setType(res.data.loginType);
                    setRowId(res.data.id);
                    navigation(`/Employee?rowId=${res.data.id}&loginTypeId=${res.data.loginType}`);
                    break;
                default:
                    break;
            }
        }).catch((err)=>{
            // console.log(err.response?.data);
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
        }).finally(()=>{
            setLoading(false);
        });
    }
    const Logout =()=>{
        localStorage.removeItem("UserInfo");
        setFlag(false);
        navigation("/");
    }

    const sendVal = {Login,Logout,getFlag,getRowId,getType,getLoading};

    return <authContext.Provider value={sendVal}>
        {children}
    </authContext.Provider>
}

const useAuth =()=>{
    return useContext(authContext);
}

export {Auth, useAuth}