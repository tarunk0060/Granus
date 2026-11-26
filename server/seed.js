require('dotenv').config();
const m=require('mongoose'),bcrypt=require('bcryptjs'),P=require('./models/Product'),A=require('./models/Admin');
const TBC='[To be confirmed by Granus]';
const oil=(name,slug,order,tagline)=>({name,slug,order,featured:true,industry:'Oil Mills',tagline,image:'',
 description:TBC+' Add the verified product description (Admin > Products).',
 specs:[{label:'Source',value:TBC},{label:'Processing',value:TBC},{label:'Purity / Grade',value:TBC}],packaging:TBC+' (pack sizes)'});
const sec=(name,hindiName,slug,order,industry,file)=>({name,hindiName,slug,order,featured:false,industry,image:'https://granus.in/assets/'+file,description:'Granus deals in '+name+' for '+industry+'. '+TBC});
const data=[oil('Black Mustard Oil','black-mustard-oil',1,'The bold, pungent classic'),oil('Yellow Mustard Oil','yellow-mustard-oil',2,'The lighter, golden pour'),
 sec('Wheat','गेहूं','wheat',10,'Flour Mills','wheat-CFACyJvG.jpg'),sec('Mustard Seed','सरसों','mustard-seed',11,'Oil Mills','mustard-mPloDwE-.png'),
 sec('Bajra','बाजरा','bajra',12,'Feed & Flour','bajra-h95rSYxa.jpg'),sec('Maize','मक्का','maize',13,'Feed & Starch','maize-BSI_OEPA.jpg'),
 sec('Paddy','धान','paddy',14,'Rice Mills','paddy-XcebxChU.jpg'),sec('Arhar / Toor','अरहर','arhar-toor',15,'Dal Mills','arhar-D0vp1Aq2.jpg'),
 sec('Moong','मूंग','moong',16,'Dal Mills','moong-BCZr-7vM.jpg')];
(async()=>{await m.connect(process.env.MONGO_URI);
 for(const d of data)await P.updateOne({slug:d.slug},{$setOnInsert:d},{upsert:true});
 await A.updateOne({email:process.env.ADMIN_EMAIL.toLowerCase()},{$setOnInsert:{password:await bcrypt.hash(process.env.ADMIN_PASSWORD,12)}},{upsert:true});
 console.log('Seeded');process.exit(0)})();
