const express=require("express");
require('dotenv').config();
var cookieParser = require('cookie-parser')

const app=express();
app.use(express.json());
app.use(cookieParser());

const Route = require("./Route/User")
const mongoose=require("mongoose");

const PORT=process.env.PORT || 7000;
const URL =process.env.URL;

async function main() {
    await mongoose.connect(URL);
}
main()
.then(()=>{
    console.log("Db connected")
    app.listen(PORT,()=>{
    console.log("running at port "+PORT)
})
})
.catch(()=>{
    console.log("Unable to connect!")
})

app.use("/api",Route);