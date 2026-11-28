const m=require('mongoose');
module.exports=m.model('Product',new m.Schema({
 name:{type:String,required:true,trim:true},slug:{type:String,required:true,unique:true},hindiName:String,
 featured:{type:Boolean,default:false},order:{type:Number,default:100},industry:String,tagline:String,
 description:String,image:String,specs:[{label:String,value:String}],packaging:String,
 price:Number,packSize:Number,packUnit:{type:String,enum:['g','kg','ml','L']}
},{timestamps:true}));
