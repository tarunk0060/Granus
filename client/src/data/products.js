const T='[To be confirmed by Granus]';
const oil=(name,slug,order,tagline)=>({_id:slug,name,slug,order,featured:true,industry:'Oil Mills',tagline,image:'',description:T+' Add the verified product description (Admin > Products).',specs:[{label:'Source',value:T},{label:'Processing',value:T},{label:'Purity / Grade',value:T}],packaging:T+' (pack sizes)'});
const sec=(name,hindiName,slug,order,industry,file)=>({_id:slug,name,hindiName,slug,order,featured:false,industry,image:'https://granus.in/assets/'+file,description:name+' ('+hindiName+') supplied for '+industry+'.'});
export const STATIC_PRODUCTS=[oil('Black Mustard Oil','black-mustard-oil',1,'The bold, pungent classic'),oil('Yellow Mustard Oil','yellow-mustard-oil',2,'The lighter, golden pour'),
 sec('Wheat','गेहूं','wheat',10,'Flour Mills','wheat-CFACyJvG.jpg'),sec('Mustard Seed','सरसों','mustard-seed',11,'Oil Mills','mustard-mPloDwE-.png'),
 sec('Bajra','बाजरा','bajra',12,'Feed & Flour','bajra-h95rSYxa.jpg'),sec('Maize','मक्का','maize',13,'Feed & Starch','maize-BSI_OEPA.jpg'),
 sec('Paddy','धान','paddy',14,'Rice Mills','paddy-XcebxChU.jpg'),sec('Arhar / Toor','अरहर','arhar-toor',15,'Dal Mills','arhar-D0vp1Aq2.jpg'),
 sec('Moong','मूंग','moong',16,'Dal Mills','moong-BCZr-7vM.jpg')];
const PRODUCT_IMAGES={
 'black-mustard-oil':'/images/black-mustard-oil.png',
 'yellow-mustard-oil':'/images/yellow-mustard-oil.png',
 wheat:'/images/wheat.jpg',
 'mustard-seed':'/images/mustard-seeds.jpg',
 bajra:'/images/bajra.jpg',
 maize:'/images/maize.jpg',
 paddy:'/images/paddy.jpg',
 'arhar-toor':'/images/arhar.jpg',
 moong:'/images/moong.jpg'
};
// An image uploaded through Admin wins; otherwise fall back to the bundled local
// asset for this slug, then to whatever URL the record carries.
export const getProductImage=p=>(/\/uploads\//.test(p?.image||'')?p.image:'')||PRODUCT_IMAGES[p?.slug]||p?.image||'';
export const getProductPrice=p=>{
 if(p?.price!=null&&p.price!==''){
  const unit=p.packSize&&p.packUnit?`${p.packSize} ${p.packUnit}`:'';
  return {amount:Number(p.price),unit};
 }
 const oil=p?.slug==='black-mustard-oil'||p?.slug==='yellow-mustard-oil';
 return {amount:oil?199:99,unit:oil?'1 L':'500 g'};
};
