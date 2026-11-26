const r=require('express').Router(),P=require('../models/Product');
r.get('/',async(req,res,next)=>{try{res.json(await P.find().sort('order'))}catch(e){next(e)}});
r.get('/:slug',async(req,res,next)=>{try{const p=await P.findOne({slug:req.params.slug});p?res.json(p):res.status(404).json({message:'Product not found'})}catch(e){next(e)}});
module.exports=r;
