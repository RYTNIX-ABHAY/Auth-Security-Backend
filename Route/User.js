const express = require("express");
const {RegisterUser,LoginUser,AdmRegister} = require("../controller/UserCont")
const Route= express.Router();

const {Auth,checkRole}=require("../middleware/Auth");
// Registration
Route.post("/register",RegisterUser);

//admin register
Route.post("/register-admin",Auth,checkRole("admin"),AdmRegister);

//login
Route.post("/login",LoginUser);


//user access
Route.get("/profile",Auth,(req,res)=>{
    res.send(`welcome ${req.result.email}`);
})
//admin access
Route.get("/admin",Auth,checkRole("admin"),(req,res)=>{
    res.send(`welcome ${req.result.email} as a admin`);
})

// admin access

module.exports=Route;

