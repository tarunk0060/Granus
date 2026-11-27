import {useState,useEffect,useRef} from 'react';
import {motion,useReducedMotion,useScroll,useSpring,useTransform} from 'framer-motion';
import {api} from '../api.js';
import {STATIC_PRODUCTS,getProductImage} from '../data/products.js';

// Slow-out curve: quick to leave, long to settle. Used by every transition
// so page changes, reveals and image zooms all share one sense of weight.
export const EASE=[.22,.68,0,1];

// Route transition. AnimatePresence in App.jsx keys on the pathname, so the
// old page fades out before the new one rises in.
export function Page({children}){
 const still=useReducedMotion();
 return <motion.div
  initial={{opacity:0,y:still?0:16}}
  animate={{opacity:1,y:0}}
  exit={{opacity:0,y:still?0:-10}}
  transition={{duration:still?.2:.55,ease:EASE}}>{children}</motion.div>;
}

// Scroll reveal for a block of content.
export function Reveal({children,className,delay=0}){
 const still=useReducedMotion();
 return <motion.div className={className}
  initial={{opacity:0,y:still?0:18}}
  whileInView={{opacity:1,y:0}}
  viewport={{once:true,margin:'-80px'}}
  transition={{duration:still?.2:.85,delay,ease:EASE}}>{children}</motion.div>;
}

// Grid wrapper: children animate in one after another rather than all at once.
export function Stagger({children,className,gap=.1,delay=.05}){
 return <motion.div className={className} initial="hide" whileInView="show" viewport={{once:true,margin:'-60px'}}
  variants={{hide:{},show:{transition:{staggerChildren:gap,delayChildren:delay}}}}>{children}</motion.div>;
}

// One cell inside a <Stagger>.
export function Item({children,className,el='div'}){
 const still=useReducedMotion();
 const C=el==='article'?motion.article:el==='span'?motion.span:motion.div;
 return <C className={className}
  variants={{hide:{opacity:0,y:still?0:22},show:{opacity:1,y:0,transition:{duration:.75,ease:EASE}}}}>{children}</C>;
}

// Thin mustard rule across the top that fills as the page scrolls. Rendered
// once in App.jsx, so every route gets it.
export function ScrollProgress(){
 const still=useReducedMotion();
 const {scrollYProgress}=useScroll();
 const scaleX=useSpring(scrollYProgress,{stiffness:120,damping:30,restDelta:.001});
 if(still)return null;
 return <motion.div className="scrollbar" style={{scaleX}} aria-hidden="true"/>;
}

// An image driven entirely by scroll position inside a clipping parent:
//  · y   — drifts against the scroll, so it reads as sitting behind the page.
//  · scale — enters slightly oversized and settles to true size as it reaches
//    the middle of the viewport, then holds. An arrival, not a loop.
// The .pimg class makes it 120% tall so neither move ever exposes an edge.
export function ParallaxImg({src,alt,amount=7,zoom=1.1,className='',...rest}){
 const still=useReducedMotion();
 const ref=useRef(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(scrollYProgress,[0,1],[`-${amount}%`,`${amount}%`]);
 const scale=useTransform(scrollYProgress,[0,.5,1],[zoom,1,1]);
 if(still)return <img ref={ref} src={src} alt={alt} className={className} {...rest}/>;
 return <motion.img ref={ref} src={src} alt={alt}
  className={(className?className+' ':'')+'pimg'} style={{y,scale}} {...rest}/>;
}

export function Img({p}){
 const src=getProductImage(p);
 return <img src={src} alt={(p?.name||'Product')+' by Granus'} loading="lazy"/>;
}

// Uses the API when reachable; otherwise falls back to built-in data so the site never shows an empty page.
export function useProducts(){const [p,setP]=useState(STATIC_PRODUCTS);
 useEffect(()=>{api('/products').then(d=>d.length&&setP(d)).catch(()=>{})},[]);return [p,''];}
