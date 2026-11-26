const m=require('mongoose');
module.exports=m.model('Admin',new m.Schema({email:{type:String,unique:true,required:true},password:{type:String,required:true}}));
