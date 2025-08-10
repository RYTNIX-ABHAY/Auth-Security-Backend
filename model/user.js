const mongoose = require("mongoose");
const { useState } = require("react");

const {Schema}= mongoose;

const UserSchema= new Schema ({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    mobile:{
        type:String,
        match:  /^[6-9][0-9]{9}$/,
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
    }
})

const User= mongoose.model("User",UserSchema);

module.exports=User;