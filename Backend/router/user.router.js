const express = require("express");

const router = express.Router();
const Student = require("../models/user");

router.get("/", async(req,res)=>{
    const allStudents = await Student.find();
    // console.log(allStudents)
    res.send(allStudents);
})

router.post("/addstudent",async(req,res)=>{
    const data =await req.body;
    console.log(data);
    const adddata  = await Student.insertOne(data);
    res.send("student added successfully!")
})

// finding the student info

router.get("/:id",async(req,res)=>{
    const {id} = req.params;
    // console.log(id);
    const user = await Student.findById(id);
    res.send(user);
    // console.log(user);
})

router.put("/:id",async(req,res)=>{
     const {id} = req.params;
     const data = req.body;
    console.log(data)
    console.log(id);
    // const user = await Student.findById(id);
    const user = await Student.findByIdAndUpdate(id,data);
    res.send({success:true})
})

router.delete("/:id",async(req,res)=>{
    const {id} = req.params;
    const data  = await Student.findByIdAndDelete(id);
    res.send(data,{success:true,status:200})
})



module.exports = router;