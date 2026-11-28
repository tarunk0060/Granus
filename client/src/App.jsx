import {Routes,Route,Link,NavLink,useLocation} from 'react-router-dom';
import {useEffect,useState} from 'react';
import {Menu,X,Phone,ShoppingCart,MapPin,Mail} from 'lucide-react';
import {AnimatePresence} from 'framer-motion';
import Home from './pages/Home.jsx';import Product from './pages/Product.jsx';import More from './pages/More.jsx';
import About from './pages/About.jsx';import Contact from './pages/Contact.jsx';import Admin from './pages/Admin.jsx';
import {CartPanel,useCart} from './components/Cart.jsx';
import {Page,ScrollProgress} from './components/Bits.jsx';
const links=[['/','Home'],['/about','About Us'],['/products/black-mustard-oil','Black Mustard Oil'],['/products/yellow-mustard-oil','Yellow Mustard Oil'],['/explore-more-products','Explore More'],['/contact','Contact Us']];
export default function App(){
 const [open,setOpen]=useState(false);const location=useLocation(),{pathname}=location;const {count,setIsOpen}=useCart();
 // Scrolling happens in onExitComplete below, once the outgoing page has faded.
 useEffect(()=>{setOpen(false)},[pathname]);
 if(pathname.startsWith('/admin'))return <Routes><Route path="/admin" element={<Admin/>}/></Routes>;
 return <>
  <ScrollProgress/>
  <header className="nav"><div className="wrap navin">
   <Link to="/" className="brand" aria-label="Granus home"><img className="brand-mark" src="/images/granus-logo.png" alt="" aria-hidden="true"/><span className="logo">GRANUS</span></Link>
   <nav className={open?'open':''}>{links.map(([to,l])=><NavLink key={to} to={to} end={to==='/'}>{l}</NavLink>)}
    <Link to="/contact" className="btn sm">Enquire Now</Link></nav>
   <button type="button" className="btn sm cart-toggle" aria-label={`Open cart, ${count} ${count===1?'item':'items'}`} aria-controls="cart-panel" onClick={()=>setIsOpen(true)}><ShoppingCart size={16}/><span>Cart</span><b>{count}</b></button>
   <button className="burger" aria-label="Menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
  <main><AnimatePresence mode="wait" onExitComplete={()=>window.scrollTo(0,0)}>
   <Routes location={location} key={pathname}><Route path="/" element={<Home/>}/><Route path="/products/:slug" element={<Product/>}/><Route path="/explore-more-products" element={<More/>}/>
   <Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Page><div className="wrap sec"><h1>Page not found</h1><Link to="/" className="link">Home</Link></div></Page>}/></Routes>
  </AnimatePresence></main>
  <CartPanel/>
  <footer><div className="wrap"><div className="fgrid">
   <div className="fbrand">
    <div className="brand footer-brand"><img className="brand-mark" src="/images/granus-logo.png" alt="" aria-hidden="true"/><div className="logo">GRANUS<small>Local Trade. Trusted Supply.</small></div></div>
    <p>Operated by <strong>Raj Kumar (Chhote Vyapari)</strong> — your trusted local supplier of quality grains and pulses in Hathras.</p>
   </div>
   <div><h4>Quick Links</h4><Link to="/about">About Us</Link><Link to="/explore-more-products">Our Crops</Link><Link to="/contact">Farmer Registration</Link><Link to="/contact">Buyer Enquiry</Link><Link to="/contact">Contact Us</Link></div>
   <div><h4>Crops We Trade</h4><Link to="/explore-more-products">Wheat (गेहूं)</Link><Link to="/explore-more-products">Mustard Seed (सरसों)</Link><Link to="/explore-more-products">Bajra (बाजरा)</Link><Link to="/explore-more-products">Maize (मक्का)</Link><Link to="/explore-more-products">Paddy (धान)</Link><Link to="/explore-more-products">Arhar &amp; Moong Dal</Link></div>
   <div><h4>Contact Us</h4>
    <span><MapPin size={15}/> Hathras, Uttar Pradesh, India</span>
    <span><Phone size={15}/> +91 81716 27776</span>
    <span><Phone size={15}/> +91 97588 75080</span>
    <span><Mail size={15}/> <a href="mailto:trade@granus.in">trade@granus.in</a></span>
   </div>
  </div>
  <div className="copy"><span>© {new Date().getFullYear()} GRANUS</span><span>Privacy · Terms</span></div></div></footer></>;
}
