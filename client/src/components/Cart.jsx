import {createContext,useContext,useEffect,useState} from 'react';
import {X} from 'lucide-react';
import {getProductPrice} from '../data/products.js';

const CartContext=createContext(null);
const STORAGE_KEY='granus-cart';
const currency=new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});

function readCart(){
 try{
  const saved=window.localStorage.getItem(STORAGE_KEY);
  const parsed=saved?JSON.parse(saved):[];
  if(!Array.isArray(parsed))throw new Error('Saved cart is not a list');
  return parsed.filter(item=>item&&typeof item.slug==='string'&&typeof item.name==='string'&&typeof item.unit==='string'&&Number.isFinite(item.price)&&Number.isInteger(item.quantity)&&item.quantity>0);
 }catch(error){
  console.error('Unable to restore cart from local storage:',error);
  return [];
 }
}

export function CartProvider({children}){
 const [items,setItems]=useState(readCart),[isOpen,setIsOpen]=useState(false);
 useEffect(()=>{
  try{window.localStorage.setItem(STORAGE_KEY,JSON.stringify(items))}
  catch(error){console.error('Unable to save cart to local storage:',error)}
 },[items]);
 const addItem=(product,quantity=1)=>{
  const {amount,unit}=getProductPrice(product);
  setItems(current=>{
   const existing=current.find(item=>item.slug===product.slug);
   return existing
    ?current.map(item=>item.slug===product.slug?{...item,quantity:item.quantity+quantity}:item)
    :[...current,{slug:product.slug,name:product.name,price:amount,unit,quantity}];
  });
  setIsOpen(true);
 };
 const adjustQuantity=(slug,change)=>setItems(current=>current.flatMap(item=>{
  if(item.slug!==slug)return [item];
  const quantity=item.quantity+change;
  return quantity>0?[{...item,quantity}]:[];
 }));
 const removeItem=slug=>setItems(current=>current.filter(item=>item.slug!==slug));
 const count=items.reduce((sum,item)=>sum+item.quantity,0);
 const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0);
 return <CartContext.Provider value={{items,isOpen,setIsOpen,addItem,adjustQuantity,removeItem,count,total}}>
  {children}
 </CartContext.Provider>;
}

export function useCart(){
 const cart=useContext(CartContext);
 if(!cart)throw new Error('useCart must be used within CartProvider');
 return cart;
}

export function ProductPrice({product}){
 const {amount,unit}=getProductPrice(product);
 return <p className="product-price"><strong>{currency.format(amount)}</strong><span> / {unit}</span></p>;
}

export function AddToCartButton({product,label='Add to cart',variant=''}){
 const {addItem}=useCart();
 return <button type="button" className={'btn add-cart'+(variant?' '+variant:'')} onClick={()=>addItem(product)}>{label}</button>;
}

export function CartPanel(){
 const {items,isOpen,setIsOpen,adjustQuantity,removeItem,count,total}=useCart();
 useEffect(()=>{
  if(!isOpen)return;
  const onKeyDown=event=>{if(event.key==='Escape')setIsOpen(false)};
  window.addEventListener('keydown',onKeyDown);
  return ()=>window.removeEventListener('keydown',onKeyDown);
 },[isOpen,setIsOpen]);
 if(!isOpen)return null;
 return <div className="cart-overlay" onClick={event=>{if(event.target===event.currentTarget)setIsOpen(false)}}>
  <aside id="cart-panel" className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
   <div className="cart-heading"><div><h2 id="cart-title">Your cart</h2><span>{count} {count===1?'item':'items'}</span></div>
    <button type="button" className="icon-btn" aria-label="Close cart" onClick={()=>setIsOpen(false)}><X/></button></div>
   {items.length===0?<p className="cart-empty">Your cart is empty.</p>:<>
    <ul className="cart-items">{items.map(item=><li className="cart-item" key={item.slug}>
     <div className="cart-item-info"><strong>{item.name}</strong><span>{currency.format(item.price)} / {item.unit}</span>
      <div className="cart-quantity">
       <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={()=>adjustQuantity(item.slug,-1)}>−</button>
       <span>{item.quantity}</span>
       <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={()=>adjustQuantity(item.slug,1)}>+</button>
       <button type="button" className="remove-item" onClick={()=>removeItem(item.slug)}>Remove</button>
      </div>
     </div><strong>{currency.format(item.price*item.quantity)}</strong>
    </li>)}</ul>
    <div className="cart-total"><span>Total</span><strong>{currency.format(total)}</strong></div>
    <p className="cart-note">Cart summary only. Checkout is not set up yet.</p>
   </>}
  </aside>
 </div>;
}
