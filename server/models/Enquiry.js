const m=require('mongoose');
module.exports=m.model('Enquiry',new m.Schema({
 name:{type:String,required:true,trim:true,maxlength:100},email:{type:String,required:true,trim:true,lowercase:true},
 phone:{type:String,required:true,trim:true},product:{type:String,required:true},message:{type:String,required:true,maxlength:2000}
},{timestamps:true}));
