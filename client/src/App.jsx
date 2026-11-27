import {Routes,Route,Link,NavLink,useLocation} from 'react-router-dom';
import {useEffect,useState} from 'react';
import {Menu,X,Phone,ShoppingCart} from 'lucide-react';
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
   <div><div className="brand footer-brand"><img className="brand-mark" src="/images/granus-logo.png" alt="" aria-hidden="true"/><div className="logo">GRANUS</div></div>
    <p>Naturally cold-pressed mustard oils.</p></div>
   <div><h4>Oils</h4><Link to="/products/black-mustard-oil">Black Mustard Oil</Link><Link to="/products/yellow-mustard-oil">Yellow Mustard Oil</Link><Link to="/explore-more-products">All products</Link></div>
   <div><h4>Learn</h4><Link to="/about">Our origin</Link><Link to="/about">Purity</Link><Link to="/explore-more-products">Journal</Link></div>
   <div><h4>Contact</h4><Link to="/contact">Enquire now</Link><a href="https://granus.in" target="_blank" rel="noreferrer">granus.in</a><span><Phone size={13}/> [Phone – to be added]</span></div>
  </div>
  <div className="copy"><span>© {new Date().getFullYear()} GRANUS</span><span>Privacy · Terms</span></div></div></footer></>;
}
