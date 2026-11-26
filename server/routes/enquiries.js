const r=require('express').Router(),E=require('../models/Enquiry');
r.post('/',async(req,res,next)=>{
 const {name,email,phone,product,message}=req.body||{},errors={};
 if(!name||name.trim().length<2)errors.name='Name is required';
 if(!/^\S+@\S+\.\S+$/.test(email||''))errors.email='Valid email is required';
 if(!/^[+\d][\d\s-]{7,15}$/.test(phone||''))errors.phone='Valid phone number is required';
 if(!product)errors.product='Select a product';
 if(!message||message.trim().length<5)errors.message='Message is required';
 if(Object.keys(errors).length)return res.status(400).json({message:'Please fix the highlighted fields',errors});
 try{await E.create({name,email,phone,product,message});res.status(201).json({message:'Thank you! Your enquiry has been received.'})}catch(e){next(e)}
});
module.exports=r;
