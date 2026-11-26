import {Link} from 'react-router-dom';import {Sprout,Wheat,Factory,MessageSquare} from 'lucide-react';import {Helmet} from '../seo.js';
import {Page,Reveal,Stagger,Item,useProducts} from '../components/Bits.jsx';import EnquiryForm from '../components/EnquiryForm.jsx';
import {getProductImage} from '../data/products.js';
import {AddToCartButton,ProductPrice} from '../components/Cart.jsx';
export default function Home(){
 const [ps,err]=useProducts();const black=ps.find(p=>p.slug==='black-mustard-oil'),yellow=ps.find(p=>p.slug==='yellow-mustard-oil'),more=ps.filter(p=>!p.featured);
 const inds=[...new Set(more.map(p=>p.industry))];
 Helmet('Granus | Premium Black & Yellow Mustard Oil','Granus offers black and yellow mustard oil and a range of agricultural products.');
 return <Page>
 <section className="sec oil-products"><div className="wrap"><Reveal><span className="eyebrow">Signature mustard oils</span><h1>Our Mustard Oils</h1></Reveal>
  {err&&<p className="err">Could not load products: {err}</p>}
  <Stagger className="oil-pair" gap={.14}>{[black,yellow].filter(Boolean).map(p=><Item el="article" className="oil-card" key={p.slug}>
   <Link to={'/products/'+p.slug} className="oil-image"><img src={getProductImage(p)} alt={p.name+' by Granus'}/></Link>
   <div className="oil-card-body"><div><h2>{p.name}</h2><p>{p.tagline}</p></div><ProductPrice product={p}/>
    <AddToCartButton product={p}/><Link to={'/products/'+p.slug} className="link product-details">Product details →</Link></div>
  </Item>)}</Stagger>
 </div></section>
 <section className="sec"><div className="wrap narrow"><Reveal><span className="eyebrow">About Granus</span><h2>A business built around agriculture.</h2>
  <p>[Company introduction and background to be supplied by Granus. granus.in could not be read automatically, so no history or claims have been assumed.]</p>
  <Link to="/about" className="link">Read more →</Link></Reveal></div></section>
 <section className="sec beige"><div className="wrap"><Reveal><h2 className="c">Why Choose Granus</h2></Reveal><Stagger className="grid4">
  {[[Sprout,'Focused on mustard oil','Black and yellow mustard oil are our two lead products.'],[Wheat,'Wide agri range','Seven further grains and pulses beyond oil.'],[Factory,'Mill-linked categories','Products organised by flour, oil, rice and dal mills.'],[MessageSquare,'Direct enquiries','Reach the team directly through the enquiry form.']].map(([I,t,d])=>
  <Item key={t} className="why"><I/><h3>{t}</h3><p>{d}</p></Item>)}</Stagger></div></section>
 <section className="sec"><div className="wrap"><Reveal><div className="head"><h2>Explore More Products</h2><Link to="/explore-more-products" className="btn ghost">View All Products</Link></div></Reveal>
  <Stagger className="grid4 prod" gap={.08}>{more.map(p=><Item el="article" key={p.slug} className="pc"><Link to={'/products/'+p.slug}><img src={getProductImage(p)} alt={p.name} loading="lazy"/><h3>{p.name} <span>{p.hindiName}</span></h3></Link>
   <small>{p.industry}</small><ProductPrice product={p}/><AddToCartButton product={p}/></Item>)}</Stagger></div></section>
 <section className="sec cream ruled"><div className="wrap narrow c"><Reveal><h2>Industries We Serve</h2></Reveal>
  <Stagger className="chips" gap={.06}>{inds.map(i=><Item key={i} el="span">{i}</Item>)}</Stagger>
  <Reveal><p>[Detailed industry information to be confirmed by Granus]</p></Reveal></div></section>
 <section className="sec"><div className="wrap split"><Reveal><span className="eyebrow">Get in touch</span><h2>Enquire about our products</h2><p>Share your requirement and our team will respond.</p></Reveal><Reveal delay={.12}><EnquiryForm/></Reveal></div></section></Page>;
}
