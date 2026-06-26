const express = require("express")

const app = express();

let students = [
    { id: 1, name : "nirmal",city:"gorakhpur"},
    {id: 2, name : "sachin", city:"gkp"}
];

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("api is running");
});

app.get("/students",(req,res)=>{
    res.json({
        message:"all Students",
        data : students
    });
});

app.listen(3000,()=>{
    console.log("server started")
});