import {Link} from 'react-router-dom';
import {Leaf,Droplets,Sun,Tag} from 'lucide-react';
import {Helmet} from '../seo.js';
import {Page,Reveal,Stagger,Item,ParallaxImg,useProducts} from '../components/Bits.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import {getProductImage} from '../data/products.js';
import {AddToCartButton,ProductPrice,useCart} from '../components/Cart.jsx';

const CALENDAR=[['Oct','Sown'],['Feb','In bloom'],['Mar','Harvested'],['Year-round','Pressed fresh']];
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

export default function Home(){
 const [ps]=useProducts();
 const black=ps.find(p=>p.slug==='black-mustard-oil'),yellow=ps.find(p=>p.slug==='yellow-mustard-oil');
 const oils=[yellow,black].filter(Boolean),more=ps.filter(p=>!p.featured);
 const {addItem}=useCart();
 Helmet('Granus | Cold-pressed black & yellow mustard oil','Naturally cold-pressed mustard oil — grown slow, pressed pure.');

 return <Page>

 {/* ── Hero ─────────────────────────────────────────────────────────── */}
 <section className="hero2"><div className="wrap hero2in">
  <Reveal>
   <span className="eyebrow">Cold-pressed mustard oil</span>
   <h1>Grown slow. <em>Pressed pure.</em></h1>
   <p>From flowering mustard fields to your table — oil that tastes of sunlight, soil and patience.</p>
   <div className="row"><Link to="/explore-more-products" className="btn">Shop the oils →</Link>
    <Link to="/about" className="btn ghost">Our origin</Link></div>
   <div className="statrow">{CALENDAR.map(([k,v])=><div key={v}><b>{k}</b><span>{v}</span></div>)}</div>
  </Reveal>
  <Reveal className="hero2art" delay={.12}>
   <div className="archimg"><ParallaxImg src="/images/yellow-mustard-oil-card.jpg" alt="Granus cold-pressed yellow mustard oil with seeds and carton" amount={6}/></div>
   <div className="inset"><img src={getProductImage(more[1])||'/images/mustard-seeds.jpg'} alt="Mustard seeds"/></div>
  </Reveal>
 </div></section>

 {/* ── Who we are ───────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap intro">
  <Reveal><span className="eyebrow">Who we are</span></Reveal>
  <Reveal className="col2" delay={.08}><h2>Nothing added. <em>Nothing taken away.</em></h2>
   <p>GRANUS is mustard oil in its most natural state. We press whole seeds slowly and gently, so the colour, aroma and goodness the plant gave us arrive in your kitchen untouched.</p></Reveal>
 </div></section>

 {/* ── The two oils ─────────────────────────────────────────────────── */}
 <section className="sec fit"><div className="wrap wide c">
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

 {/* ── Enquiry ──────────────────────────────────────────────────────── */}
 <section className="sec"><div className="wrap split">
  <Reveal><span className="eyebrow">Get in touch</span><h2>Enquire about <em>our products.</em></h2>
   <p>Share your requirement and our team will respond.</p></Reveal>
  <Reveal delay={.12}><EnquiryForm/></Reveal>
 </div></section>

 </Page>;
}
