import {useState} from 'react';
import {getProductPrice} from '../data/products.js';
import {useCart} from './Cart.jsx';

const inr=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const MAX_UNITS=999;

// Bulk order form: pick a product, choose how many units, place the order.
// The order goes into the basket, which is the order summary until checkout exists.
export default function BulkBuy({products}){
 const {addItem}=useCart();
 const [slug,setSlug]=useState('');
 const [units,setUnits]=useState(5);
 const [err,setErr]=useState('');
 const [done,setDone]=useState('');
 const product=products.find(p=>p.slug===slug);
 const price=product?getProductPrice(product):null;
 const qty=Number(units);
 const valid=Number.isInteger(qty)&&qty>=1&&qty<=MAX_UNITS;

 function place(e){
  e.preventDefault();
  if(!product){setErr('Select a product');return}
  if(!valid){setErr(`Enter a whole number of units from 1 to ${MAX_UNITS}`);return}
  setErr('');
  addItem(product,qty);
  setDone(`Added ${qty} × ${price.unit} of ${product.name} to your order.`);
 }

 return <div className="ocol">
  <div>
   <span className="eyebrow">Bulk buying</span>
   <h2>Order in <em>bulk.</em></h2>
   <p>Choose a product and the number of units you need, then place the order.</p>
  </div>
  <form className="form" onSubmit={place} noValidate>
   <label>Product
    <select value={slug} onChange={e=>{setSlug(e.target.value);setDone('')}}>
     <option value="">Select a product…</option>
     {products.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}
    </select>
   </label>
   <label>Units{price&&<span className="muted"> (each {price.unit})</span>}
    <input type="number" min="1" max={MAX_UNITS} step="1" value={units} onChange={e=>{setUnits(e.target.value);setDone('')}}/>
   </label>
   {price&&<p className="bulk-total">{inr.format(price.amount)} × {valid?qty:0} = <strong>{inr.format(price.amount*(valid?qty:0))}</strong></p>}
   <button className="btn" disabled={!product||!valid}>Place order</button>
   {err&&<p className="err" role="alert">{err}</p>}
   {done&&<p className="ok" role="status">{done}</p>}
  </form>
 </div>;
}
