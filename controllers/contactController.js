const asyncHandler=require("express-async-handler");
const Contact=require("../models/contactModel");

const getallContacts=asyncHandler((async(req,res)=>{
    const contacts=await Contact.find({user_id:req.user.id});
    res.status(201).json(contacts);
}));

const createContact=asyncHandler((async(req,res)=>{
    const {name,email,phone}=req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All Fields are mandatory");
    }
    const contact=await Contact.create({
        user_id: req.user.id,
        name,
        email,
        phone
    })
    res.status(201).json(contact);
}));

const getContact=asyncHandler((async(req,res)=>{
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not Found");
    }
    res.status(200).json(contact);
}));

const deleteContact=asyncHandler((async(req,res)=>{
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not Found");
    }
    const deletedContact=await Contact.deleteOne(req.params.id);

    res.status(200).json(deletedContact);
}));

const updateContact=asyncHandler((async(req,res)=>{
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not Found");
    }
    const updatedContact=await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,{new:true}

    );
    res.status(200).json(updatedContact);
}));

module.exports={getallContacts,createContact,updateContact,deleteContact,getContact};