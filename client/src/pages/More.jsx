import {Helmet} from '../seo.js';import {Page,Reveal,Stagger,Item,useProducts} from '../components/Bits.jsx';import {Link} from 'react-router-dom';import {getProductImage} from '../data/products.js';import {AddToCartButton,ProductPrice} from '../components/Cart.jsx';
export default function More(){
 Helmet('Explore More Products | Granus','Wheat, mustard seed, bajra, maize, paddy, arhar and moong from Granus.');
 const [ps,err]=useProducts();
 return <Page><section className="sec"><div className="wrap"><Reveal><h1>Explore More Products</h1></Reveal>{err&&<p className="err">{err}</p>}
 <Stagger className="grid4 prod" gap={.08}>{ps.filter(p=>!p.featured).map(p=><Item el="article" key={p.slug} className="pc">
  <Link to={'/products/'+p.slug}><img src={getProductImage(p)} alt={p.name} loading="lazy"/><h3>{p.name} <span>{p.hindiName}</span></h3></Link>
  <small>{p.industry}</small><ProductPrice product={p}/><AddToCartButton product={p}/><p>{p.description}</p><Link to={'/products/'+p.slug} className="link">View product →</Link></Item>)}</Stagger></div></section></Page>;
}
