require('dotenv').config();
const express=require('express'),cors=require('cors'),helmet=require('helmet'),rateLimit=require('express-rate-limit'),mongoose=require('mongoose'),path=require('path');
const app=express();
if(!/^mongodb(\+srv)?:\/\//.test(process.env.MONGO_URI||'')){
 console.error('MONGO_URI missing or malformed. In server/, set MONGO_URI to a mongodb:// or mongodb+srv:// connection string.');
 process.exit(1);
}
const jsonSmall=express.json({limit:'100kb'}),jsonUpload=express.json({limit:'8mb'});
app.use(helmet({crossOriginResourcePolicy:false}),cors({origin:(o,cb)=>cb(null,!o||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o)||o===process.env.CLIENT_URL)}),
 (req,res,next)=>(req.path==='/api/admin/upload'?jsonUpload:jsonSmall)(req,res,next));
app.use('/uploads',express.static(path.join(__dirname,'uploads'),{maxAge:'7d'}));
app.use('/api/products',require('./routes/products'));
app.use('/api/enquiries',rateLimit({windowMs:15*60*1000,max:20}),require('./routes/enquiries'));
app.use('/api/admin',require('./routes/admin'));
app.use((req,res)=>res.status(404).json({message:'Not found'}));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Server error'})});
mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(process.env.PORT||5001,()=>console.log('API running on port '+(process.env.PORT||5001)))).catch(e=>{console.error('MongoDB connection failed:',e.message);process.exit(1)});
