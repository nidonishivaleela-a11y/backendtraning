const express= require("express");
const app=express();
const { default: mongoose } = require("mongoose");
require("dotevn").config();//env for
const port=process.env.port

app.use(express.json()); 

mongoose.connect(process.env.mongo_uri)
.then(()=>{
    console.log("mongodb is succesfully connected");
    app.listen(port,()=>{
        console.log('server is running port number ${port}');
    });
})
.catch((e)=>{
    console.log("something went wrong",e);  
});


app.get("/products",(req,res)=>{
    console.log("hello");
    res.send("products");
})

app.post("/login",(req,res)=>{
    const userdata=req.body;
    console.log.apply(userdata);
    res.json({
        message:"user login succesfully",
        userdata
    })
})