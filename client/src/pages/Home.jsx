import {useState,useEffect} from 'react';
import {Link} from 'react-router-dom';
import {Leaf,Droplets,Sun,Tag,Sprout,Flower2,Wheat,Milk,ArrowLeft,ArrowRight,ShieldCheck,Truck} from 'lucide-react';
import {Helmet} from '../seo.js';
import {Page,Reveal,Stagger,Item,ParallaxImg,useProducts} from '../components/Bits.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import BulkBuy from '../components/BulkBuy.jsx';
import {getProductImage,getProductPrice} from '../data/products.js';
import {AddToCartButton,ProductPrice,useCart} from '../components/Cart.jsx';

// ── Hero panorama data ───────────────────────────────────────────────────
// Everything in the hero is placed as a percentage of the section box, so the
// landscape, the dotted path, the step markers and the bottles stay locked to
// one another whatever the viewport does. [x%, y%] throughout.
const JOURNEY=[
 [17.4,83.3,'Sown',Sprout],
 [29.2,77.6,'In bloom',Flower2],
 [41.0,82.3,'Harvested',Wheat],
 [52.8,75.0,'Sun-dried',Sun],
 [64.3,79.0,'Cold-pressed',Droplets],
 [75.3,71.9,'Bottled',Milk],
];
// The line runs marker to marker, then carries on off behind the bottles.
const JPATH=JOURNEY.map(([x,y])=>x+','+y).join(' ')+' 81.4,68.2';
// Trees stand on the ridge lines: [x%, y% of the trunk base, scale].
const TREES=[[13.9,54.9,.82],[38.9,56.9,.86],[42.8,55.6,1],[47.7,52.4,.74],
 [56.9,50.3,.92],[68.5,55.6,.8],[78.7,54.9,.76],[94.7,55.6,.88]];
const BIRDS=[[31.9,19.8,1],[33.8,22.1,.8],[61.3,24.7,.9],[69.7,29.7,.75]];
// Faint furrow lines combed across the field, in the hills' own 2160x1440 space.
const FURROWS=['M0,1046 C520,1018 1180,1066 2160,1030','M0,1128 C560,1100 1240,1148 2160,1112',
 'M0,1214 C600,1186 1300,1234 2160,1198','M0,1300 C640,1272 1360,1320 2160,1284',
 'M0,1384 C680,1356 1420,1404 2160,1368'];
// Seed grains scattered over the field. A fixed seed keeps the scatter
// identical on every render, so it never flickers between hydrations.
const SPECKS=(()=>{let s=20240417;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
 return Array.from({length:94},()=>({x:r()*100,y:57+r()*42,d:2.4+r()*5,o:.16+r()*.42,g:r()>.56}))})();
const V=(x,y,sc)=>({'--x':x+'%','--y':y+'%','--s':sc});
const BENEFITS=[
 [Leaf,'Cold-pressed','Gentle extraction under 40°C protects natural nutrients.'],
 [Droplets,'Omega-rich','Naturally high in omega-3 and heart-friendly MUFA.'],
 [Sun,'Antioxidant','Retains natural vitamin E and plant compounds.'],
 [Tag,'Clean label','One ingredient. No preservatives or blends.'],
];
const STEPS=[['Sow','October'],['Bloom','January'],['Harvest','March'],['Press','fresh in batches']];
const PRINCIPLES=[
 ['01','Respect for the seed','Whole seeds, cleaned and sorted by hand before pressing.'],
 ['02','Respect for time','Slow pressing and natural settling — never rushed.'],
 ['03','Respect for you','Transparent labels and lab-tested purity in every batch.'],
];
const IN_BOTTLE=['100% mustard seed oil','Natural pungency & aroma','Omega-3 and vitamin E','FSSAI-certified quality'];
const NEVER=['Hexane or chemical solvents','Bleaching or deodorising','Blended or cheaper oils','Artificial colour or flavour'];
// PLACEHOLDER testimonials taken from the Concept 06 deck — these are design
// copy, not real customers. Replace before the site goes live.
const QUOTES=[
 ['“You can actually smell how fresh it is. It’s become the one oil I trust for my family.”','Shalini V.','Lucknow'],
 ['“Mild, clean and so beautifully packaged. The yellow oil is perfect for everyday cooking.”','Farhan G.','Hyderabad'],
 ['“Natural, pure and honest — exactly what it claims to be. Rare these days.”','Deepa N.','Chennai'],
];
// Per-oil card dressing for the home "two oils" stage cards.
// Stage cards show the packaging shot in an arch window; everywhere else still
// resolves through getProductImage().
const CARD={
 'black-mustard-oil':{badge:'Bestseller',cut:'/images/black-mustard-oil-bottle.webp',
  points:['Cold-pressed · Kachi Ghani','Sharp aroma, deep amber','1 litre · Product of India']},
 'yellow-mustard-oil':{badge:'Everyday',cut:'/images/yellow-mustard-oil-bottle.webp',
  points:['Cold-pressed · Kachi Ghani','Mild & nutty, bright gold','1 litre · Product of India']},
};
const DUO_FACTS=['Single ingredient','Lab tested','Free delivery over ₹499'];

// One flanking column of the centrepiece. Rendered either side of the stage,
// mirrored by the .l / .r classes.
function side(p){
 const c=CARD[p.slug]||{};
 const [first,...rest]=p.name.split(' ');
 return <>
  {c.badge&&<span className="badge">{c.badge}</span>}
  <h3><Link to={'/products/'+p.slug}>{first}<em>{rest.join(' ')}</em></Link></h3>
  <p className="tag">{p.tagline}</p>
  {c.points&&<ul className="points">{c.points.map(x=><li key={x}>{x}</li>)}</ul>}
  <ProductPrice product={p}/>
  <AddToCartButton product={p} label="Add to basket" variant="pill"/>
 </>;
}

// Scene art, bottles and copy share one 2160×1440 frame (the mock's own size).
// The stage covers its slide, so everything stays in the mock's proportions at any
// width. On mobile the frame unstacks: copy above, art below.
function Stage({scene,bottles,children}){
 return <div className="pscene"><div className="pstage">
  <div className="pframe">
   <img className="pscene-art" src={scene} alt="" aria-hidden="true"/>
   {bottles.map(([src,l,b,h])=><img key={src} className="pbot" src={src} alt="" style={{'--l':l,'--b':b,'--h':h}}/>)}
  </div>
  {children}
 </div></div>;
}

// Hero carousel. Three slides crossfade in the same box; only the active one
// is visible and focusable. Advances by itself every 5 seconds.
const HERO_COUNT=3;
const pad2=n=>String(n).padStart(2,'0');
function Hero(){
 const [i,setI]=useState(0);
 const black=getProductPrice({slug:'black-mustard-oil'});
 // Advances every 5s. The timer restarts whenever the slide changes, so a
 // manual click still gives the new slide its full 5 seconds.
 useEffect(()=>{
  const t=setInterval(()=>setI(v=>(v+1)%HERO_COUNT),5000);
  return ()=>clearInterval(t);
 },[i]);
 const go=k=>setI((k+HERO_COUNT)%HERO_COUNT);
 const slide=k=>'pslide'+(k===i?' on':'')+(k===2?' night':'');
 const label=['Slide 1: field to flask','Slide 2: cook like home','Slide 3: black mustard oil'];

 return <section className={'phero'+(i===2?' is-dark':'')+(i===1?' is-brown':'')} aria-roledescription="carousel" aria-label="Featured">

  {/* ── Slide 1 · field panorama ─────────────────────────────────────── */}
  <div className={slide(0)} role="group" aria-roledescription="slide" aria-label={label[0]}>
    <div className="pherobg" aria-hidden="true">
     <span className="psun"/>
     <svg className="phills" viewBox="0 0 2160 1440" preserveAspectRatio="none">
      <path className="hA" d="M0,822 C300,792 520,702 900,742 C1250,778 1450,662 1760,692 C1960,712 2070,702 2160,714 L2160,1440 L0,1440Z"/>
      <path className="hB" d="M0,906 C260,872 430,932 760,906 C1090,880 1280,952 1560,932 C1810,914 2000,882 2160,892 L2160,1440 L0,1440Z"/>
      <path className="hC" d="M0,982 C320,942 560,1012 900,976 C1240,940 1470,1002 1760,976 C1950,958 2060,968 2160,962 L2160,1440 L0,1440Z"/>
      <path className="hD" d="M0,1132 C400,1092 700,1152 1080,1116 C1460,1080 1760,1142 2160,1106 L2160,1440 L0,1440Z"/>
      <path className="hE" d="M0,1302 C500,1272 1100,1322 1660,1292 C1900,1279 2050,1290 2160,1284 L2160,1440 L0,1440Z"/>
      {FURROWS.map((d,i)=><path key={i} className="hF" d={d}/>)}
     </svg>
     {TREES.map(([x,y,sc],i)=><svg key={i} className="ptree" style={V(x,y,sc)} viewBox="0 0 40 56">
      <path className="trunk" d="M20,56 L20,33"/><ellipse cx="20" cy="19" rx="16" ry="18"/></svg>)}
     {BIRDS.map(([x,y,sc],i)=><svg key={i} className="pbird" style={V(x,y,sc)} viewBox="0 0 28 10">
      <path d="M1.5,8 C5,1.5 9,1.5 13,7 C17,1.5 21,1.5 24.5,8"/></svg>)}
     {SPECKS.map((k,i)=><span key={i} className={'pspeck'+(k.g?' g':'')}
      style={{'--x':k.x+'%','--y':k.y+'%','--d':k.d.toFixed(1)+'px','--o':k.o.toFixed(2)}}/>)}
    </div>

    <svg className="ppath" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
     <polyline points={JPATH} vectorEffect="non-scaling-stroke"/>
    </svg>

    <div className="pbottles">
     <img className="pbottle pb" src="/images/hero-bottle-black.png" alt="Granus cold-pressed black mustard oil"/>
     <img className="pbottle py" src="/images/hero-bottle-yellow.png" alt="Granus cold-pressed yellow mustard oil"/>
    </div>

    <ol className="pnodes">
     {JOURNEY.map(([x,y,label,Icon],i)=>
      <li className="jnode" key={label} style={{'--x':x+'%','--y':y+'%'}}>
       <span className="jdot"><Icon className="jicon" strokeWidth={1.5} aria-hidden="true"/><b>{i+1}</b></span>
       <span className="jlabel">{label}</span>
      </li>)}
    </ol>

    <div className="wrap pheroin">
      <span className="eyebrow">From field to flask</span>
      <h1>Six steps. <em>Nothing added.</em></h1>
      <p>From the first seed in October to the last drop in the bottle — follow the journey of every litre.</p>
      <Link to="/about" className="btn">Explore the journey →</Link>
    </div>
   </div>

  {/* ── Slide 2 · kitchen ────────────────────────────────────────────── */}
  <div className={slide(1)} role="group" aria-roledescription="slide" aria-label={label[1]}>
   <Stage scene="/images/slide-kitchen-scene.svg" bottles={[['/images/hero-bottle-yellow.png','51.39%','26.04%','29.17%'],['/images/hero-bottle-black.png','56.71%','26.04%','27.43%']]}>
    <div className="wrap pheroin">
     <span className="eyebrow">Cook like home</span>
     <h1>The aroma of <em>a home kitchen.</em></h1>
     <p>Real mustard oil smells like Sunday lunch, mother’s achaar and the first sizzle in the kadhai. Bring that back to your kitchen.</p>
     <div className="row"><a href="#oils" className="btn">Shop the oils →</a></div>
    </div>
   </Stage>
   {/* Phone only (hidden on desktop by CSS): three promises over the counter. */}
   <div className="pfeat" aria-hidden="true">
    <div><Leaf size={22} strokeWidth={1.4}/><span><b>100%</b>Pure</span></div>
    <div><ShieldCheck size={22} strokeWidth={1.4}/><span><b>Chemical</b>Free</span></div>
    <div><Truck size={22} strokeWidth={1.4}/><span><b>Fast</b>Delivery</span></div>
   </div>
  </div>

  {/* ── Slide 3 · black oil, night ───────────────────────────────────── */}
  <div className={slide(2)} role="group" aria-roledescription="slide" aria-label={label[2]}>
   <Stage scene="/images/slide-night-scene.svg" bottles={[['/images/hero-bottle-black.png','64.72%','11.81%','53.82%'],['/images/hero-bottle-yellow.png','76.85%','11.67%','46.67%']]}>
    <div className="wrap pheroin">
     <span className="eyebrow">Black mustard oil</span>
     <h1>Bold <em>by nature.</em></h1>
     <p>Dark kaali sarson, slow-pressed for a deep amber oil with the sharp, pungent bite great achaar and fish curry need.</p>
     <div className="row"><Link to="/products/black-mustard-oil" className="btn">Shop Black — ₹{black.amount} →</Link></div>
    </div>
   </Stage>
  </div>

  {/* ── Pager ────────────────────────────────────────────────────────── */}
  <div className="pnav">
   <div className="pdots" aria-hidden="true">{[0,1,2].map(k=><span key={k} className={k===i?'on':''}/>)}</div>
   <button type="button" className="parrow" aria-label="Previous slide" onClick={()=>go(i-1)}><ArrowLeft size={18} strokeWidth={1.5}/></button>
   <button type="button" className="parrow" aria-label="Next slide" onClick={()=>go(i+1)}><ArrowRight size={18} strokeWidth={1.5}/></button>
  </div>
 </section>;
}

export default function Home(){
 const [ps]=useProducts();
 const black=ps.find(p=>p.slug==='black-mustard-oil'),yellow=ps.find(p=>p.slug==='yellow-mustard-oil');
 const oils=[yellow,black].filter(Boolean);
 const {addItem}=useCart();
 Helmet('Granus | Cold-pressed black & yellow mustard oil','Naturally cold-pressed mustard oil — grown slow, pressed pure.');

 return <Page>

 {/* ── Hero · field carousel ─────────────────────────────────────────── */}
 <Hero/>

 {/* ── Who we are ───────────────────────────────────────────────────── */}
 <section className="sec tight"><div className="wrap intro">
  <Reveal><span className="eyebrow">Who we are</span></Reveal>
  <Reveal className="col2" delay={.08}><h2>Nothing added. <em>Nothing taken away.</em></h2>
   <p>GRANUS is mustard oil in its most natural state. We press whole seeds slowly and gently, so the colour, aroma and goodness the plant gave us arrive in your kitchen untouched.</p></Reveal>
 </div></section>

 {/* ── The two oils ─────────────────────────────────────────────────── */}
 <section className="sec fit" id="oils"><div className="wrap wide c">
  {/* The arch is a backdrop for the whole block, so it can run up behind the
      heading and out behind the inner edge of each column. It is first in the
      DOM, which is what puts it behind everything without any z-index. */}
  <div className="duowrap">
   <span className="duobg" aria-hidden="true">
    <span className="archline"/><span className="arch"/><span className="dais"/>
   </span>
   <Reveal><span className="eyebrow">Two seeds, two oils</span><h2>Every oil begins <em>as a seed.</em></h2></Reveal>
   <div className="duo">
    {oils[0]&&<Reveal className="duoside l" delay={.06}>{side(oils[0])}</Reveal>}
    <Reveal className="duostage" delay={.14}>
     <div className="bottles">{oils.map(p=>
      <Link key={p.slug} to={'/products/'+p.slug} aria-label={p.name}>
       <img src={(CARD[p.slug]||{}).cut||getProductImage(p)} alt={p.name+' bottle and carton by Granus'}/>
      </Link>)}</div>
    </Reveal>
    {oils[1]&&<Reveal className="duoside r" delay={.06}>{side(oils[1])}</Reveal>}
   </div>
  </div>
  <Reveal className="duofoot" delay={.2}>
   <ul>{DUO_FACTS.map(f=><li key={f}>{f}</li>)}</ul>
   {oils.length>1&&<button type="button" className="btn ghost"
    onClick={()=>oils.forEach(addItem)}>Add both to basket →</button>}
  </Reveal>
 </div></section>

 {/* ── Benefits + story (olive band) ────────────────────────────────── */}
 <section className="sec band"><div className="wrap">
  <Reveal><span className="eyebrow">Benefits</span><h2>What nature put in, <em>we leave in.</em></h2></Reveal>
  <Stagger className="benefits">{BENEFITS.map(([I,t,d])=><Item key={t}><I size={26}/><h3>{t}</h3><p>{d}</p></Item>)}</Stagger>

  <div className="story">
   <Reveal className="archimg"><ParallaxImg src="/images/pexels-the-ahnafpiash-10916578.jpg" alt="Mustard flowers in bloom" amount={8}/></Reveal>
   <Reveal delay={.1}><span className="eyebrow">Our story</span><h2>From flower <em>to flask.</em></h2>
    <p>Each winter, India’s fields turn gold with mustard flowers. We wait for the seed to ripen fully, dry it under the sun, and press it the way it has been pressed for generations — slowly, and with care.</p>
    <div className="steps">{STEPS.map(([k,v])=><div key={k}><b>{k}</b><span>{v}</span></div>)}</div>
   </Reveal>
  </div>
 </div></section>

 {/* ── Principles ───────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Reveal><span className="eyebrow">Why Granus</span><h2>Calm, careful, and <em>completely natural.</em></h2></Reveal>
  <Stagger className="numcards" gap={.09}>{PRINCIPLES.map(([n,t,d])=><Item key={n} className="numcard"><b>{n}</b><h3>{t}</h3><p>{d}</p></Item>)}</Stagger>
 </div></section>

 {/* ── What's in / what's not ───────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Reveal><span className="eyebrow">Quality & purity</span><h2>What’s in. <em>What’s not.</em></h2></Reveal>
  <Reveal delay={.08}><div className="inout">
   <div className="yes"><h3>In every bottle</h3><ul>{IN_BOTTLE.map(t=><li key={t}>{t}</li>)}</ul></div>
   <div className="no"><h3>Never</h3><ul>{NEVER.map(t=><li key={t}>{t}</li>)}</ul></div>
  </div></Reveal>
 </div></section>

 {/* ── Photo row ────────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap">
  <Stagger className="photorow" gap={.1}>
   <Item className="photo"><ParallaxImg src="/images/mustard-field.jpg" alt="Mustard flowers in a field at first light" amount={6}/><span className="cap">Morning light on the fields</span></Item>
   <Item className="photo tall"><ParallaxImg src="/images/pexels-anna-pou-9346161.jpg" alt="Cooking fresh roti on a home gas stove" amount={9}/></Item>
   <Item className="photo"><ParallaxImg src="/images/honest-meal.jpg" alt="Roti, sabzi and dal served on a steel thali" amount={6}/><span className="cap">A simple, honest meal</span></Item>
  </Stagger>
 </div></section>

 {/* ── Testimonials ─────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap c">
  <Reveal><span className="eyebrow">Kind words</span></Reveal>
  <Stagger className="quotes" gap={.09}>{QUOTES.map(([q,n,city])=><Item key={n} className="quote">
   <p>{q}</p><div className="who"><i/><div><b>{n}</b><span>{city}</span></div></div></Item>)}</Stagger>
 </div></section>

 {/* ── Closing CTA ──────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap"><Reveal><div className="cta">
  <span className="eyebrow">Begin naturally</span>
  <h2>Bring the field <em>to your kitchen.</em></h2>
  <Link to="/products/black-mustard-oil" className="btn">Shop GRANUS — ₹199 / 1L →</Link>
 </div></Reveal></div></section>

 {/* ── Orders: bulk order (left) and enquiry (right) ─────────────────── */}
 <section className="sec orders"><div className="wrap ordergrid">
  <BulkBuy products={ps}/>
  <div className="ocol">
   <span className="eyebrow">Get in touch</span>
   <h2>Enquire about <em>our products.</em></h2>
   <p>Share your requirement and our team will respond.</p>
   <EnquiryForm/>
  </div>
 </div></section>

 </Page>;
}
