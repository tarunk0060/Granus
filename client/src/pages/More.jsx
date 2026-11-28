import {Helmet} from '../seo.js';import {Page,Reveal,useProducts} from '../components/Bits.jsx';import {Link} from 'react-router-dom';import {getProductImage} from '../data/products.js';import {AddToCartButton,ProductPrice} from '../components/Cart.jsx';
export default function More(){
 Helmet('Explore More Products | Granus','Wheat, mustard seed, bajra, maize, paddy, arhar and moong from Granus.');
 const [ps,err]=useProducts();
 return <Page><section className="sec more-page"><div className="wrap"><Reveal><h1>Explore More Products</h1></Reveal>{err&&<p className="err">{err}</p>}
 <div className="grid4 prod">{ps.filter(p=>!p.featured).map(p=><article key={p.slug} className="pc">
  <Link to={'/products/'+p.slug} className="pc-img"><img src={getProductImage(p)} alt={p.name} loading="lazy"/></Link>
  <h3><Link to={'/products/'+p.slug}>{p.name} <span>{p.hindiName}</span></Link></h3>
  <small>{p.industry}</small><ProductPrice product={p}/><AddToCartButton product={p}/><Link to={'/products/'+p.slug} className="link">View product →</Link></article>)}</div></div></section></Page>;
}
