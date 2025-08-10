const express = require("express");
const User= require("../model/user");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const validator = require('validator');
const { useState } = require("react");

// Regiter user!
const RegisterUser= async(req,res)=>{
    try {
        
        const {name,email, mobile,password,role}= req.body;

        const userexist= await User.findOne({email});
        if(userexist)
            throw new Error("User already exists!")

        if(!validator.isEmail(email))
            throw new Error("Invalid Email!")
        if(!validator.isStrongPassword(password))
            throw new Error("password Should be Strong!")
        if (!validator.isMobilePhone(mobile, 'en-IN'))
            throw new Error("Invalid Mobile Number!");
        const HashPass= await bcrypt.hash(password,10);
       

      await User.create({
        name,
        email,
        mobile,
        password:HashPass,
        role:"user",
      })
      res.send("Registration SuccesFull!");


    } catch (error) {
        res.send("Some Error occured"+error.message);
    }
}

//register admin
const AdmRegister= async(req,res)=>{
    try {
        
        const {name,email, mobile,password,role}= req.body;

        const userexist= await User.findOne({email});
        if(userexist)
            throw new Error("User already exists!")

        if(!validator.isEmail(email))
            throw new Error("Invalid Email!")
        if(!validator.isStrongPassword(password))
            throw new Error("password Should be Strong!")
        if (!validator.isMobilePhone(mobile, 'en-IN'))
            throw new Error("Invalid Mobile Number!");
        const HashPass= await bcrypt.hash(password,10);
       

      await User.create({
        name,
        email,
        mobile,
        password:HashPass,
        role:"admin",
      })
      res.send("Registration SuccesFull!");


    } catch (error) {
        res.send("Some Error occured"+error.message);
    }
}

//login User!
const LoginUser = async(req,res)=>{
    try {
        const{email,password}= req.body;
        const userr= await User.findOne({email});
        if (!userr) throw new Error("User not found")

        const veri= await bcrypt.compare(password,userr.password);
        if(!veri)
            throw new Error("Invalid Credential")
        const token = jwt.sign({email:email,mobile:userr.mobile,_id:userr._id,role:userr.role},process.env.KEY, { expiresIn: "1h" });

        res.cookie("token",token,{
                   httpOnly: true,
                   secure: process.env.NODE_ENV === "production",
                   sameSite: "strict",
                   maxAge: 60 * 60 * 1000 // 1 hour
});
        res.send("Login SuccessFul");
        
    } catch (error) {
        res.send("Some Error occured"+error.message);
    }
}

module.exports={RegisterUser,
    LoginUser,
    AdmRegister,

};