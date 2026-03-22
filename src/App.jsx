import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './LoginScreen/Login';
import AdminHome from './AuthScreens/Admin/AdminHome';
import EmpHome from './AuthScreens/Employee/EmpHome';
import EmpMasterEntry from "./AuthScreens/Admin/EmpMasterEntry";
import EmpMasterList from "./AuthScreens/Admin/EmpMasterList";
import EmpTypeEntry from "./AuthScreens/Admin/EmpTypeEntry";
import { Auth, useAuth } from './Auth';

function App() {

  return(
    <BrowserRouter>
      <Auth>
        <AuthScreens/>
      </Auth>
    </BrowserRouter>
  )
}

const AuthScreens =()=>{
  const {getFlag, getRowId,getType,getLoading} = useAuth();
  console.log(getFlag);
  console.log(getLoading);
  const getUserInfoObj = JSON.parse(localStorage.getItem("UserInfo")) ?? false;
  const getLoginStatus = getFlag || getUserInfoObj.LoginFlag;

  if(getLoading){
    return(
      <div style={{
        height:"100vh",
        width: "100%",
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"#5f5b5b",
        opacity:0.5,
      }}>
        <div style={{fontSize:"25px",color:"white"}}>Loading...</div>
      </div>
    );
  }

  return(
    <Routes>
      {
        (()=>{
          if(getLoginStatus && getLoading === false){
            if(getType === 0){
              return(
                <>
                    <Route path='/' element={<Navigate to={`/Admin?rowId=${getRowId}&loginTypeId=${getType}`} />}></Route>
                    <Route path="/Admin" element={<AdminHome />}></Route>
                    <Route path="/EmpMasterEntry" element={<EmpMasterEntry />}></Route>
                    <Route path="/EmpMasterList" element={<EmpMasterList />}></Route>
                    <Route path="/EmpTypeEntry" element={<EmpTypeEntry />}></Route>
                </>
              )
              
            }else if(getType === 1){
              return(
                <>
                    <Route path='/' element={<Navigate to="/Employee" />}></Route>
                    <Route path='/Employee' element={<EmpHome />}></Route>
                </>
              );
              
            }
          }else{
            return(
              <>
                  <Route path="/" element={<Login />} />
              </>
            )
          }
          
        })()
      }
    </Routes>
  );
}

export default App
