import {useParams,Link} from 'react-router-dom';import {useEffect,useState} from 'react';import {api} from '../api.js';import {Helmet} from '../seo.js';
import {Page,Reveal,Stagger,Item,ParallaxImg,useProducts} from '../components/Bits.jsx';import {STATIC_PRODUCTS,getProductImage} from '../data/products.js';import EnquiryForm from '../components/EnquiryForm.jsx';
import {AddToCartButton,ProductPrice} from '../components/Cart.jsx';
export default function Product(){
 const {slug}=useParams();const [p,setP]=useState(null),[err,setErr]=useState('');const [all]=useProducts();
 useEffect(()=>{setP(null);setErr('');api('/products/'+slug).then(d=>{setP(d);Helmet(d.name+' | Granus',d.tagline||d.name)}).catch(()=>{const d=STATIC_PRODUCTS.find(x=>x.slug===slug);d?(setP(d),Helmet(d.name+' | Granus',d.tagline||d.name)):setErr('Product not found')})},[slug]);
 if(err)return <Page><div className="wrap sec"><p className="err">{err}</p><Link to="/" className="link">← Home</Link></div></Page>;
 if(!p)return <Page><div className="wrap sec">Loading…</div></Page>;
 const specs=(p.specs||[]).filter(s=>s&&s.label);
 // Same industry first, then anything else, so every product gets three suggestions.
 const others=all.filter(x=>x.slug!==p.slug);
 const related=[...others.filter(x=>x.industry===p.industry),...others.filter(x=>x.industry!==p.industry)].slice(0,3);
 return <Page>
 <section className="hero"><div className="wrap heroin flip"><Reveal><span className="eyebrow">{p.industry}</span><h1>{p.name}</h1>
  {p.hindiName&&<p className="hiname">{p.hindiName}</p>}
  {p.tagline&&<p>{p.tagline}</p>}
  <div className="product-actions"><ProductPrice product={p}/><AddToCartButton product={p}/><a href="#enquire" className="btn gold product-enquire">Enquire Now</a></div>
 </Reveal><Reveal className="heroimg" delay={.12}><ParallaxImg src={getProductImage(p)} alt={p.name+' by Granus'} amount={6}/></Reveal></div></section>

 <section className="sec"><div className="wrap split"><Reveal><h2>About this product</h2><p>{p.description||'[Description to be confirmed by Granus]'}</p>
  {p.packaging&&<><h3>Packaging</h3><p>{p.packaging}</p></>}</Reveal>
  {specs.length>0&&<Reveal delay={.12}><table className="specs"><tbody>{specs.map(s=><tr key={s.label}><th>{s.label}</th><td>{s.value}</td></tr>)}</tbody></table></Reveal>}</div></section>

 {related.length>0&&<section className="sec cream ruled"><div className="wrap"><Reveal><div className="head"><h2>Related products</h2><Link to="/explore-more-products" className="btn ghost">View all products</Link></div></Reveal>
  <Stagger className="grid4" gap={.08}>{related.map(r=><Item el="article" key={r.slug} className="pc">
   <Link to={'/products/'+r.slug}><img src={getProductImage(r)} alt={r.name} loading="lazy"/><h3>{r.name} <span>{r.hindiName}</span></h3></Link>
   <small>{r.industry}</small><ProductPrice product={r}/><AddToCartButton product={r}/></Item>)}</Stagger></div></section>}

 <section className="sec" id="enquire"><div className="wrap split"><Reveal><h2>Enquire about {p.name}</h2></Reveal><Reveal delay={.12}><EnquiryForm defaultProduct={p.name}/></Reveal></div></section></Page>;
}
