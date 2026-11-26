const r=require('express').Router(),jwt=require('jsonwebtoken'),bcrypt=require('bcryptjs'),rateLimit=require('express-rate-limit');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const A=require('../models/Admin'),E=require('../models/Enquiry'),P=require('../models/Product'),auth=require('../middleware/auth');
const UPLOADS=path.join(__dirname,'..','uploads'),EXT={'image/png':'png','image/jpeg':'jpg','image/webp':'webp','image/gif':'gif'},MAX_BYTES=5*1024*1024;
r.post('/login',rateLimit({windowMs:15*60*1000,max:10}),async(req,res,next)=>{
 try{const a=await A.findOne({email:String(req.body.email||'').toLowerCase()});
 if(!a||!(await bcrypt.compare(String(req.body.password||''),a.password)))return res.status(401).json({message:'Invalid credentials'});
 res.json({token:jwt.sign({id:a._id},process.env.JWT_SECRET,{expiresIn:'8h'})})}catch(e){next(e)}
});
r.use(auth);
r.get('/enquiries',async(req,res,next)=>{try{res.json(await E.find().sort('-createdAt'))}catch(e){next(e)}});
r.delete('/enquiries/:id',async(req,res,next)=>{try{await E.findByIdAndDelete(req.params.id);res.json({ok:true})}catch(e){next(e)}});
r.post('/upload',(req,res)=>{
 const m=/^data:([a-z]+\/[a-z0-9.+-]+);base64,([\s\S]+)$/i.exec(String(req.body.data||''));
 if(!m||!EXT[m[1].toLowerCase()])return res.status(400).json({message:'Image must be a PNG, JPG, WEBP or GIF'});
 const buf=Buffer.from(m[2],'base64');
 if(!buf.length)return res.status(400).json({message:'Image data is empty'});
 if(buf.length>MAX_BYTES)return res.status(400).json({message:'Image must be under 5 MB'});
 try{
  fs.mkdirSync(UPLOADS,{recursive:true});
  const file=crypto.randomBytes(12).toString('hex')+'.'+EXT[m[1].toLowerCase()];
  fs.writeFileSync(path.join(UPLOADS,file),buf);
  res.json({url:req.protocol+'://'+req.get('host')+'/uploads/'+file});
 }catch(e){res.status(500).json({message:'Could not save the image'})}
});
r.post('/products',async(req,res)=>{try{res.status(201).json(await P.create(req.body))}catch(e){res.status(400).json({message:e.message})}});
r.put('/products/:id',async(req,res)=>{try{res.json(await P.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}))}catch(e){res.status(400).json({message:e.message})}});
r.delete('/products/:id',async(req,res,next)=>{try{await P.findByIdAndDelete(req.params.id);res.json({ok:true})}catch(e){next(e)}});
module.exports=r;
